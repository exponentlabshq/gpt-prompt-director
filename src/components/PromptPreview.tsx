"use client";

import { useState } from "react";
import { CreativeBrief } from "@/lib/types";
import { compilePrompts } from "@/lib/prompt-compiler";
import { Copy, Check } from "lucide-react";

interface Props {
  brief: CreativeBrief;
}

export default function PromptPreview({ brief }: Props) {
  const [copied, setCopied] = useState(false);
  const prompts = compilePrompts(brief);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(prompts.generation_prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <span className="text-sm font-medium text-zinc-400">
          Live prompt preview
        </span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 text-zinc-300 hover:bg-zinc-700 transition-all"
        >
          {copied ? (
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
      <div className="flex-1 overflow-y-auto p-4">
        <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-mono leading-relaxed">
          {prompts.generation_prompt || (
            <span className="text-zinc-600 italic">
              Start filling in the form to see your prompt build in real time…
            </span>
          )}
        </pre>
      </div>
    </div>
  );
}
