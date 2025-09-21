"use client";
import { useState } from "react";
import { ProspectStatus } from "@/types"; // Adjust the import path
import { SelectInput, TextInput } from "@/components/input";
import Search from "@/components/icons/Search";

export function Filters({
  onSearch,
  onStatusFilter,
}: {
  onSearch: (q: string) => void;
  onStatusFilter: (s: string) => void;
}) {
  // No state management for the inputs
  // TODO: Allow combination of filters
  const [q, setQ] = useState("");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <TextInput
        className="flex-1 max-w-70"
        label="Search"
        name="search"
        placeholder="Search"
        icon={<Search />}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          onSearch(e.target.value);
        }}
      />
      <SelectInput
        label="Status"
        name="status"
        onChange={(e) => onStatusFilter(e)}
        options={Object.values(ProspectStatus).map((status) => ({
          label: status
            .replace("_", " ")
            .replace("REACHED OUT", "Reached Out")
            .replace("PENDING", "Pending"),
          value: status,
        }))}
      />
    </div>
  );
}
