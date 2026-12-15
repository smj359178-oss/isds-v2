import { AdminRole, PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/modules/auth/password.util";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL || "marketing@isds-sharif.ir")
    .trim()
    .toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "ISDS@1405";

  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "مدیر ارشد بازاریابی ISDS",
      passwordHash: hashPassword(password),
      role: AdminRole.SUPER_ADMIN,
      active: true,
    },
  });

  console.log(`Seeded PostgreSQL admin user: ${email}`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
