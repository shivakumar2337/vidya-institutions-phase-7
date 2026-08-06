import prisma from "@/lib/prisma";

export async function findAttendance(studentId: string) {
  return prisma.attendance.findMany({
    where: {
      studentId,
    },
    orderBy: {
      attendanceDate: "desc",
    },
  });
}

export async function createAttendance(data: any) {
  return prisma.attendance.create({
    data,
    include: {
      student: true,
    },
  });
}

export async function updateAttendance(id: string, data: any) {
  return prisma.attendance.update({
    where: {
      id,
    },
    data,
  });
}

export async function deleteAttendance(id: string) {
  return prisma.attendance.delete({
    where: {
      id,
    },
  });
}