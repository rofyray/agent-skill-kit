const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const skill = process.argv[2];
function example(file, language) {
  const guide = fs.readFileSync(path.join(skill, "references", file), "utf8");
  return guide.split("```" + language + "\n")[1].split("\n```")[0];
}

async function check(enabled) {
  const browser = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: [enabled ? "--enable-features=WebMCP" : "--disable-features=WebMCP"]
  });
  try {
    const page = await browser.newPage();
    const form = example("declarative-forms.md", "html");
    const lookup = example("imperative-tools.md", "js");
    const submissions = [];
    await page.route("**/*", async route => {
      const request = route.request();
      if (request.url() === "https://fixture.invalid/" && request.method() === "GET") {
        await route.fulfill({ contentType: "text/html", body: form });
      } else if (request.url() === "https://fixture.invalid/holds" && request.method() === "POST") {
        submissions.push(request.postData());
        await route.fulfill({ contentType: "text/html", body: "<p>Hold received</p>" });
      } else {
        await route.abort();
      }
    });
    await page.goto("https://fixture.invalid/");
    await page.addScriptTag({ content: lookup });
    await page.evaluate(async () => {
      window.routeLifetime = new AbortController();
      const editions = {
        async findPublished(code) {
          return code === "C17" ? { title: "Coastal maps", publicUrl: "/maps", staffNote: "internal" } : null;
        }
      };
      await registerEditionLookup(document, editions, routeLifetime.signal);
    });
    assert.equal(await page.evaluate(() => typeof document.modelContext?.registerTool === "function"), enabled);
    if (enabled) {
      const tools = await page.evaluate(async () => {
        const context = document.modelContext;
        const tools = await context.getTools();
        const byName = name => tools.find(tool => tool.name === name);
        const result = await context.executeTool(byName("find_edition"), { code: "C17" });
        window.preparation = context.executeTool(byName("prepare_hold"), { item_code: "C17" });
        window.preparation.catch(() => {});
        return { names: tools.map(t => t.name).sort(), result };
      });
      assert.deepEqual(tools.names, ["find_edition", "prepare_hold"]);
      const result = typeof tools.result === "string" ? JSON.parse(tools.result) : tools.result;
      assert.deepEqual(result, { found: true, title: "Coastal maps", url: "/maps" });
      await page.waitForFunction(() => document.querySelector("input").value === "C17");
      assert.deepEqual(submissions, []);
      await page.evaluate(() => routeLifetime.abort());
      await page.waitForFunction(async () => !(await document.modelContext.getTools()).some(t => t.name === "find_edition"));
    }
    await page.getByLabel("Item code").fill("C18");
    await page.getByRole("button", { name: "Send hold request" }).click();
    await page.getByText("Hold received").waitFor();
    assert.deepEqual(submissions, ["item_code=C18"]);
    console.log("PASS", browser.version(), enabled ? "WebMCP on" : "WebMCP off");
  } finally {
    await browser.close();
  }
}

(async () => {
  await check(false);
  await check(true);
})().catch(error => { console.error(error); process.exitCode = 1; });
