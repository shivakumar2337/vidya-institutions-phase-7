import { NextResponse } from "next/server";
import { CourseService } from "@/services/courseService";

const service = new CourseService();

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const course = await service.getCourse(params.id);

  return NextResponse.json(course);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const course = await service.updateCourse(
      params.id,
      body
    );

    return NextResponse.json(course);

  } catch (err: any) {

    return NextResponse.json(
      {
        error: err.message,
      },
      {
        status: 400,
      }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {

    await service.deleteCourse(params.id);

    return NextResponse.json({
      success: true,
    });

  } catch (err: any) {

    if (err.code === "P2003") {

      return NextResponse.json(
        {
          error:
            "Cannot delete this course because batches are assigned to it.",
        },
        {
          status: 400,
        }
      );

    }

    return NextResponse.json(
      {
        error: "Unable to delete course.",
      },
      {
        status: 400,
      }
    );

  }
}