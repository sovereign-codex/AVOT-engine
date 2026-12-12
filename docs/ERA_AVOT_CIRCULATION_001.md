# ERA-AVOT-CIRCULATION-001 - compatibility-preserving corrective candidate

Standing: non-default candidate, synthetic evidence only. No live inference, ingestion, dispatch, adoption or authority expansion.

## Two APIs, one inference substrate

Preserve current-main `conduction.ts` (`runCitPilot02Conduction`, `CitPilot02Result`) and its existing tests. The distinct ERA interface (`conductMonitorSignal`, `MonitorConductionResult`) lives in `monitor-conduction.ts`. Both are exported. The optional evidence ref and capture timestamp retain the original defaults for existing callers. The receiver receipt contract is outside this patch.

The ERA path rejects failed or inconsistent monitor activations before inference. It preserves the original activation and error references; a thrown error does not constitute a typed failure-return specimen. The existing open typed-return gate for exceptions remains open. The pre-conduction monitor recommendation remains distinct from the final post-inference recommendation. Refused, degraded and failed inference never produce a final council handoff.

The local adapter receives a fixed analysis-only instruction plus the summary encoded as a JSON string. This is not a security boundary: deterministic authority checks remain controlling. Completed inference must provide nonblank analysis and evidence before a review recommendation.

## Artifact lineage

The historical September fixture remains unchanged at 6038 bytes, SHA-256 `d1b20d1bd5571ff64902ff05dd163dd5648644497b401ce9e7028c42288b4c7e`, pinned producer `19ff2ceda7c4de75abd3946dcc712f7a38987c1c`. The successor `era-avot-circulation-001.corrective-01.completed.json` is separately retained at 6295 bytes, SHA-256 `0ea5f16c37ada3f9b07ebd11d0585660d2be9931a3dfc9df47a00866f3dd8f31`. Both carry the same logical specimen/evidence identity, not the same immutable artifact identity. The exact bytes are distinct and must not be co-promoted as interchangeable. The successor is derived by executing the synthetic adapter and deterministic capture timestamp, not by editing fixture JSON.

The local candidate is reconstructed from verified source blobs, not a complete repository checkout. Its producer identity in the delivery manifest is a local source-subset commit, not a remote repository revision. A full-checkout implementation must derive these bytes independently and record its actual exact producer commit before Archivist's receiving proof.

## Run tests

Run existing `npm test` in a complete, reviewed Engine checkout with installed approved dependencies. The new test re-derives the successor and asserts its digest and byte identity, and independently checks historical fixture preservation. The test helper `monitor-conduction.fixture.ts` exports `deriveEraCompletedFixture` for deliberate create-only generation in a disposable location. Existing receiver-contract tests remain a separate required check. No workflow activation, merge, or live transport is authorized by these tests.
