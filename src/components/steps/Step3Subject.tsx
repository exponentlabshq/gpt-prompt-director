"use client";

import { CreativeBrief } from "@/lib/types";
import TagInput from "@/components/TagInput";

interface Props {
  brief: CreativeBrief;
  onChange: (brief: CreativeBrief) => void;
}

export default function Step3Subject({ brief, onChange }: Props) {
  const ss = brief.subject_spec;
  const update = (patch: Partial<typeof ss>) =>
    onChange({ ...brief, subject_spec: { ...ss, ...patch } });

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Subject &amp; scene
        </h2>
        <p className="text-zinc-400 text-sm">
          Describe what appears in the image. Be specific — concrete nouns beat vague
          adjectives.
        </p>
      </div>

      {/* Primary subject */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Main subject
        </label>
        <textarea
          value={ss.primary_subject}
          onChange={(e) => update({ primary_subject: e.target.value })}
          placeholder="e.g., One chilled can of blackberry sparkling water on a natural stone surface with subtle condensation"
          rows={3}
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none resize-none"
        />
        <p className="text-xs text-zinc-500 mt-1">
          Be as concrete as possible. Instead of &quot;cool product shot&quot;, describe
          the actual object, surface, and details.
        </p>
      </div>

      {/* Environment */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Environment / setting
        </label>
        <input
          type="text"
          value={ss.environment}
          onChange={(e) => update({ environment: e.target.value })}
          placeholder="e.g., Modern kitchen, outdoor café, studio with seamless backdrop…"
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Must show */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Must-have elements
        </label>
        <TagInput
          tags={ss.must_show}
          onChange={(v) => update({ must_show: v })}
          placeholder="e.g., Product label visible, brand colors present…"
        />
      </div>

      {/* Must NOT show */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Must NOT appear
        </label>
        <TagInput
          tags={ss.must_not_show}
          onChange={(v) => update({ must_not_show: v })}
          placeholder="e.g., No hands, no competing products, no text…"
        />
      </div>

      {/* Props */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Props &amp; supporting elements
        </label>
        <TagInput
          tags={ss.props}
          onChange={(v) => update({ props: v })}
          placeholder="e.g., Fresh herbs, linen napkin, wooden cutting board…"
        />
      </div>
    </div>
  );
}
