import ProfilePhoto from "./ProfilePhoto";
import StatCard from "./StatCard";
import StatusBadge from "./StatusBadge";

interface Props {
  student: any;
}

export default function StudentHeader({ student }: Props) {
  return (
    <div className="rounded-2xl bg-white shadow-lg border border-gray-200 p-8">

 <div className="flex flex-col lg:flex-row lg:justify-between gap-8">

    <div className="flex gap-8">

  <div>PHOTO</div>

  <div>

    <h1 className="text-3xl font-bold">
      {student.user.name}
    </h1>

    <p className="text-gray-500 mt-1">
      {student.admissionNo}
    </p>

    <div className="mt-3">
      <StatusBadge
        status={student.status}
      />
    </div>

  </div>

</div>

 <div className="flex gap-3">

      <button className="rounded-lg border px-4 py-2">
        Edit
      </button>

      <button className="rounded-lg bg-blue-600 text-white px-4 py-2">
        Upload Photo
      </button>

    </div>


        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          <StatCard
            title="Attendance"
            value="96%"
          />

          <StatCard
            title="Progress"
            value="83%"
          />

          <StatCard
            title="Pending Fee"
            value="₹12,500"
          />

        </div>

      </div>

      <div className="grid grid-cols-3 gap-8 mt-8">

        <div>
          <p className="text-gray-500">Course</p>
          <p className="font-semibold">
            Java Full Stack
          </p>
        </div>

        <div>
          <p className="text-gray-500">Batch</p>
          <p className="font-semibold">
            Morning Batch
          </p>
        </div>

        <div>
          <p className="text-gray-500">Trainer</p>
          <p className="font-semibold">
            Shiva Kumar
          </p>
        </div>

      </div>

    </div>
  );
}