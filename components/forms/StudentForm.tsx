"use client";

import { useEffect, useState } from "react";
import type { StudentRow } from "@/app/admin/students/columns";

interface StudentFormProps {
  student?: StudentRow | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function StudentForm({
  student,
  onSubmit,
  onCancel,
}: StudentFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  useEffect(() => {
    if (student) {
      setForm({
        name: student.name,
        email: student.email,
        phone: student.phone,
        password: "",
      });
    } else {
      setForm({
        name: "",
        email: "",
        phone: "",
        password: "",
      });
    }
  }, [student]);

  function change(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    onSubmit({
      ...form,
      id: student?.id,
    });
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-5"
    >
      <div>
        <label className="mb-1 block font-medium">
          Name
        </label>

        <input
          name="name"
          value={form.name}
          onChange={change}
          className="w-full rounded border p-2"
          required
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">
          Email
        </label>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={change}
          className="w-full rounded border p-2"
          required
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">
          Phone
        </label>

        <input
          name="phone"
          value={form.phone}
          onChange={change}
          className="w-full rounded border p-2"
          required
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">
          Password
        </label>

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={change}
          placeholder={
            student
              ? "Leave blank to keep current password"
              : "Enter password"
          }
          className="w-full rounded border p-2"
          required={!student}
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded border px-4 py-2"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {student ? "Update Student" : "Save Student"}
        </button>
      </div>
    </form>
  );
}