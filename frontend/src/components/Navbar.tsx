import { ClipboardList, Cpu, CheckCircle2, AlertTriangle } from "lucide-react";
import type { HealthResponse } from "../types/api";

interface Props {
  health: HealthResponse | null;
}

export function Navbar({ health }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-white">
              MeetingAction Extractor Studio
            </h1>
            <p className="text-xs text-slate-400">
              Day 69/100 · Action Items & Decisions Classifier + Owner/Deadline Extractor (ONNX CPU)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          {health?.model_loaded ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-300 ring-1 ring-emerald-500/30">
              <CheckCircle2 className="h-3.5 w-3.5" />
              ONNX Ready · {health.champion_model}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 font-medium text-rose-300 ring-1 ring-rose-500/30">
              <AlertTriangle className="h-3.5 w-3.5" />
              API Offline (start FastAPI :8000)
            </span>
          )}
          <span className="hidden items-center gap-1 rounded-full bg-slate-800/80 px-2.5 py-1 text-slate-300 sm:inline-flex">
            <Cpu className="h-3.5 w-3.5 text-amber-400" />
            CPU Runtime
          </span>
        </div>
      </div>
    </header>
  );
}
