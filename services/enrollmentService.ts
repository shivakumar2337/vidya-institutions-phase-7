import { EnrollmentRepository } from "@/repositories/enrollmentRepository";

export class EnrollmentService {

  private repository =
    new EnrollmentRepository();

  async getEnrollments() {
    return this.repository.getAll();
  }

  async getEnrollment(id: string) {
    return this.repository.getById(id);
  }

  async createEnrollment(data: any) {
    return this.repository.create(data);
  }

  async updateEnrollment(
    id: string,
    data: any
  ) {
    return this.repository.update(id, data);
  }

  async deleteEnrollment(id: string) {
    return this.repository.delete(id);
  }

}