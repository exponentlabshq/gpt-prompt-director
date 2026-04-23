"use client";

import { useState } from "react";
import { CreativeBrief } from "@/lib/types";
import { defaultBrief } from "@/lib/defaults";
import StepIndicator from "@/components/StepIndicator";
import PromptPreview from "@/components/PromptPreview";
import Step1JobType from "@/components/steps/Step1JobType";
import Step2Brand from "@/components/steps/Step2Brand";
import Step3Subject from "@/components/steps/Step3Subject";
import Step4Style from "@/components/steps/Step4Style";
import Step5CopySpecs from "@/components/steps/Step5CopySpecs";
import Step6References from "@/components/steps/Step6References";
import Step7Output from "@/components/steps/Step7Output";
import { ChevronLeft, ChevronRight, Sparkles, RotateCcw } from "lucide-react";

const TOTAL_STEPS = 7;

export default function Home() {
  const [step, setStep] = useState(1);
  const [brief, setBrief] = useState<CreativeBrief>(defaultBrief);
  const [showPreview, setShowPreview] = useState(false);

  const goNext = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  const goPrev = () => setStep((s) => Math.max(s - 1, 1));
  const reset = () => {
    setBrief(defaultBrief);
    setStep(1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1JobType brief={brief} onChange={setBrief} />;
      case 2:
        return <Step2Brand brief={brief} onChange={setBrief} />;
      case 3:
        return <Step3Subject brief={brief} onChange={setBrief} />;
      case 4:
        return <Step4Style brief={brief} onChange={setBrief} />;
      case 5:
        return <Step5CopySpecs brief={brief} onChange={setBrief} />;
      case 6:
        return <Step6References brief={brief} onChange={setBrief} />;
      case 7:
        return <Step7Output brief={brief} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-semibold text-white leading-none">
                  Prompt Director
                </h1>
                <p className="text-[10px] text-zinc-500 leading-none mt-0.5">
                  GPT-Image-2 Optimizer
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-all lg:hidden"
              >
                {showPreview ? "Hide preview" : "Show preview"}
              </button>
              <button
                onClick={reset}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300 transition-all"
              >
                <RotateCcw size={12} />
                Reset
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Step indicator */}
      <div className="border-b border-zinc-800 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <StepIndicator current={step} onStepClick={setStep} />
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Interview form */}
            <div className="lg:col-span-3">
              <div className="max-w-2xl">{renderStep()}</div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 max-w-2xl">
                <button
                  onClick={goPrev}
                  disabled={step === 1}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft size={16} />
                  Back
                </button>
                <span className="text-xs text-zinc-600">
                  Step {step} of {TOTAL_STEPS}
                </span>
                {step < TOTAL_STEPS ? (
                  <button
                    onClick={goNext}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition-all"
                  >
                    Next
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>

            {/* Live preview panel — desktop always, mobile toggleable */}
            <div
              className={`lg:col-span-2 ${
                showPreview ? "block" : "hidden lg:block"
              }`}
            >
              <div className="sticky top-32 max-h-[calc(100vh-10rem)]">
                <PromptPreview brief={brief} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-zinc-600 text-center">
            Prompt Director builds structured prompts optimized for GPT-Image-2
            workflows. Not affiliated with OpenAI.
          </p>
        </div>
      </footer>
    </div>
  );
}
