import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET
 * Fetch all attendance records
 */
export async function GET() {
  try {
    const attendance = await prisma.attendance.findMany({
      include: {
        student: true,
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
        attendanceDate: "desc",
      },
    });

    return NextResponse.json(attendance);
  } catch (error) {
    console.error("Attendance GET Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch attendance records.",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * POST
 * Create or Update Attendance
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.enrollmentId) {
      return NextResponse.json(
        {
          success: false,
          message: "Enrollment ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!body.attendanceDate) {
      return NextResponse.json(
        {
          success: false,
          message: "Attendance Date is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!body.status) {
      return NextResponse.json(
        {
          success: false,
          message: "Attendance Status is required.",
        },
        {
          status: 400,
        }
      );
    }

    const attendanceDate = new Date(body.attendanceDate);

    const attendance = await prisma.attendance.upsert({
      where: {
        enrollmentId_attendanceDate: {
          enrollmentId: body.enrollmentId,
          attendanceDate,
        },
      },

      update: {
        status: body.status,
        checkIn: body.checkIn
          ? new Date(`${body.attendanceDate}T${body.checkIn}`)
          : null,

        checkOut: body.checkOut
          ? new Date(`${body.attendanceDate}T${body.checkOut}`)
          : null,

        remarks: body.remarks || null,
      },

      create: {
        enrollmentId: body.enrollmentId,
        studentId: body.studentId ?? null,
        attendanceDate,

        status: body.status,

        checkIn: body.checkIn
          ? new Date(`${body.attendanceDate}T${body.checkIn}`)
          : null,

        checkOut: body.checkOut
          ? new Date(`${body.attendanceDate}T${body.checkOut}`)
          : null,

        remarks: body.remarks || null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Attendance saved successfully.",
      data: attendance,
    });
  } catch (error) {
    console.error("Attendance POST Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to save attendance.",
      },
      {
        status: 500,
      }
    );
  }
}