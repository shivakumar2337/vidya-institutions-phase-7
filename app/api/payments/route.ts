import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const payments = await prisma.payment.findMany({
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
      paidAt: "desc",
    },
  });

  return NextResponse.json(payments);
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const payment = await prisma.payment.create({
      data: {
        enrollmentId: data.enrollmentId,
        amount: Number(data.amount),
        method: data.method,
        reference: data.reference || null,
        notes: data.notes || null,
      },
    });

    return NextResponse.json(payment, {
      status: 201,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Could not record payment.",
      },
      {
        status: 400,
      }
    );
  }
}