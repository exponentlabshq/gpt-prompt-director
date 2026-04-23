"use client";

import { CreativeBrief } from "@/lib/types";
import { ASPECT_RATIOS } from "@/lib/defaults";
import TagInput from "@/components/TagInput";
import { AlertTriangle } from "lucide-react";

interface Props {
  brief: CreativeBrief;
  onChange: (brief: CreativeBrief) => void;
}

export default function Step5CopySpecs({ brief, onChange }: Props) {
  const cr = brief.copy_requirements;
  const ts = brief.technical_specs;

  const updateCopy = (patch: Partial<typeof cr>) =>
    onChange({ ...brief, copy_requirements: { ...cr, ...patch } });
  const updateSpecs = (patch: Partial<typeof ts>) =>
    onChange({ ...brief, technical_specs: { ...ts, ...patch } });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Copy &amp; technical specs
        </h2>
        <p className="text-zinc-400 text-sm">
          Text handling and output requirements.
        </p>
      </div>

      {/* Has text toggle */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Does the image need text in it?
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => updateCopy({ has_text: true })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              cr.has_text
                ? "bg-indigo-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            Yes, include text
          </button>
          <button
            type="button"
            onClick={() => updateCopy({ has_text: false })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              !cr.has_text
                ? "bg-indigo-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            No text
          </button>
        </div>
      </div>

      {cr.has_text && (
        <>
          {/* Text lines */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Exact text to appear in the image
            </label>
            <TagInput
              tags={cr.text_lines}
              onChange={(v) => updateCopy({ text_lines: v })}
              placeholder='Type a line of text and press Enter (e.g., "Brew Boldly")'
            />
            <p className="text-xs text-zinc-500 mt-1">
              Each entry becomes a separate &quot;verbatim&quot; instruction. Keep copy short.
            </p>
          </div>

          {/* CTA */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Call-to-action text
            </label>
            <input
              type="text"
              value={cr.cta}
              onChange={(e) => updateCopy({ cta: e.target.value })}
              placeholder='e.g., "Shop Now", "Learn More"…'
              className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Prefer overlay */}
          <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <AlertTriangle size={16} className="text-amber-400 mt-0.5 shrink-0" />
            <div className="text-sm">
              <p className="text-amber-300 font-medium">
                Consider post-production text overlay
              </p>
              <p className="text-zinc-400 mt-1">
                AI-generated text can be imprecise. For business-critical copy, leave
                negative space and add text in design software.
              </p>
              <button
                type="button"
                onClick={() =>
                  updateCopy({ prefer_overlay: !cr.prefer_overlay })
                }
                className={`mt-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  cr.prefer_overlay
                    ? "bg-amber-500 text-black"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
              >
                {cr.prefer_overlay
                  ? "Overlay mode ON — will leave space"
                  : "Use overlay mode instead"}
              </button>
            </div>
          </div>
        </>
      )}

      <hr className="border-zinc-800" />

      {/* Aspect ratio */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Aspect ratio
        </label>
        <div className="flex flex-wrap gap-2">
          {ASPECT_RATIOS.map((ar) => (
            <button
              key={ar.value}
              type="button"
              onClick={() => updateSpecs({ aspect_ratio: ar.value })}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                ts.aspect_ratio === ar.value
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {ar.label}
            </button>
          ))}
        </div>
      </div>

      {/* Background mode */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Background mode
        </label>
        <div className="flex gap-2">
          {(["opaque", "transparent", "auto"] as const).map((bg) => (
            <button
              key={bg}
              type="button"
              onClick={() => updateSpecs({ background: bg })}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                ts.background === bg
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {bg}
            </button>
          ))}
        </div>
      </div>

      {/* Variant count */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Number of variants
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => updateSpecs({ variant_count: n })}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                ts.variant_count === n
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Output notes */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Additional output notes
        </label>
        <TagInput
          tags={ts.output_notes}
          onChange={(v) => updateSpecs({ output_notes: v })}
          placeholder="e.g., High resolution, print-ready, crop-safe edges…"
        />
      </div>
    </div>
  );
}
