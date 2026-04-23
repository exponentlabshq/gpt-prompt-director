"use client";

interface ChipSelectorProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  allowCustom?: boolean;
  max?: number;
}

export default function ChipSelector({
  options,
  selected,
  onChange,
  allowCustom = false,
  max,
}: ChipSelectorProps) {
  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else if (!max || selected.length < max) {
      onChange([...selected, option]);
    }
  };

  const addCustom = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const value = e.currentTarget.value.trim();
      if (value && !selected.includes(value)) {
        if (!max || selected.length < max) {
          onChange([...selected, value]);
        }
        e.currentTarget.value = "";
      }
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => toggle(option)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            selected.includes(option)
              ? "bg-indigo-600 text-white shadow-sm"
              : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
          }`}
        >
          {option}
        </button>
      ))}
      {allowCustom && (
        <input
          type="text"
          placeholder="+ custom…"
          onKeyDown={addCustom}
          className="px-3 py-1.5 rounded-full text-sm bg-zinc-800 text-zinc-300 border border-zinc-700 focus:border-indigo-500 focus:outline-none min-w-[100px]"
        />
      )}
    </div>
  );
}
