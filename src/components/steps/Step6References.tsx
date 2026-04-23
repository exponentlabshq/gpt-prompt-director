"use client";

import { CreativeBrief } from "@/lib/types";
import TagInput from "@/components/TagInput";
import ChipSelector from "@/components/ChipSelector";

const REFERENCE_TYPES = [
  "Product packshot",
  "Brand moodboard",
  "Style reference",
  "Logo / brand mark",
  "Packaging design",
  "Prior campaign asset",
  "Competitor reference",
  "Color palette swatch",
];

interface Props {
  brief: CreativeBrief;
  onChange: (brief: CreativeBrief) => void;
}

export default function Step6References({ brief, onChange }: Props) {
  const refs = brief.references;
  const update = (patch: Partial<typeof refs>) =>
    onChange({ ...brief, references: { ...refs, ...patch } });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Reference assets
        </h2>
        <p className="text-zinc-400 text-sm">
          Reference images dramatically improve brand consistency and product
          fidelity. GPT-Image-2 supports up to 16 input images.
        </p>
      </div>

      {/* Has references toggle */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Will you attach reference images?
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => update({ has_reference_images: true })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              refs.has_reference_images
                ? "bg-indigo-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => update({ has_reference_images: false })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              !refs.has_reference_images
                ? "bg-indigo-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            No
          </button>
        </div>
      </div>

      {refs.has_reference_images && (
        <>
          {/* Reference types */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              What kinds of references will you provide?
            </label>
            <ChipSelector
              options={REFERENCE_TYPES}
              selected={refs.reference_types}
              onChange={(v) => update({ reference_types: v })}
              allowCustom
            />
          </div>

          {/* Preserve from inputs */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              What to preserve from reference images
            </label>
            <TagInput
              tags={refs.preserve_from_inputs}
              onChange={(v) => update({ preserve_from_inputs: v })}
              placeholder="e.g., Exact product shape, logo artwork, label layout…"
            />
          </div>

          {/* Change from inputs */}
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              What to change from reference images
            </label>
            <TagInput
              tags={refs.change_from_inputs}
              onChange={(v) => update({ change_from_inputs: v })}
              placeholder="e.g., Background environment, lighting mood, seasonal context…"
            />
          </div>

          {/* Reference role guidance */}
          <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <p className="text-sm text-indigo-300 font-medium mb-1">
              Tip: Label your reference roles
            </p>
            <p className="text-xs text-zinc-400">
              When attaching multiple images, state the role of each in your final
              prompt:
            </p>
            <ul className="text-xs text-zinc-400 mt-1 space-y-0.5 list-disc list-inside">
              <li>Image 1 = product packshot to preserve exactly</li>
              <li>Image 2 = lighting and mood reference</li>
              <li>Image 3 = set-design inspiration only</li>
            </ul>
          </div>
        </>
      )}

      {!refs.has_reference_images && brief.brand_profile.brand_name && (
        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p className="text-sm text-amber-300 font-medium">
            Brand-sensitive work without references
          </p>
          <p className="text-xs text-zinc-400 mt-1">
            You specified a brand ({brief.brand_profile.brand_name}) but no
            reference images. For best brand consistency, consider attaching
            product packshots, logo files, or moodboards.
          </p>
        </div>
      )}
    </div>
  );
}
