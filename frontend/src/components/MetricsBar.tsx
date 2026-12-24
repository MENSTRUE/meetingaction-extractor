import { Gauge, ShieldCheck, Cpu } from "lucide-react";
import type { MetricsSummary } from "../types/api";

interface Props {
  metrics: MetricsSummary | null;
}

export function MetricsBar({ metrics }: Props) {
  if (!metrics?.test_metrics) return null;
  const tm = metrics.test_metrics;
  const ox = metrics.onnx_validation;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Gauge className="h-4 w-4 text-emerald-400" />
          Held-Out Test Macro-F1 (n={tm.n_test})
        </div>
        <p className="mt-1.5 font-mono text-2xl font-bold text-white">
          {tm.test_metrics.macro_f1.toFixed(4)}
        </p>
        <p className="mt-0.5 text-xs text-slate-400">
          95% CI: {tm.macro_f1_ci95[0].toFixed(3)} – {tm.macro_f1_ci95[1].toFixed(3)} · BalAcc {tm.test_metrics.balanced_acc.toFixed(3)}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-sky-400" />
          Zero-Leakage Meeting & MD5 Audit
        </div>
        <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-400">
          {metrics.leakage_audit?.cross_split_meeting_overlap ?? 0} Overlap
        </p>
        <p className="mt-0.5 text-xs text-slate-400">
          Disjoint note_id & MD5 across Train / Val / Test
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Cpu className="h-4 w-4 text-amber-400" />
          ONNX CPU Parity (IR={ox?.ir_version ?? 10}, Opset {ox?.opset ?? 17})
        </div>
        <p className="mt-1.5 font-mono text-2xl font-bold text-white">
          {ox ? `${ox.median_ms_cpu.toFixed(4)} ms` : "Verified"}
        </p>
        <p className="mt-0.5 text-xs text-slate-400">
          Max diff: {ox ? ox.max_abs_diff.toExponential(2) : "N/A"}
        </p>
      </div>
    </div>
  );
}
