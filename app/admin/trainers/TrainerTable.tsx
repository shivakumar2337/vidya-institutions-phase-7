"use client";

import { DataTable } from "@/components/crud";
import { trainerColumns, TrainerRow } from "./columns";

interface Props {
  data: TrainerRow[];
  onEdit: (trainer: TrainerRow) => void;
  onDelete: (trainer: TrainerRow) => void;
}

export default function TrainerTable({
  data,
  onEdit,
  onDelete,
}: Props) {

  const columns = trainerColumns.map((column) => {

    if (column.key !== "id") return column;

    return {

      ...column,

      render: (trainer: TrainerRow) => (

        <div className="flex gap-2">

          <button
            onClick={() => onEdit(trainer)}
            className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(trainer)}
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