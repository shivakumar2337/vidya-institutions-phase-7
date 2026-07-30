import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function certNo() {
  return `VIDYA-${new Date().getFullYear()}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;
}

export async function GET() {
  const certificates = await prisma.certificate.findMany({
    include: {
      enrollment: {
        include: {
          student: {
            include: {
              user: true,
            },
          },
          batch: {
            include: {
              course: true,
            },
          },
        },
      },
    },
    orderBy: {
      issuedAt: "desc",
    },
  });

  return NextResponse.json(certificates);
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const issued =
      data.status === "ISSUED" ? new Date() : null;

    const certificate = await prisma.certificate.upsert({
      where: {
        enrollmentId: data.enrollmentId,
      },
      update: {
        status: data.status,
        issuedAt: issued,
      },
      create: {
        enrollmentId: data.enrollmentId,
        certificateNo: certNo(),
        status: data.status,
        issuedAt: issued,
      },
    });

    return NextResponse.json(certificate, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Could not create certificate.",
      },
      {
        status: 400,
      }
    );
  }
}