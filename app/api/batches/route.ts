import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json(await prisma.batch.findMany({ include: { course: true, trainer: { include: { user: true } } } }));
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const batch = await prisma.batch.create({
      data: {
        name: data.name, courseId: data.courseId, trainerId: data.trainerId || null,
        startDate: new Date(data.startDate), endDate: data.endDate ? new Date(data.endDate) : null
      }
    });
    return NextResponse.json(batch, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not create batch." }, { status: 400 });
  }
}
