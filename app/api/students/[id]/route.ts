import { NextResponse } from "next/server";
import { StudentService } from "@/services/studentService";

const service = new StudentService();

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const student = await service.getStudent(params.id);

  return NextResponse.json(student);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const student = await service.updateStudent(
      params.id,
      body
    );

    return NextResponse.json(student);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await service.deleteStudent(params.id);

    return NextResponse.json({
      success: true,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to delete" },
      { status: 400 }
    );
  }
}