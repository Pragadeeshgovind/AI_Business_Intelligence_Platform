export type WorkspaceOperationsFeedbackInput = {
  loading: boolean;
  error: boolean;
  decisionCount: number;
  activityCount: number;
  recordCount: number;
  pendingAction?: "decision" | "activity" | "quality";
  successMessage?: string | null;
};

export type WorkspaceOperationsFeedbackState = {
  tone: "loading" | "error" | "empty" | "pending" | "success" | "ready";
  message: string;
};

export function getWorkspaceOperationsFeedback(input: WorkspaceOperationsFeedbackInput): WorkspaceOperationsFeedbackState {
  if (input.loading) return { tone: "loading", message: "Loading live workspace operations…" };
  if (input.error) return { tone: "error", message: "Workspace operations are unavailable. You can retry safely." };
  if (input.pendingAction) return { tone: "pending", message: `${input.pendingAction[0].toUpperCase()}${input.pendingAction.slice(1)} update is in progress…` };
  if (input.successMessage) return { tone: "success", message: input.successMessage };
  if (!input.decisionCount && !input.activityCount && !input.recordCount) return { tone: "empty", message: "No workspace activity is available yet. Initialize or explore your workspace to begin." };
  return { tone: "ready", message: "Live workspace operations are current." };
}

export function WorkspaceOperationsFeedback({ feedback }: { feedback: WorkspaceOperationsFeedbackState }) {
  const tones = {
    loading: "border-white/10 bg-white/[.035] text-slate-400",
    error: "border-rose-400/20 bg-rose-400/5 text-rose-200",
    empty: "border-amber-300/20 bg-amber-300/5 text-amber-100",
    pending: "border-[#7c8cff]/20 bg-[#7c8cff]/8 text-[#c2c9ff]",
    success: "border-[#61e6b8]/20 bg-[#61e6b8]/8 text-[#8df0ce]",
    ready: "border-[#61e6b8]/20 bg-[#61e6b8]/8 text-[#8df0ce]",
  } as const;
  return <p aria-live="polite" className={`mt-3 rounded-lg border px-3 py-2 text-xs font-semibold ${tones[feedback.tone]}`}>{feedback.message}</p>;
}
