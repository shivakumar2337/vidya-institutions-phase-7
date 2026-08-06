import { StudentInput } from "@/types/student";

export function validateStudent(student: StudentInput) {
  if (!student.name.trim()) {
    throw new Error("Student name is required.");
  }

  if (!student.email.trim()) {
    throw new Error("Email is required.");
  }

  if (!student.password.trim()) {
    throw new Error("Password is required.");
  }

  if (student.password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }
}