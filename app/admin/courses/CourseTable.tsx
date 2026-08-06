"use client";

import { DataTable } from "@/components/crud";
import { courseColumns, CourseRow } from "./columns";


interface Props {
  data: CourseRow[];
  onEdit: (course: CourseRow) => void;
  onDelete: (course: CourseRow) => void;
}

export default function CourseTable({
  data,
  onEdit,
  onDelete,
}: Props) {

  const columns = courseColumns.map((column) => {

    if (column.key !== "id") return column;

    return {

      ...column,

      render: (course: CourseRow) => (

        <div className="flex gap-2">

          <button
            onClick={() => onEdit(course)}
            className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(course)}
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