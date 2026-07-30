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

const permissionMatrix = {
  Student: ["View", "Create", "Edit", "Delete"],
  Trainer: ["View", "Create", "Edit", "Delete"],
  Course: ["View", "Create", "Edit", "Delete"],
  Batch: ["View", "Create", "Edit", "Delete"],
  Enrollment: ["View", "Create", "Edit", "Delete"],
  Attendance: ["View", "Create", "Edit", "Delete"],
  Assignment: ["View", "Create", "Edit", "Delete"],
  Material: ["View", "Create", "Edit", "Delete"],
  Progress: ["View", "Create", "Edit"],
  Submission: ["View", "Review"],
  Payment: ["View", "Create", "Edit"],
  Certificate: ["View", "Issue", "Revoke"],
  Testimonial: ["View", "Create", "Edit", "Delete"],
  Report: ["View"],
  Audit: ["View"],
  User: ["View", "Create", "Edit", "Delete"],
  Role: ["View", "Create", "Edit", "Delete"]
};

for (const [module, actions] of Object.entries(permissionMatrix)) {
  for (const action of actions) {
    const permissionName = `${module}.${action}`;

    await prisma.permission.upsert({
      where: {
        name: permissionName
      },
      update: {},
      create: {
        module,
        action,
        name: permissionName,
        description: `${action} permission for ${module}`
      }
    });
  }
}

const rolePermissionMatrix: Record<string, string[]> = {
  "Super Admin": ["*"],

  Administrator: [
    "Student",
    "Trainer",
    "Course",
    "Batch",
    "Enrollment",
    "Attendance",
    "Assignment",
    "Material",
    "Progress",
    "Submission",
    "Payment",
    "Certificate",
    "Testimonial",
    "Report",
    "Audit"
  ],

  Trainer: [
    "Attendance",
    "Assignment",
    "Material",
    "Progress",
    "Submission",
    "Course"
  ],

  Student: [
    "Course",
    "Assignment",
    "Material",
    "Progress",
    "Submission",
    "Certificate"
  ],

  Receptionist: [
    "Student",
    "Enrollment",
    "Batch"
  ],

  Accounts: [
    "Payment",
    "Report"
  ],

  HR: [
    "Trainer"
  ],

  Marketing: [
    "Testimonial",
    "Report"
  ]
};

for (const [roleName, modules] of Object.entries(rolePermissionMatrix)) {
  const role = await prisma.roleEntity.findUnique({
    where: { name: roleName }
  });

  if (!role) continue;

  let permissions;

  if (modules.includes("*")) {
    permissions = await prisma.permission.findMany();
  } else {
    permissions = await prisma.permission.findMany({
      where: {
        module: {
          in: modules
        }
      }
    });
  }

  for (const permission of permissions) {
    await prisma.rolePermission.upsert({
      where: {
        roleId_permissionId: {
          roleId: role.id,
          permissionId: permission.id
        }
      },
      update: {},
      create: {
        roleId: role.id,
        permissionId: permission.id
      }
    });
  }
}

const permissions = [
  // Students
  ["Student", "View"],
  ["Student", "Create"],
  ["Student", "Edit"],
  ["Student", "Delete"],

  // Trainers
  ["Trainer", "View"],
  ["Trainer", "Create"],
  ["Trainer", "Edit"],
  ["Trainer", "Delete"],

  // Courses
  ["Course", "View"],
  ["Course", "Create"],
  ["Course", "Edit"],
  ["Course", "Delete"],

  // Batches
  ["Batch", "View"],
  ["Batch", "Create"],
  ["Batch", "Edit"],
  ["Batch", "Delete"],

  // Enrollments
  ["Enrollment", "View"],
  ["Enrollment", "Create"],
  ["Enrollment", "Edit"],
  ["Enrollment", "Delete"],

  // Attendance
  ["Attendance", "View"],
  ["Attendance", "Create"],
  ["Attendance", "Edit"],
  ["Attendance", "Delete"],

  // Payments
  ["Payment", "View"],
  ["Payment", "Create"],
  ["Payment", "Edit"],
  ["Payment", "Delete"],

  // Certificates
  ["Certificate", "View"],
  ["Certificate", "Create"],
  ["Certificate", "Edit"],
  ["Certificate", "Delete"],

  // Reports
  ["Report", "View"],

  // Users
  ["User", "View"],
  ["User", "Create"],
  ["User", "Edit"],
  ["User", "Delete"],

  // Roles
  ["Role", "View"],
  ["Role", "Create"],
  ["Role", "Edit"],
  ["Role", "Delete"]
];

for (const [module, action] of permissions) {
  await prisma.permission.upsert({
    where: {
      name: `${module}.${action}`
    },
    update: {},
    create: {
      module,
      action,
      name: `${module}.${action}`,
      description: `${action} ${module}`
    }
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
