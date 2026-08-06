import { Column } from "@/components/crud/DataTable";

export interface CourseRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  fee: number;
  isPublished: boolean;
}

export const courseColumns: Column<CourseRow>[] = [
  {
    key: "title",
    header: "Course",
  },
  {
    key: "slug",
    header: "Slug",
  },
  {
    key: "fee",
    header: "Fee",
  },
  {
    key: "isPublished",
    header: "Published",

    render: (course) => (
      <span
        className={`rounded px-2 py-1 text-white ${
          course.isPublished
            ? "bg-green-600"
            : "bg-gray-500"
        }`}
      >
        {course.isPublished ? "Yes" : "No"}
      </span>
    ),
  },
  {
    key: "id",
    header: "Actions",
  },
];