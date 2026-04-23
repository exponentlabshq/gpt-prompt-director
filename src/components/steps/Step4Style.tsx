"use client";

import { CreativeBrief } from "@/lib/types";
import {
  MOODS,
  MEDIUMS,
  STYLE_FAMILIES,
  LIGHTING_OPTIONS,
  FRAMING_OPTIONS,
  COMPOSITION_OPTIONS,
  FINISH_OPTIONS,
  COLOR_GRADE_OPTIONS,
} from "@/lib/defaults";
import ChipSelector from "@/components/ChipSelector";

interface Props {
  brief: CreativeBrief;
  onChange: (brief: CreativeBrief) => void;
}

export default function Step4Style({ brief, onChange }: Props) {
  const ad = brief.art_direction;
  const is = brief.image_style;

  const updateArt = (patch: Partial<typeof ad>) =>
    onChange({ ...brief, art_direction: { ...ad, ...patch } });
  const updateStyle = (patch: Partial<typeof is>) =>
    onChange({ ...brief, image_style: { ...is, ...patch } });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Style &amp; art direction
        </h2>
        <p className="text-zinc-400 text-sm">
          Define how the image should look and feel.
        </p>
      </div>

      {/* Medium */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Medium
        </label>
        <div className="flex flex-wrap gap-2">
          {MEDIUMS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => updateStyle({ medium: m.value })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                is.medium === m.value
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Style family */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Style family
        </label>
        <div className="flex flex-wrap gap-2">
          {STYLE_FAMILIES.map((sf) => (
            <button
              key={sf}
              type="button"
              onClick={() => updateStyle({ style_family: sf })}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                is.style_family === sf
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {sf}
            </button>
          ))}
        </div>
      </div>

      {/* Mood */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Mood
        </label>
        <ChipSelector
          options={MOODS}
          selected={ad.mood}
          onChange={(v) => updateArt({ mood: v })}
          allowCustom
          max={4}
        />
      </div>

      {/* Lighting */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Lighting
        </label>
        <div className="flex flex-wrap gap-2">
          {LIGHTING_OPTIONS.map((lo) => (
            <button
              key={lo}
              type="button"
              onClick={() => updateArt({ lighting: lo })}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                ad.lighting === lo
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {lo}
            </button>
          ))}
        </div>
      </div>

      {/* Framing */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Framing / camera distance
        </label>
        <div className="flex flex-wrap gap-2">
          {FRAMING_OPTIONS.map((fo) => (
            <button
              key={fo}
              type="button"
              onClick={() => updateArt({ framing: fo })}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                ad.framing === fo
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {fo}
            </button>
          ))}
        </div>
      </div>

      {/* Composition */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Composition
        </label>
        <div className="flex flex-wrap gap-2">
          {COMPOSITION_OPTIONS.map((co) => (
            <button
              key={co}
              type="button"
              onClick={() => updateArt({ composition: co })}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                ad.composition === co
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {co}
            </button>
          ))}
        </div>
      </div>

      {/* Background */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Background treatment
        </label>
        <input
          type="text"
          value={ad.background}
          onChange={(e) => updateArt({ background: e.target.value })}
          placeholder="e.g., Soft blurred bokeh, clean gradient, detailed environment…"
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Color grade */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Color treatment
        </label>
        <div className="flex flex-wrap gap-2">
          {COLOR_GRADE_OPTIONS.map((cg) => (
            <button
              key={cg}
              type="button"
              onClick={() => updateStyle({ color_grade: cg })}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                is.color_grade === cg
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {cg}
            </button>
          ))}
        </div>
      </div>

      {/* Finish */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Finish
        </label>
        <div className="flex flex-wrap gap-2">
          {FINISH_OPTIONS.map((fo) => (
            <button
              key={fo}
              type="button"
              onClick={() => updateStyle({ finish: fo })}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                is.finish === fo
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {fo}
            </button>
          ))}
        </div>
      </div>

      {/* Camera / lens feel */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Lens / camera feel
        </label>
        <input
          type="text"
          value={is.lens_feel}
          onChange={(e) => updateStyle({ lens_feel: e.target.value })}
          placeholder="e.g., Shallow depth of field, 85mm portrait lens, wide-angle…"
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
