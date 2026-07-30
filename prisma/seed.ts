import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("ChangeMe123!", 12);
 await prisma.user.upsert({
  where: { email: "admin@vidyainstitutions.com" },
  update: {},
  create: {
    name: "Vidya Administrator",
    email: "admin@vidyainstitutions.com",
    passwordHash,
    role: "ADMIN"
  }
});
const roles = [
  {
    name: "Super Admin",
    description: "Complete access to the system"
  },
  {
    name: "Administrator",
    description: "Manage institution operations"
  },
  {
    name: "Trainer",
    description: "Manage training activities"
  },
  {
    name: "Student",
    description: "Student self-service access"
  },
  {
    name: "Receptionist",
    description: "Admissions and enquiries"
  },
  {
    name: "Accounts",
    description: "Finance and payments"
  },
  {
    name: "HR",
    description: "Human resources"
  },
  {
    name: "Marketing",
    description: "Marketing and campaigns"
  }
];

for (const role of roles) {
  await prisma.roleEntity.upsert({
    where: { name: role.name },
    update: {},
    create: role
  });
}
  const courses = [
    ["Social Media Essentials","social-media-essentials"],
    ["WhatsApp for Business","whatsapp-for-business"],
    ["Instagram Growth","instagram-growth"],
    ["Facebook & Meta","facebook-meta"],
    ["YouTube Foundations","youtube-foundations"],
    ["Canva & Content Design","canva-content-design"]
  ];
  for (const [title, slug] of courses) {
    await prisma.course.upsert({
      where: { slug }, update: {},
      create: { title, slug, description: `${title} training program at Vidya Institutions.`, fee: 0, isPublished: true }
    });
  }
}
main().finally(() => prisma.$disconnect());
