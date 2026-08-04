import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.course.findMany({ orderBy: { title: "asc" } }));
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const course = await prisma.course.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description || "",
        fee: Number(data.fee || 0),
        isPublished: data.isPublished === true || data.isPublished === "true"
      }
    });
    return NextResponse.json(course, { status: 201 });
  } catch (err: any) {

  if (
    err.code === "P2002"
  ) {

    return NextResponse.json(
      {
        error: "Course slug already exists.",
      },
      {
        status: 400,
      }
    );

  }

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
