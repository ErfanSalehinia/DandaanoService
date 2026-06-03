import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function upsertUser({ username, role, fullName, mobile, password = "123456" }) {
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { username },
    update: { role, fullName, mobile, passwordHash, isActive: true },
    create: { username, role, fullName, mobile, passwordHash, isActive: true },
  });
}

async function main() {
  await upsertUser({ username: "doctor1", role: "Doctor", fullName: "دکتر نمونه", mobile: "09120000000" });
  await upsertUser({ username: "admin1", role: "Admin", fullName: "ادمین سیستم", mobile: "09121111111" });
  await prisma.user.updateMany({
    where: { role: { in: ["Staff", "Expert"] } },
    data: { isActive: false },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
