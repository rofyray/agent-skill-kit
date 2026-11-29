# Expose an application operation

Choose a user task with an existing query or service, such as retrieving a published edition or listing the signed-in member's open requests. A static fact that already has a good public URL rarely needs a global tool. Tool discovery takes place on a visited page. A remote MCP server for unattended, off-site calls is a different integration.

## Design the contract

Give each tool a stable, task-specific verb and noun. Describe what it does, whether it changes state, and what it returns. Define a narrow JSON Schema for input with stable keys, explicit types, required fields, bounds, and enums for finite choices. Return a small serializable result with only the fields the caller needs, using stable identifiers or source links for follow-up. Handle invalid input, empty results, unavailable records, and service failures distinctly where disclosure permits. Source descriptive metadata from trusted application code. Treat user-generated results as data and mark untrusted content where applicable.

## Integrate into the route lifecycle

This sample registers a read on a collection page. Adapt the name, validation, output projection, and underlying service. Supply a registration-lifetime signal from the component or route and abort it on unmount, sign-out, or role change. Handle registration errors at the optional enhancement boundary so the ordinary UI still mounts.

```js
async function registerEditionLookup(page, editions, lifetime) {
  const context = page.modelContext;
  if (typeof context?.registerTool !== "function") return;

  await context.registerTool({
    name: "find_edition",
    description: "Look up a published edition by its printed code.",
    inputSchema: {
      type: "object",
      properties: { code: { type: "string", minLength: 1, maxLength: 64 } },
      required: ["code"],
      additionalProperties: false
    },
    annotations: { readOnlyHint: true },
    async execute({ code }, options = {}) {
      if (typeof code !== "string" || !code.trim() || code.length > 64) {
        throw new Error("Enter an edition code of 1 to 64 characters.");
      }
      const edition = await editions.findPublished(code.trim(), options.signal);
      if (!edition) return { found: false };
      return { found: true, title: edition.title, url: edition.publicUrl };
    }
  }, { signal: lifetime });
}
```

Pass the document from a client-side mount. A registration signal controls tool lifetime. The execution signal, where supported, controls a particular in-flight call. Recompute availability when the route, tenant, or role changes, and recheck authorization at execution and on the server. A session running an old callback must have no more authority than a fresh request. Avoid duplicate registration on rerenders. Keep hints such as `readOnlyHint` and `consequentialHint` truthful. Actual permission checks belong to the service. Keep the default same-origin boundary unless a specific cross-origin workflow requires both permission delegation and explicit allowed origins.

For an account-bound read, obtain the member identity from the site's authenticated session. Accept only the inputs needed for the task. If the active member or route can change while a lookup is pending, invalidate the old registration and discard its pending result before returning any private fields. Test with two members whose values differ.

## Operations with effects

Use the UI's authorized service and its input validation, CSRF protections, and transaction rules. Keep the human-visible state in sync. For consequential operations, stage a preview identifying the target, change, and cost where relevant. Let the user review, edit, cancel, or confirm through a trusted application control. At commit, recheck role and current state, reject stale previews, and deduplicate retries at the service boundary. Cancellation before commit leaves state unchanged. After a timeout or a late cancellation, reconcile against the authoritative receipt before claiming success or retrying. Never use an agent-supplied confirmation boolean as proof of user consent.

The current Chrome guides use `document.modelContext`. Check the actual target release and flag or trial before adding a compatibility branch or optional schema feature. Chrome's suggested description lengths are authoring guidance. Record tested versions. [Imperative API](https://developer.chrome.com/docs/ai/webmcp/imperative-api), [API changes](https://developer.chrome.com/docs/ai/webmcp/updates), [security guidance](https://developer.chrome.com/docs/ai/webmcp/secure-tools), and [Community Group draft](https://webmachinelearning.github.io/webmcp/).
