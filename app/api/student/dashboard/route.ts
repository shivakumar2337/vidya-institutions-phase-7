import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";

export async function GET() {

  const token =
    cookies().get("vidya_session")?.value || "";

  const user =
    await verifyToken(token);

  if (!user || user.role !== "STUDENT") {

    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );

  }

  const student =
    await prisma.student.findUnique({

      where: {
        userId: user.id,
      },

      include: {
        user: true,

        enrollments: {
          include: {
            batch: {
              include: {
                course: true,
                materials: true,
                assignments: true,
              },
            },

            attendances: true,

            progress: true,
          },
        },
      },
    });

  return NextResponse.json(student);

}