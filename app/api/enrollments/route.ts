import { NextResponse } from "next/server";
import { EnrollmentService } from "@/services/enrollmentService";

const service = new EnrollmentService();

export async function GET() {
  return NextResponse.json(
    await service.getEnrollments()
  );
}

export async function POST(request: Request) {
  try {

    const body = await request.json();

    const enrollment =
      await service.createEnrollment({
        studentId: body.studentId,
        batchId: body.batchId,
        status: body.status || "ACTIVE",
      });

    return NextResponse.json(
      enrollment,
      { status: 201 }
    );

  } catch (err: any) {

    return NextResponse.json(
      {
        error:
          err.message ||
          "Could not create enrollment.",
      },
      { status: 400 }
    );

  }
}