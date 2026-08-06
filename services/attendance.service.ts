import * as repo from "../repositories/attendance.repository";

export async function getAttendance(studentId: string) {
  return repo.findAttendance(studentId);
}

export async function addAttendance(data: any) {
  return repo.createAttendance(data);
}

export async function editAttendance(id: string, data: any) {
  return repo.updateAttendance(id, data);
}

export async function removeAttendance(id: string) {
  return repo.deleteAttendance(id);
}