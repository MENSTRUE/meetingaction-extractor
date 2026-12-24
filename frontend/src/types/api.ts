export interface ExtractedItem {
  line_number: number;
  speaker: string | null;
  text: string;
  zone: "other" | "decision" | "action_item";
  confidence: number;
  probabilities: Record<string, number>;
  owner: string | null;
  deadline: string | null;
}

export interface ExtractResponse {
  total_lines: number;
  action_items_count: number;
  decisions_count: number;
  other_count: number;
  items: ExtractedItem[];
  latency_ms: number;
  model_name: string;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  champion_model: string;
  onnx_file: string;
  input_name: string;
  classes: string[];
}

export interface MetricsSummary {
  test_metrics?: {
    champion_model: string;
    n_test: number;
    test_metrics: { macro_f1: number; balanced_acc: number; accuracy: number };
    macro_f1_ci95: [number, number];
  };
  onnx_validation?: {
    onnx_file: string;
    ir_version: number;
    opset: number;
    max_abs_diff: number;
    median_ms_cpu: number;
    passed: boolean;
  };
  leakage_audit?: {
    cross_split_md5_overlap: number;
    cross_split_meeting_overlap: number;
    verified_disjoint: boolean;
  };
}
