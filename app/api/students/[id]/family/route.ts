import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const student = await prisma.student.update({
      where: {
        id: params.id,
      },
      data: {
        family: {
          upsert: {
            create: {
              fatherName: body.fatherName,
              fatherOccupation: body.fatherOccupation,
              fatherCompany: body.fatherCompany,
              fatherPhone: body.fatherPhone,
              fatherEmail: body.fatherEmail,

              motherName: body.motherName,
              motherOccupation: body.motherOccupation,
              motherCompany: body.motherCompany,
              motherPhone: body.motherPhone,
              motherEmail: body.motherEmail,

              guardianName: body.guardianName,
              guardianRelation: body.guardianRelation,
              guardianPhone: body.guardianPhone,
              guardianEmail: body.guardianEmail,

              siblingDetails: body.siblingDetails,

              familyIncome:
                body.familyIncome === ""
                  ? null
                  : body.familyIncome
                  ? Number(body.familyIncome)
                  : null,
            },

            update: {
              fatherName: body.fatherName,
              fatherOccupation: body.fatherOccupation,
              fatherCompany: body.fatherCompany,
              fatherPhone: body.fatherPhone,
              fatherEmail: body.fatherEmail,

              motherName: body.motherName,
              motherOccupation: body.motherOccupation,
              motherCompany: body.motherCompany,
              motherPhone: body.motherPhone,
              motherEmail: body.motherEmail,

              guardianName: body.guardianName,
              guardianRelation: body.guardianRelation,
              guardianPhone: body.guardianPhone,
              guardianEmail: body.guardianEmail,

              siblingDetails: body.siblingDetails,

              familyIncome:
                body.familyIncome === ""
                  ? null
                  : body.familyIncome
                  ? Number(body.familyIncome)
                  : null,
            },
          },
        },
      },
      include: {
        family: true,
      },
    });

    return NextResponse.json(student);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Unable to save family information." },
      { status: 500 }
    );
  }
}