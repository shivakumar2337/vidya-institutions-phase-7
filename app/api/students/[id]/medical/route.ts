import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    await prisma.student.update({
      where: {
        id: params.id,
      },
      data: {
        medical: {
          upsert: {
            create: {
              bloodGroup: body.bloodGroup,

              height:
                body.height === ""
                  ? null
                  : body.height
                  ? Number(body.height)
                  : null,

              weight:
                body.weight === ""
                  ? null
                  : body.weight
                  ? Number(body.weight)
                  : null,

              allergies: body.allergies,
              medicalConditions: body.medicalConditions,
              medications: body.medications,
              disabilities: body.disabilities,

              emergencyContact: body.emergencyContact,
              emergencyPhone: body.emergencyPhone,

              doctorName: body.doctorName,
              doctorPhone: body.doctorPhone,

              insuranceProvider: body.insuranceProvider,
              insuranceNumber: body.insuranceNumber,

              organDonor: body.organDonor,

              lastMedicalCheckup: body.lastMedicalCheckup
                ? new Date(body.lastMedicalCheckup)
                : null,

              notes: body.notes,
            },

            update: {
              bloodGroup: body.bloodGroup,

              height:
                body.height === ""
                  ? null
                  : body.height
                  ? Number(body.height)
                  : null,

              weight:
                body.weight === ""
                  ? null
                  : body.weight
                  ? Number(body.weight)
                  : null,

              allergies: body.allergies,
              medicalConditions: body.medicalConditions,
              medications: body.medications,
              disabilities: body.disabilities,

              emergencyContact: body.emergencyContact,
              emergencyPhone: body.emergencyPhone,

              doctorName: body.doctorName,
              doctorPhone: body.doctorPhone,

              insuranceProvider: body.insuranceProvider,
              insuranceNumber: body.insuranceNumber,

              organDonor: body.organDonor,

              lastMedicalCheckup: body.lastMedicalCheckup
                ? new Date(body.lastMedicalCheckup)
                : null,

              notes: body.notes,
            },
          },
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}