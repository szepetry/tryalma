import React from "react";

type TextInputProps = {
  label: string;
  className?: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  multiline?: boolean;
  icon?: React.ReactNode;
  value?: string;
  defaultValue?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
};

export function TextInput({
  label,
  name,
  className,
  type = "text",
  placeholder,
  required = false,
  error,
  multiline = false,
  icon,
  value,
  defaultValue,
  onChange,
}: TextInputProps) {
  return (
    <div className={className}>
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            {icon}
          </div>
        )}
        {multiline ? (
          <textarea
            id={name}
            name={name}
            className={`block text-sm w-full min-h-[120px] border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 px-4 peer${
              icon ? " pl-8" : ""
            }`}
            placeholder={placeholder || label}
            defaultValue={defaultValue}
            required={required}
            value={value}
            onChange={onChange}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            className={`block text-sm w-full h-11 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 px-4 peer${
              icon ? " pl-8" : ""
            }`}
            placeholder={placeholder || label}
            required={required}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
          />
        )}
      </div>
      {error && <div className="error">{error}</div>}
    </div>
  );
}
