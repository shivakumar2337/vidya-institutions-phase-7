import { StudentRepository } from "@/repositories/studentRepository";
import { StudentInput } from "@/types/student";
import { validateStudent } from "@/validators/student";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export class StudentService {
  private repository = new StudentRepository();

  async getStudents() {
    return this.repository.getAll();
  }

  async getStudent(id: string) {
    return this.repository.getById(id);
  }

  async createStudent(student: StudentInput) {
  validateStudent(student);

  const existingUser =
    await this.repository.findUserByEmail(student.email);

  if (existingUser) {
    throw new Error("Email already exists.");
  }

  const passwordHash =
    await bcrypt.hash(student.password, 12);

  return prisma.$transaction(async (tx) => {

    const user =
      await this.repository.createUser(tx, {
        name: student.name,
        email: student.email,
        passwordHash,
      });

    const profile =
      await this.repository.createStudentProfile(tx, {
        userId: user.id,
        phone: student.phone,
      });

    await this.repository.createAuditLog(
      tx,
      "CREATE",
      "Student",
      profile.id
    );

    return profile;

  });
}

  async updateStudent(
  id: string,
  student: StudentInput
) {
  validateStudent(student);

  let passwordHash: string | undefined;

  if (student.password) {
    passwordHash = await bcrypt.hash(
      student.password,
      12
    );
  }

  return this.repository.update(id, {
    name: student.name,
    email: student.email,
    phone: student.phone,
    passwordHash,
  });
}

  async deleteStudent(id: string) {
    return this.repository.delete(id);
  }
}