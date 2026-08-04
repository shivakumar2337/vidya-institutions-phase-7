"use client";

import { Button, Input } from "../ui";

interface SearchToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onAdd?: () => void;
  onRefresh?: () => void;
  onExport?: () => void;
}

export default function SearchToolbar({
  search,
  onSearchChange,
  onAdd,
  onRefresh,
  onExport,
}: SearchToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-white p-4 md:flex-row md:items-end md:justify-between">
      <div className="w-full md:w-96">
        <Input
          label="Search"
          value={search}
          placeholder="Search..."
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        <Button variant="secondary" onClick={onRefresh}>
          Refresh
        </Button>

        <Button variant="success" onClick={onExport}>
          Export
        </Button>

        <Button onClick={onAdd}>
          Add New
        </Button>
      </div>
    </div>
  );
}