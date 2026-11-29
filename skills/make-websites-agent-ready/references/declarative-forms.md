# Expose a native form

Trace the existing form from its action, method, named fields, and submitter through validation, confirmation, and success or failure. Inspect the rendered HTML if the form comes from a component or CMS. Determine whether invocation should fill a draft for review or immediately run an operation. Prefer review for messages, applications, reservations, and other consequential submissions. An idempotent public search can be a candidate for automatic submission.

## Adapt the form in place

For example, a collection site with a working hold form could annotate its current markup like this. Substitute the site's real action, data model, accessible labels, existing hidden fields, and button text.

```html
<form method="post" action="/holds"
      toolname="prepare_hold"
      tooldescription="Fill the hold request for the visitor to review and send.">
  <label for="item-code">Item code</label>
  <input id="item-code" name="item_code" required
         toolparamdescription="The item code shown in the collection.">
  <button type="submit">Send hold request</button>
</form>
```

Keep required fields, options and constraints aligned with the backend. Distinguish the label a person sees from the submitted value of a select option. Add `toolparamdescription` only where it clarifies the parameter. Inspect the browser-generated schema for missing, unintended, or sensitive inputs. Keep CSRF and other internal tokens managed by the application's submission path. If the browser exposes a field that cannot be safely delegated, redesign the integration or leave the form on its ordinary path.

With `toolautosubmit` omitted, Chrome's declarative invocation fills the form for a user to review and submit. Check edit, cancel, and reset behavior, then confirm the visible form posts once. Add `toolautosubmit` only when immediate submission fits the intended action. A visual cue such as `:tool-form-active` may help a person see which form is active. Preserve native focus and keyboard behavior.

## Return actual outcomes

Native navigation may already give the visitor and agent a suitable result page. Keep that route when it works. If a JavaScript handler already intercepts the form, share its validation and **single** submission promise. For an agent-invoked submit, feature-detect `event.respondWith` and check `event.agentInvoked`. Call `preventDefault()` and supply the promise to `respondWith()` synchronously in the submit handler, before awaiting network work. Have that promise resolve to a minimal receipt after the shared service confirms success. Preserve the human UI's error path and distinguish a rejected or unconfirmed request from a successful send. Review manually submitted drafts in the target browser since the resulting submit event can follow the human path.

Verify against the target version before using experimental attributes or events. Local support, production origin-trial enrollment, and expiry are separate decisions. Use the target's current developer settings for testing and identify who owns any production token. [Chrome form API](https://developer.chrome.com/docs/ai/webmcp/declarative-api), [API changes](https://developer.chrome.com/docs/ai/webmcp/updates), and [browser availability](https://developer.chrome.com/docs/ai/webmcp).
