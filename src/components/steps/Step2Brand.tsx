"use client";

import { CreativeBrief } from "@/lib/types";
import { BRAND_PERSONALITIES } from "@/lib/defaults";
import ChipSelector from "@/components/ChipSelector";
import TagInput from "@/components/TagInput";

interface Props {
  brief: CreativeBrief;
  onChange: (brief: CreativeBrief) => void;
}

export default function Step2Brand({ brief, onChange }: Props) {
  const bp = brief.brand_profile;
  const update = (patch: Partial<typeof bp>) =>
    onChange({ ...brief, brand_profile: { ...bp, ...patch } });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Brand context</h2>
        <p className="text-zinc-400 text-sm">
          Define brand identity so the prompt preserves what matters.
        </p>
      </div>

      {/* Brand name */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Brand name
        </label>
        <input
          type="text"
          value={bp.brand_name}
          onChange={(e) => update({ brand_name: e.target.value })}
          placeholder="e.g., Acme Co."
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Brand personality */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Brand personality
        </label>
        <ChipSelector
          options={BRAND_PERSONALITIES}
          selected={bp.personality}
          onChange={(v) => update({ personality: v })}
          allowCustom
        />
      </div>

      {/* Brand colors */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Brand colors
        </label>
        <TagInput
          tags={bp.colors}
          onChange={(v) => update({ colors: v })}
          placeholder="e.g., Deep forest green, Pearl white…"
        />
      </div>

      {/* Must keep */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Visual elements that must be preserved
        </label>
        <TagInput
          tags={bp.must_keep}
          onChange={(v) => update({ must_keep: v })}
          placeholder="e.g., Logo placement, packaging shape, brand typeface…"
        />
      </div>

      {/* Logo rules */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Logo usage rules
        </label>
        <input
          type="text"
          value={bp.logo_rules}
          onChange={(e) => update({ logo_rules: e.target.value })}
          placeholder="e.g., Always white on dark, never rotated, minimum clear space…"
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Avoid */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Brand &quot;never do this&quot; rules
        </label>
        <TagInput
          tags={bp.avoid}
          onChange={(v) => update({ avoid: v })}
          placeholder="e.g., No neon colors, no cartoonish elements, no stock clichés…"
        />
      </div>
    </div>
  );
}
