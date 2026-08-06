"use client";

import { useEffect, useState } from "react";
import { Modal, Button } from "@/components/ui";
import {
  Toast,
  ConfirmDialog,
} from "@/components/feedback";


import {
  Pagination,
  SearchToolbar,
  SmartCrudPage,
} from "@/components/crud";

import CourseTable from "./CourseTable";
import CourseForm from "./CourseForm";
import type { CourseRow } from "./columns";

export default function CoursesPage() {

  const [courses, setCourses] = useState<CourseRow[]>([]);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [selectedCourse, setSelectedCourse] =
    useState<CourseRow | null>(null);

  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [toast, setToast] = useState("");

  const [toastType, setToastType] =
    useState<"success" | "error">("success");

  async function loadCourses() {

    const response = await fetch("/api/courses");

    const data = await response.json();

    setCourses(data);

  }

  useEffect(() => {

    loadCourses();

  }, []);

  async function saveCourse(course: any) {

    try {

      const editing = !!course.id;

      const response = await fetch(

        editing

          ? `/api/courses/${course.id}`

          : "/api/courses",

        {

          method: editing ? "PUT" : "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(course),

        }

      );

      if (!response.ok) {

        const error = await response.json();

        setToast(error.error);

        setToastType("error");

        return;

      }

      setOpen(false);

      setSelectedCourse(null);

      await loadCourses();

      setToast(

        editing

          ? "Course updated successfully."

          : "Course created successfully."

      );

      setToastType("success");

      setTimeout(() => {

        setToast("");

      }, 3000);

    } catch {

      setToast("Network Error");

      setToastType("error");

    }

  }

  function handleEdit(course: CourseRow) {

    setSelectedCourse(course);

    setOpen(true);

  }

 async function handleDelete(course: CourseRow) {

  const confirmed = window.confirm(
    "Are you sure you want to delete this course?"
  );

  if (!confirmed) return;

  await fetch(`/api/courses/${course.id}`, {
    method: "DELETE",
  });

  await loadCourses();

  setToast("Course deleted successfully.");
  setToastType("success");

  setTimeout(() => {
    setToast("");
  }, 3000);
}

  async function deleteCourse() {

    if (!selectedCourse) return;

    await fetch(`/api/courses/${selectedCourse.id}`, {

      method: "DELETE",

    });

    await loadCourses();

    setDeleteOpen(false);

    setSelectedCourse(null);

    setToast("Course deleted successfully.");

    setToastType("success");

  }

  return (

    <>

      <SmartCrudPage

        title="Courses"

        toolbar={

          <div className="flex items-center justify-between">

            <SearchToolbar

              search={search}

              onSearchChange={setSearch}

              onRefresh={loadCourses}

            />

            <Button

              variant="primary"

              onClick={() => {

                setSelectedCourse(null);

                setOpen(true);

              }}

            >

              + Add Course

            </Button>

          </div>

        }

        table={

          <CourseTable

            data={courses}

            onEdit={handleEdit}

            onDelete={handleDelete}

          />

        }

        pagination={

          <Pagination

            page={1}

            totalPages={1}

            onChange={() => {}}

          />

        }

      />

      <Modal

        open={open}

        title={

          selectedCourse

            ? "Edit Course"

            : "Add Course"

        }

        onClose={() => {

          setOpen(false);

          setSelectedCourse(null);

        }}

      >

        <CourseForm

          course={selectedCourse}

          onSubmit={saveCourse}

          onCancel={() => {

            setOpen(false);

            setSelectedCourse(null);

          }}

        />

      </Modal>

<ConfirmDialog
  open={deleteOpen}
  title="Delete Course"
  message="Are you sure you want to delete this course?"
  onCancel={() => {
    setDeleteOpen(false);
    setSelectedCourse(null);
  }}
  onConfirm={deleteCourse}
/>

      {toast && (

        <Toast

          message={toast}

          type={toastType}

        />

      )}

    </>

  );

}