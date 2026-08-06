import { prisma } from "@/lib/prisma";

export async function getStudent360(id: string) {
  return prisma.student.findUnique({
    where: {
      id,
    },

    include: {

      user: true,

      personal: true,

      contact: true,

      family: true,

      medical: true,

      education: true,

      documents: true,

      enrollments: {

        include: {

          batch: {

            include: {

              course: true,

              trainer: {

                include: {

                  user: true,

                },

              },

            },

          },

          attendances: true,

          payments: true,

          progress: true,

          certificate: true,

        },

      },

    },

  });

}