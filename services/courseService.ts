import { CourseRepository } from "@/repositories/courseRepository";
import { CourseInput } from "@/types/course";
import { validateCourse } from "@/validators/course";

export class CourseService {

  private repository = new CourseRepository();

  async getCourses() {
    return this.repository.getAll();
  }

  async getCourse(id: string) {
    return this.repository.getById(id);
  }

  async createCourse(course: CourseInput) {
    validateCourse(course);
    return this.repository.create(course);
  }

  async updateCourse(
    id: string,
    course: CourseInput
  ) {
    validateCourse(course);
    return this.repository.update(id, course);
  }

  async deleteCourse(id: string) {
    return this.repository.delete(id);
  }

}