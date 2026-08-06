export interface AttendanceDTO {
  id: string;
  studentId: string;
  enrollmentId: string;

  attendanceDate: string;

  status:
    | "PRESENT"
    | "ABSENT"
    | "LATE"
    | "LEAVE"
    | "HOLIDAY"
    | "HALF_DAY";

  checkIn?: string | null;
  checkOut?: string | null;

  remarks?: string | null;

  createdAt: string;
  updatedAt: string;
}