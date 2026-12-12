import type { InferenceRuntimeAdapter } from "../inference/adapter.js";
import type { InferenceCapability } from "../inference/contracts.js";
import { conductMonitorSignal } from "./monitor-conduction.js";
import {
  runSyntheticMonitorActivation,
  type MonitorManifestV01,
  type SyntheticMonitorEvent,
} from "./monitor.js";

export const manifest: MonitorManifestV01 = {
  monitor_id: "monitor-era-circulation-001",
  participant_id: "avot-era-circulation",
  participant_class: "avot_monitor",
  domain: "institutional-coherence",
  status: "candidate",
  host_runtime: "avot-engine",
  activation: {
    event_types: ["research_signal_observation"],
    schedule_fallback: null,
  },
  sensing_scope: {
    sources: ["synthetic_fixture"],
    queries: ["era avot circulation"],
    exclusions: ["live_monitoring"],
  },
  interpretive_scope: {
    objectives: ["era-avot-circulation-001"],
    repositories: ["AVOT-engine", "AVOT-ARCHIVIST"],
    notion_surfaces: ["ERA_RESTAGING_DESIGN_001"],
  },
  authority_posture: "analysis_only",
  permitted_actions: ["observe", "normalize", "compare", "interpret", "recommend", "return_evidence"],
  prohibited_actions: ["create_work", "authorize_execution", "merge", "promote_canon", "mutate_institutional_memory"],
  signal_contract: "SIGNAL_PACKET_v0.1",
  return_contract: "EVIDENCE_RETURN_v0.1",
  dormancy_condition: "signal returned or no material change",
};

export const capability: InferenceCapability = {
  capability_id: "local-chat",
  runtime: "era-test-runtime",
  model: "era-test-model",
  node: "era-test-node",
  capabilities: ["chat"],
  privacy_boundaries: ["local_only"],
  strategies: ["direct"],
  available: true,
  evidence_capable: true,
  cost_class: "zero_marginal",
  trust_level: "local",
};

export function event(materialChange = true): SyntheticMonitorEvent {
  return {
    event_id: "era-avot-circulation-001",
    event_type: "research_signal_observation",
    observed_at: "2026-09-20T17:00:00Z",
    source_ref: "source:era-avot-circulation-raw-001",
    evidence_ref: "evidence:era-avot-circulation-derived-001",
    subject: "Synthetic institutional coherence signal",
    summary: "A synthetic signal for current-main Engine and Archivist circulation testing.",
    material_change: materialChange,
    novelty_score: 0.8,
    confidence: 0.9,
    recommended_disposition: "research_review",
  };
}

export function adapter(status: "completed" | "refused" | "degraded" | "failed"): InferenceRuntimeAdapter {
  return {
    runtime: "era-test-runtime",
    execute: async ({ request, plan }) => ({
      request_id: request.request_id,
      status,
      output: status === "completed" || status === "degraded" ? `synthetic ${status} analysis return` : undefined,
      capability_used: plan.target_capability,
      runtime_used: plan.target_runtime,
      model_used: plan.target_model,
      node_refs: plan.target_node ? [plan.target_node] : [],
      verification: { required: false, status: "not_required" },
      provenance_refs: ["runtime:era-test-runtime"],
      evidence_refs: [`evidence:era-${status}-001`],
      authority_effect: "analysis_return",
    }),
  };
}

// The same logical specimen is deliberately retained; each artifact revision is digest-addressed.
export async function deriveEraCompletedFixture(): Promise<Buffer> {
  const result = await conductMonitorSignal(
    runSyntheticMonitorActivation(manifest, event(true)),
    [capability], [adapter("completed")], "2026-09-20T17:00:00.000Z",
  );
  return Buffer.from(JSON.stringify({ fixture_id: "ERA-AVOT-CIRCULATION-001", result }, null, 2) + "\n", "utf8");
}
