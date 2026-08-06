import { NextResponse } from "next/server";
import { StudentService } from "@/services/studentService";

const service = new StudentService();

export async function GET() {
  try {
    const students =
      await service.getStudents();

    return NextResponse.json(students);
  } catch (err) {
    return NextResponse.json(
      {
        error: "Unable to fetch students",
      },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const student =
      await service.createStudent(body);

    return NextResponse.json(student);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.message,
      },
      { status: 400 }
    );
  }
}