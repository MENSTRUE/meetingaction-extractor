import { useState } from "react";
import { Sparkles, CheckSquare, Gavel, MessageSquare, User, Calendar, Download, Clock } from "lucide-react";
import type { ExtractResponse } from "../types/api";

const PRESETS: { label: string; text: string }[] = [
  {
    label: "Sprint Planning Sync",
    text: `Alice: Good morning everyone, thanks for joining the sprint planning call.
Bob: I will finish migrating the authentication service to OAuth2 by Friday.
Carol: We decided to freeze the API schema for v1.2 release next week.
David: Can you please review the staging logs before tomorrow?
Alice: Sarah will share the updated benchmark report by end of day.
Bob: Sounds good, let's catch up again on Monday.`,
  },
  {
    label: "Product Launch Review",
    text: `Maya: Let's review the launch checklist for the mobile app.
Raka: I'll deploy the hotfix for the checkout crash today.
Maya: We agreed to postpone the dark mode rollout until next sprint.
Budi: Please send the final press release draft to marketing by Thursday.
Raka: The staging server looks stable right now.`,
  },
];

interface Props {
  result: ExtractResponse | null;
  loading: boolean;
  onExtract: (transcript: string) => void;
}

export function MeetingStudio({ result, loading, onExtract }: Props) {
  const [transcript, setTranscript] = useState(PRESETS[0].text);
  const [filter, setFilter] = useState<"all" | "action_item" | "decision" | "other">("all");

  const filteredItems =
    result?.items.filter((it) => (filter === "all" ? true : it.zone === filter)) ?? [];

  const exportMarkdown = () => {
    if (!result) return;
    const actions = result.items.filter((i) => i.zone === "action_item");
    const decisions = result.items.filter((i) => i.zone === "decision");
    const lines = [
      "# Meeting Minutes — Extracted Summary",
      "",
      "## Action Items",
      ...actions.map(
        (a) =>
          `- [ ] ${a.text}${a.owner ? ` **(Owner: ${a.owner})**` : ""}${a.deadline ? ` *(Deadline: ${a.deadline})*` : ""}`
      ),
      "",
      "## Decisions",
      ...decisions.map((d) => `- ${d.text}${d.deadline ? ` *(${d.deadline})*` : ""}`),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "meeting_action_checklist.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 lg:col-span-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Meeting Transcript Input</h2>
          <span className="font-mono text-xs text-slate-400">
            {transcript.split("\n").filter((l) => l.trim().length >= 6).length} lines
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setTranscript(p.text);
                onExtract(p.text);
              }}
              className="rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-emerald-500/60 hover:text-white"
            >
              Preset: {p.label}
            </button>
          ))}
        </div>

        <textarea
          rows={11}
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste meeting transcript (one utterance per line, e.g. Alice: I will send the report by Friday.)"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
        />

        <button
          type="button"
          disabled={loading || transcript.trim().length < 6}
          onClick={() => onExtract(transcript)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
        >
          <Sparkles className="h-4 w-4" />
          {loading ? "Extracting with ONNX CPU..." : "Extract Action Items & Decisions"}
        </button>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 lg:col-span-7">
        {!result ? (
          <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center text-slate-400">
            <Sparkles className="mb-2 h-8 w-8 text-slate-600" />
            <p className="text-sm">Click a preset or paste a meeting transcript to run real-time ONNX extraction.</p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-300">
                  <CheckSquare className="h-3.5 w-3.5" /> {result.action_items_count} Action Items
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 font-semibold text-amber-300">
                  <Gavel className="h-3.5 w-3.5" /> {result.decisions_count} Decisions
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 font-medium text-slate-300">
                  <MessageSquare className="h-3.5 w-3.5" /> {result.other_count} Other
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-sky-400" /> {result.latency_ms} ms
                </span>
                <button
                  type="button"
                  onClick={exportMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
                >
                  <Download className="h-3.5 w-3.5" /> Export MD
                </button>
              </div>
            </div>

            <div className="flex gap-1.5 border-b border-slate-800 pb-2 text-xs">
              {(["all", "action_item", "decision", "other"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-lg px-3 py-1 font-medium capitalize transition ${
                    filter === tab
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab.replace("_", " ")}
                </button>
              ))}
            </div>

            <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
              {filteredItems.map((item) => (
                <div
                  key={item.line_number}
                  className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5"
                >
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                          item.zone === "action_item"
                            ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                            : item.zone === "decision"
                            ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/30"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {item.zone.replace("_", " ")}
                      </span>
                      {item.speaker && (
                        <span className="font-mono text-xs font-semibold text-sky-300">
                          {item.speaker}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">
                      conf {(item.confidence * 100).toFixed(1)}%
                    </span>
                  </div>

                  <p className="text-sm text-slate-100">{item.text}</p>

                  {(item.owner || item.deadline) && (
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      {item.owner && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-sky-300">
                          <User className="h-3 w-3" /> Owner: {item.owner}
                        </span>
                      )}
                      {item.deadline && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/15 px-2 py-0.5 font-mono text-rose-300">
                          <Calendar className="h-3 w-3" /> Deadline: {item.deadline}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
