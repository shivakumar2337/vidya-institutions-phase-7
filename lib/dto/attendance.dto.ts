export interface AttendanceDTO {
  attendanceDate: string;
  status: string;
  checkIn?: string;
  checkOut?: string;
  remarks?: string;
}