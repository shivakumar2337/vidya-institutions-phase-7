"use client";

import { DataTable } from "@/components/crud";
import { studentColumns, StudentRow } from "./columns";

interface Props {
  data: StudentRow[];
  onEdit: (student: StudentRow) => void;
  onDelete: (student: StudentRow) => void;
}

export default function StudentTable({
  data,
  onEdit,
  onDelete,
}: Props) {
  const columns = studentColumns.map((column) => {
    if (column.key !== "id") return column;

    return {
      ...column,
      render: (student: StudentRow) => (
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(student)}
            className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(student)}
            className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      ),
    };
  });

  return (
    <DataTable
      columns={columns}
      data={data}
    />
  );
}