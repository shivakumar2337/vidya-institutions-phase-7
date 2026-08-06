"use client";
import { ConfirmDialog } from "@/components/dialogs";
import type { StudentRow } from "./columns";
import { useEffect, useState } from "react";
import { Modal, Button } from "@/components/ui";
import StudentForm from "@/components/forms/StudentForm";
import { Toast } from "@/components/feedback";
import {
  Pagination,
  SearchToolbar,
  SmartCrudPage,
} from "@/components/crud";

import StudentTable from "./StudentTable";

interface Student {

    id:string;

    user:{
        name:string;
        email:string;
    };

    contact?:{
        phone?:string;
    };

}

export default function StudentsPage() {
function handleEdit(student: StudentRow) {
  setSelectedStudent(student);
  setOpen(true);
}

function handleDelete(student: StudentRow) {
  console.log("Delete Student:", student);

  setSelectedStudent(student);
  setDeleteOpen(true);
}


const [students, setStudents] = useState<StudentRow[]>([]);
const [search, setSearch] = useState("");
const [open, setOpen] = useState(false);

const [toast, setToast] = useState("");

const [toastType, setToastType] =
  useState<"success" | "error">("success");
  const [selectedStudent, setSelectedStudent] =
  useState<StudentRow | null>(null);

const [deleteOpen, setDeleteOpen] =
  useState(false);

  // Load Students
 async function loadStudents() {
  const response = await fetch("/api/students");
  const data = await response.json();

  const rows: StudentRow[] = data.map((student: Student) => ({
    id: student.id,
    name: student.user.name,
    email: student.user.email,
    phone: student.contact?.phone ?? "-",
  }));

  setStudents(rows);
}

  // Save Student (API integration comes next)
async function saveStudent(student: any) {
  try {

    const editing = !!student.id;

    const response = await fetch(

      editing
        ? `/api/students/${student.id}`
        : "/api/students",

      {
        method: editing ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(student),
      }
    );

    if (!response.ok) {

      const error = await response.json();

      setToast(error.error ?? "Unable to save student.");
      setToastType("error");

      setTimeout(() => setToast(""), 3000);

      return;
    }

    setOpen(false);

    setSelectedStudent(null);

    await loadStudents();

    setToast(
      editing
        ? "Student updated successfully."
        : "Student created successfully."
    );

    setToastType("success");

    setTimeout(() => setToast(""), 3000);

  } catch (error) {

    console.error(error);

    setToast("Network error.");
    setToastType("error");

    setTimeout(() => setToast(""), 3000);

  }
}

async function deleteStudent() {
  if (!selectedStudent) return;

  try {
    const response = await fetch(
      `/api/students/${selectedStudent.id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      const error = await response.json();

      setToast(error.error ?? "Unable to delete student.");
      setToastType("error");

      setTimeout(() => setToast(""), 3000);

      return;
    }

    setDeleteOpen(false);
    setSelectedStudent(null);

    await loadStudents();

    setToast("Student deleted successfully.");
    setToastType("success");

    setTimeout(() => setToast(""), 3000);

  } catch (error) {
    console.error(error);

    setToast("Network error.");
    setToastType("error");

    setTimeout(() => setToast(""), 3000);
  }
}

useEffect(() => {
  loadStudents();
}, []);
  return (
    <>
      <SmartCrudPage
        title="Students"
        toolbar={
  <div className="flex items-center justify-between">

    <SearchToolbar
      search={search}
      onSearchChange={setSearch}
      onRefresh={loadStudents}
    />

    <Button
  variant="primary"
  onClick={() => {

    setSelectedStudent(null);

    setOpen(true);

  }}
>
  + Add Student
</Button>

  </div>
}
        table={
          <StudentTable
            data={students}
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
    selectedStudent
      ? "Edit Student"
      : "Add Student"
  }
  onClose={() => {

    setSelectedStudent(null);

    setOpen(false);

  }}
>

  <StudentForm
    student={selectedStudent}
    onSubmit={saveStudent}
    onCancel={() => {

      setSelectedStudent(null);

      setOpen(false);

    }}
  />

</Modal>

<ConfirmDialog
  open={deleteOpen}
  title="Delete Student"
  message={`Are you sure you want to delete "${selectedStudent?.name}"?`}
  onConfirm={deleteStudent}
  onCancel={() => {
    setDeleteOpen(false);
    setSelectedStudent(null);
  }}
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
