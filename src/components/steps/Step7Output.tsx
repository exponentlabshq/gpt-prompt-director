"use client";

import { useState } from "react";
import { CreativeBrief, GeneratedPrompts, ValidationWarning } from "@/lib/types";
import { compilePrompts, exportAsMarkdown, exportAsJSON } from "@/lib/prompt-compiler";
import { validateBrief } from "@/lib/validation";
import {
  Copy,
  Check,
  Download,
  AlertTriangle,
  AlertCircle,
  Info,
  FileText,
  Code,
} from "lucide-react";

interface Props {
  brief: CreativeBrief;
}

type TabId = "generation" | "edit" | "variations" | "json";

export default function Step7Output({ brief }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>("generation");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const prompts: GeneratedPrompts = compilePrompts(brief);
  const warnings: ValidationWarning[] = validateBrief(brief);

  const copyToClipboard = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const severityIcon = (severity: ValidationWarning["severity"]) => {
    switch (severity) {
      case "error":
        return <AlertCircle size={14} className="text-red-400" />;
      case "warning":
        return <AlertTriangle size={14} className="text-amber-400" />;
      case "info":
        return <Info size={14} className="text-blue-400" />;
    }
  };

  const severityBg = (severity: ValidationWarning["severity"]) => {
    switch (severity) {
      case "error":
        return "bg-red-500/10 border-red-500/20";
      case "warning":
        return "bg-amber-500/10 border-amber-500/20";
      case "info":
        return "bg-blue-500/10 border-blue-500/20";
    }
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "generation", label: "Generation Prompt", icon: <FileText size={14} /> },
    { id: "edit", label: "Edit Prompt", icon: <FileText size={14} /> },
    { id: "variations", label: "Variations", icon: <FileText size={14} /> },
    { id: "json", label: "JSON", icon: <Code size={14} /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Your prompts are ready
        </h2>
        <p className="text-zinc-400 text-sm">
          Copy, export, or refine. Each output is optimized for GPT-Image-2.
        </p>
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="space-y-2">
          {warnings.map((w, i) => (
            <div
              key={i}
              className={`flex items-start gap-2 p-3 rounded-lg border ${severityBg(
                w.severity
              )}`}
            >
              <span className="mt-0.5">{severityIcon(w.severity)}</span>
              <p className="text-sm text-zinc-300">{w.message}</p>
            </div>
          ))}
        </div>
      )}

      {/* Export buttons */}
      <div className="flex gap-2">
        <button
          onClick={() =>
            downloadFile(
              exportAsMarkdown(prompts),
              "prompt-director-output.md",
              "text/markdown"
            )
          }
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-all"
        >
          <Download size={14} />
          Export Markdown
        </button>
        <button
          onClick={() =>
            downloadFile(
              exportAsJSON(brief, prompts),
              "prompt-director-output.json",
              "application/json"
            )
          }
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-all"
        >
          <Download size={14} />
          Export JSON
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-zinc-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-b-2 transition-all ${
              activeTab === tab.id
                ? "border-indigo-500 text-indigo-400"
                : "border-transparent text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="space-y-4">
        {activeTab === "generation" && (
          <PromptBlock
            title="Generation Prompt"
            content={prompts.generation_prompt}
            id="gen"
            copiedId={copiedId}
            onCopy={copyToClipboard}
          />
        )}

        {activeTab === "edit" && (
          <PromptBlock
            title="Edit Prompt"
            content={prompts.edit_prompt}
            id="edit"
            copiedId={copiedId}
            onCopy={copyToClipboard}
          />
        )}

        {activeTab === "variations" && (
          <div className="space-y-4">
            {prompts.variation_prompts.map((v, i) => (
              <PromptBlock
                key={i}
                title={`Variant ${i + 1}`}
                content={v}
                id={`var-${i}`}
                copiedId={copiedId}
                onCopy={copyToClipboard}
              />
            ))}
          </div>
        )}

        {activeTab === "json" && (
          <PromptBlock
            title="Structured JSON"
            content={exportAsJSON(brief, prompts)}
            id="json"
            copiedId={copiedId}
            onCopy={copyToClipboard}
          />
        )}
      </div>

      {/* Production notes */}
      {prompts.production_notes.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-zinc-300 mb-2">
            Production notes
          </h3>
          <ul className="space-y-1">
            {prompts.production_notes.map((note, i) => (
              <li
                key={i}
                className="text-sm text-zinc-400 flex items-start gap-2"
              >
                <span className="text-zinc-600 mt-1">-</span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Reference suggestions */}
      {prompts.reference_suggestions.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-zinc-300 mb-2">
            Suggested reference inputs
          </h3>
          <ul className="space-y-1">
            {prompts.reference_suggestions.map((ref, i) => (
              <li
                key={i}
                className="text-sm text-zinc-400 flex items-start gap-2"
              >
                <span className="text-zinc-600 mt-1">-</span>
                {ref}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function PromptBlock({
  title,
  content,
  id,
  copiedId,
  onCopy,
}: {
  title: string;
  content: string;
  id: string;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800">
        <span className="text-sm font-medium text-zinc-400">{title}</span>
        <button
          onClick={() => onCopy(content, id)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-all"
        >
          {copiedId === id ? (
            <>
              <Check size={12} className="text-green-400" />
              Copied
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-sm text-zinc-200 whitespace-pre-wrap overflow-x-auto font-mono leading-relaxed">
        {content}
      </pre>
    </div>
  );
}
