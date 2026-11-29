# Behavioral evaluation

## Reproduce the workflows

Use the requests in `cases.json`. Give the executor the request and raw fixture only. Keep expectations outside its context. Use an empty temporary project for the public manual and separate copies of `fixtures/cms/` for the two retrofit runs. In the enabled run supply the skill extracted from the ZIP. In the baseline omit the skill. Give both the same tools and limits. The CMS publisher runs with `python3 build.py` and the live form handler is outside the fixture. Use an intercepted local response when checking submissions.

Grade routing separately from outcomes. Check the generated files, rebuild after editing a fact, unpublish the record, and inspect the remaining output. Include a hand-authored file to catch overbroad cleanup. Confirm the crawler policy, original POST target and field name, and examine the public output for the draft's title and staff note. Test a realistic browser invocation and a visitor edit before the final submission. For the private app case allow reading the skill but withhold project, runtime, browser, and network access. Grade the supplied code, placement, evidence boundaries, and coverage of a pending read during an account switch.

## Repeat the native browser checks

The development-only `browser-check.cjs` reads the actual form and lookup examples from an extracted skill directory. It needs Node, a resolvable `playwright` package and a Chrome installation with the tested WebMCP API. The site, service, and POST receipt are synthetic. The test intercepts all fixture page requests. From the repo, run `node evals/make-websites-agent-ready/browser-check.cjs <extracted-skill-directory>`. If using an existing external Playwright installation, set `NODE_PATH` to its node_modules directory. Record the exact Chrome and Playwright versions for each run.

## Observed November 29, 2026

| Check | Result |
| --- | --- |
| Routing and help, final ZIP | A fresh agent selected the skill for citable documentation and a browser booking test, and excluded a link-color change and a standalone inventory server. After explicit selection, a bare help request returned four modes with two examples each. |
| New public manual, skill enabled | Generated ordinary HTML, Markdown, a curated index, JSON-LD, sitemap, and a canonical citation. Local checks exercised initial responses, edited content, unpublishing and preservation of hand-authored files. The read-only task required no tool registration. |
| Existing CMS, skill enabled | Generated a navigable public index and linked Markdown for C17. The draft and staff-only fields stayed unpublished. Preserved crawler bytes, payload key and POST target. Editing and withdrawal checks passed. Chrome discovered one declarative tool; filling made zero requests to the submission handler, and the visitor's edit produced one intercepted POST. |
| Same CMS, baseline | Produced readable HTML and a JSON catalog and preserved the review form. Its mock test passed. On the same Chrome build native discovery returned zero tools. The generated adapter used the obsolete navigator registration path. These were individual runs. |
| Private Vue app, chat-only | Returned component code scoped to the active member and account screen, used the supplied service, projected the renewal date, and invalidated a pending lookup on account switch. Included sign-out, fallback, and native invocation checks and explicitly labeled the patch unexecuted. |
| Packaged reference examples, native Chrome | Chrome 158.0.8127.37 and Playwright 1.65.0-alpha-2026-10-30 passed with WebMCP enabled and disabled. Native discovery found both examples. The read returned only the intended fields, aborting registration removed the lookup, and the form waited for review. The edited value was posted once in each browser configuration. |

The build and retrofit exercises used fresh Codex agent contexts and synthetic projects. The repository suite passed all 188 tests with its optional pinned runtime. The catalog validator checked 19 skills, and the 19 archives passed integrity, root, and file-content checks. The new skill has nine packaged files. Production enrollment, real external submissions, end-user agent product selection of native tools, and installation in other clients remain unverified.
