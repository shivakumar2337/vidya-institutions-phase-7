import { Column } from "@/components/crud/DataTable";
import Link from "next/link";

export interface StudentRow {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export const studentColumns: Column<StudentRow>[] = [
  {
    key: "name",
    header: "Student Name",
  },
  {
    key: "email",
    header: "Email",
  },
  {
    key: "phone",
    header: "Phone",
  },
  {
  key: "id",
  header: "Actions",

  render: (student) => (
    <div className="flex gap-2">

      <button
        className="rounded bg-blue-600 px-3 py-1 text-white"
      >
        Edit
      </button>

      <button
        className="rounded bg-red-600 px-3 py-1 text-white"
      >
        Delete
      </button>

    </div>
  ),
},
];