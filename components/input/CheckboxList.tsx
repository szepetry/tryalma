import React from "react";

type CheckboxListProps = {
  name: string;
  options: { value: string; label: string }[];
  error?: string;
};

export function CheckboxList({ name, options, error }: CheckboxListProps) {
  return (
    <div>
      <div className="flex flex-col gap-2 mt-2">
        {options.map((o) => (
          <label key={o.value} className="flex items-center gap-2">
            <input
              type="checkbox"
              name={name}
              value={o.value}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span className="font-semibold text-gray-700 text-sm">{o.label}</span>
          </label>
        ))}
      </div>
      {error && <div className="error">{error}</div>}
    </div>
  );
}
