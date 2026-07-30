import SmartCrudPage from "@/components/SmartCrudPage";

export default function Page() {
  return (
    <SmartCrudPage
      title="Batches"
      endpoint="/api/batches"
      fields={[
        {
          name: "name",
          label: "Batch Name",
          required: true,
        },
        {
          name: "courseId",
          label: "Course",
          source: "courses",
          required: true,
        },
        {
          name: "trainerId",
          label: "Trainer",
          source: "trainers",
        },
        {
          name: "startDate",
          label: "Start Date",
          type: "date",
          required: true,
        },
        {
          name: "endDate",
          label: "End Date",
          type: "date",
        },
      ]}
      columns={[
        { key: "name", label: "Batch" },
        { key: "course.title", label: "Course" },
        { key: "trainer.user.name", label: "Trainer" },
        { key: "startDate", label: "Start Date" },
      ]}
    />
  );
}