import { CourseInput } from "@/types/course";

export function validateCourse(
  course: CourseInput
) {
  if (!course.title.trim()) {
    throw new Error("Course title is required.");
  }

  if (!course.slug.trim()) {
    throw new Error("Slug is required.");
  }

  if (!course.description.trim()) {
    throw new Error("Description is required.");
  }

  if (course.fee < 0) {
    throw new Error("Fee cannot be negative.");
  }
}