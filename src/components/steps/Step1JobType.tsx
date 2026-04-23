"use client";

import { CreativeBrief, JobType } from "@/lib/types";
import { ASSET_TYPES, CHANNELS } from "@/lib/defaults";
import { Image, Pencil, Layers, Copy } from "lucide-react";
import ResponsiveSelect from "@/components/ResponsiveSelect";

const JOB_TYPES: { value: JobType; label: string; desc: string; icon: React.ReactNode }[] = [
  {
    value: "generate",
    label: "Generate new image",
    desc: "Create from scratch with a detailed prompt",
    icon: <Image size={20} />,
  },
  {
    value: "edit",
    label: "Edit existing image",
    desc: "Refine an existing asset with preserve/change control",
    icon: <Pencil size={20} />,
  },
  {
    value: "campaign_set",
    label: "Campaign asset set",
    desc: "Create a system of related images for a campaign",
    icon: <Layers size={20} />,
  },
  {
    value: "variations",
    label: "Prompt variants",
    desc: "Generate multiple prompt variations for A/B testing",
    icon: <Copy size={20} />,
  },
];

interface Props {
  brief: CreativeBrief;
  onChange: (brief: CreativeBrief) => void;
}

export default function Step1JobType({ brief, onChange }: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          What are you building?
        </h2>
        <p className="text-zinc-400 text-sm">
          Choose the type of image work and where the asset will be used.
        </p>
      </div>

      {/* Job type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {JOB_TYPES.map((jt) => (
          <button
            key={jt.value}
            type="button"
            onClick={() =>
              onChange({ ...brief, job_type: jt.value })
            }
            className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
              brief.job_type === jt.value
                ? "border-indigo-500 bg-indigo-500/10 text-white"
                : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600"
            }`}
          >
            <span
              className={`mt-0.5 ${
                brief.job_type === jt.value
                  ? "text-indigo-400"
                  : "text-zinc-600"
              }`}
            >
              {jt.icon}
            </span>
            <div>
              <div className="font-medium text-sm">{jt.label}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{jt.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Asset type — dropdown on mobile, chips on desktop */}
      <ResponsiveSelect
        label="Asset type"
        options={ASSET_TYPES}
        value={brief.objective.asset_type}
        onChange={(val) =>
          onChange({
            ...brief,
            objective: { ...brief.objective, asset_type: val },
          })
        }
        placeholder="Choose asset type…"
      />

      {/* Channel — dropdown on mobile, chips on desktop */}
      <ResponsiveSelect
        label="Channel / placement"
        options={CHANNELS}
        value={brief.objective.channel}
        onChange={(val) =>
          onChange({
            ...brief,
            objective: { ...brief.objective, channel: val },
          })
        }
        placeholder="Choose channel…"
      />

      {/* Business goal */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Business goal
        </label>
        <textarea
          value={brief.objective.business_goal}
          onChange={(e) =>
            onChange({
              ...brief,
              objective: { ...brief.objective, business_goal: e.target.value },
            })
          }
          placeholder="e.g., Drive clicks for a new product launch, increase brand awareness…"
          rows={2}
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none resize-none"
        />
      </div>

      {/* Audience */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          Target audience
        </label>
        <input
          type="text"
          value={brief.objective.audience}
          onChange={(e) =>
            onChange({
              ...brief,
              objective: { ...brief.objective, audience: e.target.value },
            })
          }
          placeholder="e.g., Design-conscious millennials, health-focused parents…"
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Desired response */}
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">
          What should the viewer feel or do?
        </label>
        <input
          type="text"
          value={brief.objective.desired_response}
          onChange={(e) =>
            onChange({
              ...brief,
              objective: {
                ...brief.objective,
                desired_response: e.target.value,
              },
            })
          }
          placeholder="e.g., Feel aspirational, click to learn more, trust the brand…"
          className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
