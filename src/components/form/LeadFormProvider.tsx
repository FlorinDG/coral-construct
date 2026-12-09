"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Messages } from "@/content/messages/types";
import { autoAdvances, prune, validateAll, validateStep, visibleSteps } from "@/lib/form/engine";
import type { Answers, Errors, Step, Value } from "@/lib/form/types";

type Status = "editing" | "sending" | "sent" | "error";

type Ctx = {
  flow: Step[];
  form: Messages["form"];
  replyPromise: string;
  answers: Answers;
  errors: Errors;
  steps: Step[];
  step: Step;
  index: number;
  status: Status;
  set: (id: string, v: Value | undefined) => void;
  next: () => void;
  back: () => void;
  submit: () => Promise<void>;
  /** Answer the first question from outside the form (hero quick-start). */
  start: (project: string) => void;
  /** Jump back to an earlier step (from the summary). */
  goTo: (stepId: string) => void;
};

const LeadFormContext = createContext<Ctx | null>(null);

export function useLeadForm() {
  const ctx = useContext(LeadFormContext);
  if (!ctx) throw new Error("useLeadForm outside LeadFormProvider");
  return ctx;
}

export function LeadFormProvider({
  children,
  source,
  flow,
  form,
  replyPromise = "",
}: {
  children: React.ReactNode;
  source: string;
  flow: Step[];
  form: Messages["form"];
  replyPromise?: string;
}) {
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Errors>({});
  const [cursor, setCursor] = useState(flow[0].id);
  const [status, setStatus] = useState<Status>("editing");

  const steps = useMemo(() => visibleSteps(flow, answers), [flow, answers]);
  const found = steps.findIndex((s) => s.id === cursor);
  const index = found === -1 ? 0 : found;
  const step = steps[index];

  const go = useCallback(
    (a: Answers, from: number, delta: number) => {
      const list = visibleSteps(flow, a);
      const target = list[Math.max(0, Math.min(list.length - 1, from + delta))];
      setCursor(target.id);
      setErrors({});
    },
    [flow],
  );

  const submit = useCallback(async () => {
    const all = validateAll(flow, answers);
    if (Object.keys(all).length) {
      setErrors(all);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source, answers: prune(flow, answers) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }, [answers, flow, source]);

  const next = useCallback(() => {
    const e = validateStep(step, answers);
    setErrors(e);
    if (Object.keys(e).length) return;
    if (index === steps.length - 1) void submit();
    else go(answers, index, 1);
  }, [answers, go, index, step, steps.length, submit]);

  const set = useCallback(
    (id: string, v: Value | undefined) => {
      const a = { ...answers, [id]: v };
      setAnswers(a);
      setErrors((e) => {
        if (!e[id]) return e;
        const rest = { ...e };
        delete rest[id];
        return rest;
      });
      if (autoAdvances(step, a) && step.questions.some((q) => q.id === id) && v !== undefined) {
        setTimeout(() => go(a, visibleSteps(flow, a).findIndex((s) => s.id === step.id), 1), 180);
      }
    },
    [answers, flow, go, step],
  );

  const back = useCallback(() => go(answers, index, -1), [answers, go, index]);

  const start = useCallback(
    (project: string) => {
      const a = { ...answers, project };
      setAnswers(a);
      setStatus("editing");
      setErrors({});
      const list = visibleSteps(flow, a);
      setCursor((list[1] ?? list[0]).id);
    },
    [answers, flow],
  );

  const goTo = useCallback((stepId: string) => {
    setCursor(stepId);
    setErrors({});
  }, []);

  return (
    <LeadFormContext.Provider
      value={{ flow, form, replyPromise, answers, errors, steps, step, index, status, set, next, back, submit, start, goTo }}
    >
      {children}
    </LeadFormContext.Provider>
  );
}
