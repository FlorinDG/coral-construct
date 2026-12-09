"use client";

import { getMessages } from "@/content/messages";
import { summarize } from "@/lib/form/engine";
import { useLeadForm } from "./LeadFormProvider";

export function LeadSummary() {
  const { locale, flow, answers, steps, index, status, goTo } = useLeadForm();
  const m = getMessages(locale).form;
  const rows = summarize(flow, answers);
  const reachable = new Set(steps.slice(0, index + 1).map((s) => s.id));
  const progress = Math.round(((status === "sent" ? steps.length : index) / steps.length) * 100);

  return (
    <div className="card summary" aria-live="polite">
      <div className="summary-head">
        <p className="summary-title">{m.summaryTitle}</p>
        <span className="summary-pct">{progress}%</span>
      </div>
      {rows.length === 0 ? (
        <p className="summary-empty">{m.summaryEmpty}</p>
      ) : (
        <dl className="summary-list">
          {rows.map((r) => {
            const editable = status !== "sent" && reachable.has(r.stepId) && steps[index]?.id !== r.stepId;
            return (
              <div key={r.questionId} className="summary-row">
                <dt>{r.label}</dt>
                <dd>
                  {editable ? (
                    <button type="button" onClick={() => goTo(r.stepId)} aria-label={`${m.summaryChangePrefix} ${r.label}`}>
                      {r.value}
                      <span aria-hidden className="summary-edit">
                        ✎
                      </span>
                    </button>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}
