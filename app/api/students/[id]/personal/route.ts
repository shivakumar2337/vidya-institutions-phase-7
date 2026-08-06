import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();

const existingStudent = await prisma.student.findUnique({
  where: {
    id: params.id,
  },
  include: {
    user: true,
    personal: true,
  },
});

if (!existingStudent) {
  return NextResponse.json(
    { error: "Student not found" },
    { status: 404 }
  );
}

  const student = await prisma.student.update({
    where: {
      id: params.id,
    },
    data: {
      personal: {
        upsert: {
         create: {
    firstName: body.firstName ?? existingStudent.user.name,

    gender: body.gender,
    dob: body.dob ? new Date(body.dob) : null,

    bloodGroup: body.bloodGroup,
    nationality: body.nationality,
    religion: body.religion,
    motherTongue: body.motherTongue,
    maritalStatus: body.maritalStatus,

    aadhaarNo: body.aadhaarNo,
    panNo: body.panNo,
    passportNo: body.passportNo,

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

    identificationMarks: body.identificationMarks,
},
          update: {
    firstName:
  body.firstName ??
  existingStudent.personal?.firstName ??
  existingStudent.user.name,

    gender: body.gender,
    dob: body.dob ? new Date(body.dob) : null,

    bloodGroup: body.bloodGroup,
    nationality: body.nationality,
    religion: body.religion,
    motherTongue: body.motherTongue,
    maritalStatus: body.maritalStatus,

    aadhaarNo: body.aadhaarNo,
    panNo: body.panNo,
    passportNo: body.passportNo,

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

    identificationMarks: body.identificationMarks,
},
        },
      },
    },
    include: {
      personal: true,
    },
  });

  return NextResponse.json(student);
}