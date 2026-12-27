import { describe, expect, it } from "vitest";
import { getWorkspaceOperationsFeedback } from "./WorkspaceOperationsFeedback";

const base = { loading: false, error: false, decisionCount: 1, activityCount: 1, recordCount: 4 };

describe("workspace operations feedback", () => {
  it("prioritizes loading and error feedback before data states", () => {
    expect(getWorkspaceOperationsFeedback({ ...base, loading: true })).toMatchObject({ tone: "loading" });
    expect(getWorkspaceOperationsFeedback({ ...base, error: true })).toMatchObject({ tone: "error" });
  });

  it("describes empty, pending, success, and ready workspace states", () => {
    expect(getWorkspaceOperationsFeedback({ ...base, decisionCount: 0, activityCount: 0, recordCount: 0 })).toMatchObject({ tone: "empty" });
    expect(getWorkspaceOperationsFeedback({ ...base, pendingAction: "quality" })).toMatchObject({ tone: "pending", message: "Quality update is in progress…" });
    expect(getWorkspaceOperationsFeedback({ ...base, successMessage: "Data-quality check passed." })).toMatchObject({ tone: "success", message: "Data-quality check passed." });
    expect(getWorkspaceOperationsFeedback(base)).toMatchObject({ tone: "ready" });
  });
});
