import StatCard from "./StatCard";

interface Props {
  student: any;
}

export default function StudentStats({ student }: Props) {
  return (
    <div className="grid grid-cols-4 gap-4 mt-6">

      <StatCard
        title="Attendance"
        value="92%"
      />

      <StatCard
        title="Progress"
        value="65%"
      />

      <StatCard
        title="Assignments"
        value="8/10"
      />

      <StatCard
        title="Fees"
        value="₹25,000"
      />

    </div>
  );
}