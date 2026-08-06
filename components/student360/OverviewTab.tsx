import InfoCard from "@/components/student360/InfoCard";

interface Props {
  student: any;
}

export default function OverviewTab({
  student,
}: Props) {
  const enrollment = student.enrollments?.[0];

  return (
    <div className="grid gap-6 lg:grid-cols-2">

      <InfoCard title="Personal Information">

        <div className="space-y-2">

          <p>

            <strong>Name:</strong>{" "}

            {student.user.name}

          </p>

          <p>

            <strong>Phone:</strong>{" "}

            {student.contact?.phone || "-"}

          </p>

          <p>

            <strong>Email:</strong>{" "}

            {student.user.email}

          </p>

          <p>

            <strong>Blood Group:</strong>{" "}

            {student.personal?.bloodGroup || "-"}

          </p>

          <p>

            <strong>DOB:</strong>{" "}

            {student.personal?.dob
              ? new Date(
                  student.personal.dob
                ).toLocaleDateString()
              : "-"}

          </p>

        </div>

      </InfoCard>

      <InfoCard title="Academic">

        <div className="space-y-2">

          <p>

            <strong>Course:</strong>{" "}

            {enrollment?.batch?.course?.title || "-"}

          </p>

          <p>

            <strong>Batch:</strong>{" "}

            {enrollment?.batch?.name || "-"}

          </p>

          <p>

            <strong>Trainer:</strong>{" "}

            {enrollment?.batch?.trainer?.user
              ?.name || "-"}

          </p>

          <p>

            <strong>Status:</strong>{" "}

            {student.status}

          </p>

        </div>

      </InfoCard>

    </div>
  );
}