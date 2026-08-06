import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();

  const student = await prisma.student.update({
    where: {
      id: params.id,
    },

    data: {
      contact: {
        upsert: {
          create: {
            phone: body.phone,
            alternatePhone: body.alternatePhone,
            whatsapp: body.whatsapp,
            email: body.email,
            city: body.city,
            district: body.district,
            state: body.state,
            country: body.country,
            pinCode: body.pinCode,
          },

          update: {
            phone: body.phone,
            alternatePhone: body.alternatePhone,
            whatsapp: body.whatsapp,
            email: body.email,
            city: body.city,
            district: body.district,
            state: body.state,
            country: body.country,
            pinCode: body.pinCode,
          },
        },
      },
    },

    include: {
      contact: true,
    },
  });

  return NextResponse.json(student);
}