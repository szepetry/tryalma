import React, { useState } from "react";
import Chevron from "../icons/Chevron";

type SelectInputProps = {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  required?: boolean;
  error?: string;
  onChange?: (value: string) => void;
};

export function SelectInput({
  label,
  name,
  options,
  required,
  error,
  onChange,
}: SelectInputProps) {
  const [selected, setSelected] = useState(false);

  return (
    <div>
      <div className="relative">
        <select
          id={name}
          name={name}
          required={required}
          defaultValue=""
          onChange={(e) => {
            setSelected(e.target.value !== "");
            onChange?.(e.target.value);
          }}
          className={`input appearance-none pr-10 ${
            selected ? "text-gray-900" : "text-gray-400"
          }`}
        >
          <option value="">{label}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <Chevron direction="down" className="h-3 w-3 text-gray-400" />
        </span>
      </div>
      {error && <div className="mt-1 text-sm text-red-600">{error}</div>}
    </div>
  );
}
