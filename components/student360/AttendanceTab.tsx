"use client";

import { useEffect, useState } from "react";

import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Select from "../ui/Select";
import SectionTitle from "../ui/SectionTitle";

interface Props {
  student: any;
}

interface AttendanceRecord {
  id: string;
  attendanceDate: string;
  status: string;
  checkIn?: string;
  checkOut?: string;
  remarks?: string;
}

export default function AttendanceTab({ student }: Props) {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    attendanceDate: "",
    status: "PRESENT",
    checkIn: "",
    checkOut: "",
    remarks: "",
  });

  useEffect(() => {
    loadAttendance();
  }, []);

  async function loadAttendance() {
    const res = await fetch(`/api/students/${student.id}/attendance`);

    if (!res.ok) return;

    const data = await res.json();

    setRecords(data);
  }

  async function saveAttendance() {
    setLoading(true);

    const res = await fetch(
      `/api/students/${student.id}/attendance`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    setLoading(false);

    if (res.ok) {
      await loadAttendance();

      setForm({
        attendanceDate: "",
        status: "PRESENT",
        checkIn: "",
        checkOut: "",
        remarks: "",
      });
    } else {
      alert("Unable to save attendance.");
    }
  }

  return (
    <Card className="border-[#D9C6A5]">

      <SectionTitle
        title="Attendance"
        subtitle="Track student attendance"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        <Input
          type="date"
          label="Attendance Date"
          value={form.attendanceDate}
          onChange={(e) =>
            setForm({
              ...form,
              attendanceDate: e.target.value,
            })
          }
        />

        <Select
          label="Status"
          value={form.status}
          onChange={(e) =>
            setForm({
              ...form,
              status: e.target.value,
            })
          }
        >
          <option value="PRESENT">Present</option>
          <option value="ABSENT">Absent</option>
          <option value="LATE">Late</option>
          <option value="LEAVE">Leave</option>
          <option value="HOLIDAY">Holiday</option>
        </Select>

        <Input
          type="time"
          label="Check In"
          value={form.checkIn}
          onChange={(e) =>
            setForm({
              ...form,
              checkIn: e.target.value,
            })
          }
        />

        <Input
          type="time"
          label="Check Out"
          value={form.checkOut}
          onChange={(e) =>
            setForm({
              ...form,
              checkOut: e.target.value,
            })
          }
        />

        <Input
          label="Remarks"
          value={form.remarks}
          onChange={(e) =>
            setForm({
              ...form,
              remarks: e.target.value,
            })
          }
        />

      </div>

      <div className="mt-6 flex justify-end">

        <Button
          onClick={saveAttendance}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Attendance"}
        </Button>

      </div>

      <div className="mt-8 overflow-x-auto">

        <table className="min-w-full border">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-3">Date</th>
              <th>Status</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Remarks</th>
            </tr>

          </thead>

          <tbody>

            {records.map((item) => (

              <tr key={item.id} className="border-t">

                <td className="p-3">
                  {new Date(item.attendanceDate).toLocaleDateString()}
                </td>

                <td>{item.status}</td>

                <td>{item.checkIn || "-"}</td>

                <td>{item.checkOut || "-"}</td>

                <td>{item.remarks || "-"}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </Card>
  );
}