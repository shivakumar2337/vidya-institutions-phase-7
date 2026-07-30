import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const attendance = await prisma.attendance.findMany({
    include: {
      enrollment: {
        include: {
          student: {
            include: {
              user: true,
            },
          },
          batch: true,
        },
      },
    },
    orderBy: {
      date: "desc",
    },
  });

  return NextResponse.json(attendance);
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const day = new Date(data.date);

    const attendance = await prisma.attendance.upsert({
      where: {
        enrollmentId_date: {
          enrollmentId: data.enrollmentId,
          date: day,
        },
      },
      update: {
        status: data.status,
        notes: data.notes || null,
      },
      create: {
        enrollmentId: data.enrollmentId,
        date: day,
        status: data.status,
        notes: data.notes || null,
      },
    });

    return NextResponse.json(attendance);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Could not save attendance.",
      },
      {
        status: 400,
      }
    );
  }
}