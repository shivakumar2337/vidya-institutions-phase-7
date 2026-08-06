import prisma from "@/lib/prisma";
import { attendanceRepository } from "../repositories/attendance.repository";

export async function getAttendance(studentId: string) {
   return attendanceRepository.findByStudent(studentId);({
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
  });
}