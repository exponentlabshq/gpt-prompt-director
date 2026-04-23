"use client";

import { ChevronDown } from "lucide-react";

interface ResponsiveSelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * Shows a native <select> dropdown on mobile and chip buttons on md+ screens.
 */
export default function ResponsiveSelect({
  label,
  options,
  value,
  onChange,
  placeholder = "Select…",
}: ResponsiveSelectProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-300 mb-2">
        {label}
      </label>

      {/* Mobile: native select dropdown */}
      <div className="md:hidden relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          data-testid={`select-${label.toLowerCase().replace(/[\s/]+/g, "-")}`}
          className="w-full appearance-none px-3 py-2.5 pr-10 rounded-lg text-sm bg-zinc-800 text-zinc-100 border border-zinc-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
        />
      </div>

      {/* Desktop: chip buttons */}
      <div
        className="hidden md:flex flex-wrap gap-2"
        data-testid={`chips-${label.toLowerCase().replace(/[\s/]+/g, "-")}`}
      >
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              value === opt
                ? "bg-indigo-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
