"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckoutStep = "entrega" | "pagamento" | "revisao" | "sucesso";

const steps: { id: CheckoutStep; label: string }[] = [
  { id: "entrega", label: "Entrega" },
  { id: "pagamento", label: "Pagamento" },
  { id: "revisao", label: "Revisão" },
];

export function Stepper({
  current,
  onStepClick,
}: {
  current: CheckoutStep;
  onStepClick: (step: CheckoutStep) => void;
}) {
  const currentIndex = steps.findIndex((s) => s.id === current);

  return (
    <ol className="flex items-center">
      {steps.map((step, i) => {
        const isComplete = i < currentIndex;
        const isActive = i === currentIndex;
        const clickable = isComplete;

        return (
          <li key={step.id} className="flex flex-1 items-center last:flex-none">
            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick(step.id)}
              className={cn(
                "flex items-center gap-2.5",
                clickable && "cursor-pointer"
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border text-xs transition-colors",
                  isActive && "border-primary bg-primary text-primary-foreground",
                  isComplete &&
                    "border-foreground bg-foreground text-background",
                  !isActive && !isComplete && "border-border text-muted-foreground"
                )}
              >
                {isComplete ? <Check className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-xs uppercase tracking-[0.12em]",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "mx-3 h-px flex-1 transition-colors",
                  i < currentIndex ? "bg-foreground" : "bg-border"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
