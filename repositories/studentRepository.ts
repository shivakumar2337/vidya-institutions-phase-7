import { prisma } from "@/lib/prisma";
import { Prisma, Role } from "@prisma/client";

export class StudentRepository {

  // =========================
  // Existing Queries
  // =========================

  async getAll() {
 return prisma.student.findMany({
  include: {
    user: true,
    enrollments: true,
    contact: true,
    personal: true,
  },
    orderBy: {
      id: "desc",
    },
  });
}

  async getById(id: string) {
    return prisma.student.findUnique({
      where: { id },
     include: {
    user: true,
    enrollments: true,
    personal: true,
    contact: true,
    family: true,
    medical: true,
    education: true,
}
    });
  }

  // =========================
  // Enterprise Queries
  // =========================

  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email,
      },
    });
  }

  async createUser(
    tx: Prisma.TransactionClient,
    data: {
      name: string;
      email: string;
      passwordHash: string;
    }
  ) {
    return tx.user.create({
      data: {
        ...data,
        role: Role.STUDENT,
      },
    });
  }

  async createStudentProfile(
    tx: Prisma.TransactionClient,
    data: {
      userId: string;
      phone?: string;
    }
  ) {
    return tx.student.create({
      data,
    });
  }

  async createAuditLog(
    tx: Prisma.TransactionClient,
    action: string,
    entity: string,
    entityId: string
  ) {
    return tx.auditLog.create({
      data: {
        action,
        entity,
        entityId,
      },
    });
  }

  // =========================
  // Existing CRUD
  // =========================

  async update(
  id: string,
  data: {
    name: string;
    email: string;
    phone?: string;
    passwordHash?: string;
  }
) {
  return prisma.$transaction(async (tx) => {

    const student = await tx.student.findUnique({
      where: { id },
    });

    if (!student) {
      throw new Error("Student not found.");
    }

    await tx.user.update({
      where: {
        id: student.userId,
      },
      data: {
        name: data.name,
        email: data.email,

        ...(data.passwordHash
          ? {
              passwordHash: data.passwordHash,
            }
          : {}),
      },
    });

   return tx.student.update({
  where: {
    id,
  },
  data: {},
  include: {
    user: true,
  },
});
  });
}

  async delete(id: string) {
    return prisma.student.delete({
      where: { id },
    });
  }
}