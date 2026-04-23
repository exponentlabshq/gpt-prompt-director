"use client";

import {
  Check,
  Briefcase,
  Palette,
  Box,
  Paintbrush,
  Type,
  ImageIcon,
  FileOutput,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface StepDef {
  num: number;
  label: string;
  icon: LucideIcon;
}

const STEPS: StepDef[] = [
  { num: 1, label: "Job Type", icon: Briefcase },
  { num: 2, label: "Brand", icon: Palette },
  { num: 3, label: "Subject", icon: Box },
  { num: 4, label: "Style", icon: Paintbrush },
  { num: 5, label: "Copy & Specs", icon: Type },
  { num: 6, label: "References", icon: ImageIcon },
  { num: 7, label: "Output", icon: FileOutput },
];

interface StepIndicatorProps {
  current: number;
  onStepClick: (step: number) => void;
}

export default function StepIndicator({
  current,
  onStepClick,
}: StepIndicatorProps) {
  return (
    <nav
      className="flex items-center justify-between sm:justify-start sm:gap-1 overflow-x-auto pb-2"
      aria-label="Progress steps"
    >
      {STEPS.map((step, i) => {
        const isComplete = step.num < current;
        const isCurrent = step.num === current;
        const Icon = step.icon;

        return (
          <button
            key={step.num}
            onClick={() => onStepClick(step.num)}
            aria-label={`${step.label}${isCurrent ? " (current)" : ""}${isComplete ? " (complete)" : ""}`}
            aria-current={isCurrent ? "step" : undefined}
            data-testid={`step-${step.num}`}
            className={`flex items-center gap-2 rounded-lg font-medium transition-all
              px-2.5 py-2 text-xs
              sm:px-3 sm:py-2 sm:text-sm
              ${
                isCurrent
                  ? "bg-indigo-600 text-white"
                  : isComplete
                  ? "bg-zinc-800 text-indigo-400 hover:bg-zinc-700"
                  : "bg-zinc-900 text-zinc-500 hover:bg-zinc-800"
              }`}
          >
            {/* Icon — always visible, shows check when complete */}
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-full shrink-0 ${
                isComplete
                  ? "bg-indigo-500/30 text-indigo-300"
                  : isCurrent
                  ? "bg-white/20 text-white"
                  : "bg-zinc-800 text-zinc-500"
              }`}
            >
              {isComplete ? <Check size={13} /> : <Icon size={13} />}
            </span>

            {/* Label — hidden on mobile, visible on sm+ */}
            <span className="hidden sm:inline whitespace-nowrap">
              {step.label}
            </span>

            {/* Separator — desktop only */}
            {i < STEPS.length - 1 && (
              <span className="text-zinc-700 ml-1 hidden md:inline">›</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
