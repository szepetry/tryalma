import React, { useRef, useState } from "react";

type FileInputProps = {
  label: string;
  name: string;
  accept?: string;
  required?: boolean;
  error?: string;
};

export default function FileInput({
  label,
  name,
  accept,
  required = false,
  error,
}: FileInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : "");
  };

  return (
    <div>
      <div className="w-full">
        <label className="flex items-center justify-between w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm text-gray-700 bg-white cursor-pointer hover:bg-gray-50 focus-within:ring-2 focus-within:ring-indigo-500">
          <span>{label}</span>
          <span className="truncate ml-2 text-gray-500">
            {fileName || "No file chosen"}
          </span>
          <input
            ref={inputRef}
            type="file"
            name={name}
            accept={accept}
            required={required}
            className="sr-only"
            onChange={handleChange}
          />
        </label>
      </div>
      {error && <div className="mt-1 text-sm text-red-600">{error}</div>}
    </div>
  );
}
