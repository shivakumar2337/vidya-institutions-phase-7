"use client";

import { useEffect, useState } from "react";

interface CourseFormProps {
  course?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function CourseForm({
  course,
  onSubmit,
  onCancel,
}: CourseFormProps) {

  const [form, setForm] = useState({
    id: "",
    title: "",
    slug: "",
    description: "",
    fee: 0,
    isPublished: false,
  });

  useEffect(() => {
    if (course) {
      setForm({
        id: course.id,
        title: course.title,
        slug: course.slug,
        description: course.description,
        fee: course.fee,
        isPublished: course.isPublished,
      });
    }
  }, [course]);

  function change(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : name === "fee"
          ? Number(value)
          : value,
    });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={submit} className="space-y-4">

      <div>
        <label>Course Title</label>
        <input
          name="title"
          value={form.title}
          onChange={change}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label>Slug</label>
        <input
          name="slug"
          value={form.slug}
          onChange={change}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={change}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label>Fee</label>
        <input
          type="number"
          name="fee"
          value={form.fee}
          onChange={change}
          className="w-full rounded border p-2"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isPublished"
          checked={form.isPublished}
          onChange={change}
        />
        <label>Published</label>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Save Course
        </button>
      </div>

    </form>
  );
}