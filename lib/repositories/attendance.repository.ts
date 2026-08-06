import prisma from "@/lib/prisma";

export const attendanceRepository = {
  findByStudent(studentId: string) {
    return prisma.attendance.findMany({
      where: {
        studentId,
      },
      orderBy: {
        attendanceDate: "desc",
      },
    });
  },

  create(data: any) {
    return prisma.attendance.create({
      data,
    });
  },

  update(id: string, data: any) {
    return prisma.attendance.update({
      where: {
        id,
      },
      data,
    });
  },

  delete(id: string) {
    return prisma.attendance.delete({
      where: {
        id,
      },
    });
  },
};