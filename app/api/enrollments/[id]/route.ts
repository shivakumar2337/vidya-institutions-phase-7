import { NextResponse } from "next/server";
import { EnrollmentService } from "@/services/enrollmentService";

const service = new EnrollmentService();

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const enrollment =
    await service.getEnrollment(params.id);

  return NextResponse.json(enrollment);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {

    const body = await request.json();

    const enrollment =
      await service.updateEnrollment(
        params.id,
        {
          studentId: body.studentId,
          batchId: body.batchId,
          status: body.status,
        }
      );

    return NextResponse.json(enrollment);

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

    await service.deleteEnrollment(
      params.id
    );

    return NextResponse.json({
      success: true,
    });

  } catch {

    return NextResponse.json(
      {
        error: "Unable to delete enrollment",
      },
      { status: 400 }
    );

  }
}