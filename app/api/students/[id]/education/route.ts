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
        education: {
          upsert: {
            create: {
              highestQualification: body.highestQualification,

              tenthSchool: body.tenthSchool,
              tenthBoard: body.tenthBoard,
              tenthYear: body.tenthYear,
              tenthPercentage:
                body.tenthPercentage === ""
                  ? null
                  : body.tenthPercentage
                  ? Number(body.tenthPercentage)
                  : null,

              twelfthSchool: body.twelfthSchool,
              twelfthBoard: body.twelfthBoard,
              twelfthYear: body.twelfthYear,
              twelfthPercentage:
                body.twelfthPercentage === ""
                  ? null
                  : body.twelfthPercentage
                  ? Number(body.twelfthPercentage)
                  : null,

              diplomaCollege: body.diplomaCollege,
              diplomaBranch: body.diplomaBranch,
              diplomaYear: body.diplomaYear,
              diplomaPercentage:
                body.diplomaPercentage === ""
                  ? null
                  : body.diplomaPercentage
                  ? Number(body.diplomaPercentage)
                  : null,

              degreeCollege: body.degreeCollege,
              degreeCourse: body.degreeCourse,
              degreeUniversity: body.degreeUniversity,
              degreeYear: body.degreeYear,
              degreePercentage:
                body.degreePercentage === ""
                  ? null
                  : body.degreePercentage
                  ? Number(body.degreePercentage)
                  : null,

              postGraduationCollege:
                body.postGraduationCollege,
              postGraduationCourse:
                body.postGraduationCourse,
              postGraduationUniversity:
                body.postGraduationUniversity,
              postGraduationYear:
                body.postGraduationYear,
              postGraduationPercentage:
                body.postGraduationPercentage === ""
                  ? null
                  : body.postGraduationPercentage
                  ? Number(body.postGraduationPercentage)
                  : null,

              certifications: body.certifications,
            },

            update: {
              highestQualification: body.highestQualification,

              tenthSchool: body.tenthSchool,
              tenthBoard: body.tenthBoard,
              tenthYear: body.tenthYear,
              tenthPercentage:
                body.tenthPercentage === ""
                  ? null
                  : body.tenthPercentage
                  ? Number(body.tenthPercentage)
                  : null,

              twelfthSchool: body.twelfthSchool,
              twelfthBoard: body.twelfthBoard,
              twelfthYear: body.twelfthYear,
              twelfthPercentage:
                body.twelfthPercentage === ""
                  ? null
                  : body.twelfthPercentage
                  ? Number(body.twelfthPercentage)
                  : null,

              diplomaCollege: body.diplomaCollege,
              diplomaBranch: body.diplomaBranch,
              diplomaYear: body.diplomaYear,
              diplomaPercentage:
                body.diplomaPercentage === ""
                  ? null
                  : body.diplomaPercentage
                  ? Number(body.diplomaPercentage)
                  : null,

              degreeCollege: body.degreeCollege,
              degreeCourse: body.degreeCourse,
              degreeUniversity: body.degreeUniversity,
              degreeYear: body.degreeYear,
              degreePercentage:
                body.degreePercentage === ""
                  ? null
                  : body.degreePercentage
                  ? Number(body.degreePercentage)
                  : null,

              postGraduationCollege:
                body.postGraduationCollege,
              postGraduationCourse:
                body.postGraduationCourse,
              postGraduationUniversity:
                body.postGraduationUniversity,
              postGraduationYear:
                body.postGraduationYear,
              postGraduationPercentage:
                body.postGraduationPercentage === ""
                  ? null
                  : body.postGraduationPercentage
                  ? Number(body.postGraduationPercentage)
                  : null,

              certifications: body.certifications,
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