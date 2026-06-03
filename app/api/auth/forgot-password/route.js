import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const { mobile, newPassword } = await request.json();

    if (!mobile || !newPassword) {
      return NextResponse.json({ ok: false, error: "شماره موبایل و رمز جدید الزامی است." }, { status: 400 });
    }

    if (newPassword.length < 6) {
      return NextResponse.json({ ok: false, error: "رمز جدید باید حداقل 6 کاراکتر باشد." }, { status: 400 });
    }

    const user = await prisma.user.findFirst({
      where: { mobile, isActive: true },
      select: { id: true },
    });

    if (!user) {
      return NextResponse.json({ ok: false, error: "کاربری با این شماره موبایل پیدا نشد." }, { status: 404 });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    return NextResponse.json({ ok: true, message: "رمز عبور با موفقیت تغییر کرد." });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error?.message || "خطا در تغییر رمز" }, { status: 500 });
  }
}
