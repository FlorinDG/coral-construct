"use client";

import type { Messages } from "@/content/messages/types";
import { Arrow } from "./Icons";
import { useScrollTo } from "./SmoothScroll";
import { useLeadForm } from "./form/LeadFormProvider";

export function HeroQuickStart({
  projectTypes,
}: {
  projectTypes: Messages["form"]["projectTypes"];
}) {
  const scrollTo = useScrollTo();
  const { start } = useLeadForm();

  return (
    <div className="quick">
      {projectTypes.map((p) => (
        <button
          key={p.value}
          type="button"
          className="quick-option"
          onClick={() => {
            start(p.value);
            scrollTo("#contact");
          }}
        >
          <span>{p.label}</span>
          <small>{p.hint}</small>
          <Arrow />
        </button>
      ))}
    </div>
  );
}
