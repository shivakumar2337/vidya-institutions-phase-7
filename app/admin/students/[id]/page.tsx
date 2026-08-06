
import StudentHeader from "@/components/student360/StudentHeader";
import StudentTabs from "@/components/student360/StudentTabs";

import { getStudent360 } from "@/services/student360Service";

export default async function Page({
  params,
}: {
  params: {
    id: string;
  };
}) {
  const student = await getStudent360(params.id);

  if (!student) {
    return <div>Student not found.</div>;
  }

  return (
    <div className="space-y-6">
      <StudentHeader student={student} />

      <StudentTabs student={student} />
    </div>
  );
}