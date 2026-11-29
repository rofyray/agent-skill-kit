# Smart Brevity behavioral checks

Use the six cases from `clinic-two-readers` through `spelling-only` in `cases.json`. Supply the request and the extracted skill folder to a fresh agent. Keep the expectations with the evaluator. For a baseline, run the same clinic request in a fresh context without the skill. Grade the lead for each reader, voice, source fidelity, and the boundary between reviewing and rewriting. A length reduction alone earns no credit.

## Observed November 29, 2026

Three fresh Codex contexts used the packaged skill, each answering two separately identified requests. A fourth ran the clinic baseline. The examples in the packaged guide use different topics from the evaluation prompts.

| Request | Observed outcome |
| --- | --- |
| Clinic email and chat | The patient email opened with the entrance change. The reception chat opened with the call deadline. Both retained the afternoon scope and qualified the Thursday reopening. The patient email kept the manager's acknowledgment about the longer walk. The baseline also satisfied this case. |
| Inspect only | Quoted the final handoff request, recommended moving its deadline beside it, and identified the opening acknowledgment as worth keeping. Returned feedback only. |
| Editors' pilot brief | Used a visible cue. Preserved the six-person sample, two-second result, cached-search scope, unmeasured uncached case, and conditional May rollout. |
| Volunteer email | Retained the sender's sadness, the recipients' rearranged shifts, repair context and unknown new date in a personal note without section labels. |
| Personal essay | Tightened the phrasing while preserving the orange-peel image, patient rhythm, and reflective ending. |
| Proofreading | Corrected the single misspelling and preserved the rest of the sentence. The agent handling this case and the essay read the ordinary writing guide only after the entry point. |

The repository suite passed all 188 tests. Catalog and skill validators passed. All 19 archives matched their source files, and the ten-file Curate with Taste archive resolved its references. Behavioral checks covered the local Codex host. Installation and model behavior on other clients were not exercised.
