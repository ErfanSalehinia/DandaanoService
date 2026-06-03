import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createSessionCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const { username, password } = await request.json();
    if (!username || !password) {
      return NextResponse.json({ ok: false, error: "نام کاربری و رمز عبور الزامی است." }, { status: 400 });
    }

    const user = await prisma.user.findFirst({ where: { username, isActive: true } });
    if (!user) return NextResponse.json({ ok: false, error: "کاربر یافت نشد." }, { status: 401 });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return NextResponse.json({ ok: false, error: "رمز عبور اشتباه است." }, { status: 401 });

    await createSessionCookie({
      userId: user.id,
      username: user.username,
      role: user.role,
      fullName: user.fullName,
      mobile: user.mobile,
    });

    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error?.message || "Login failed" }, { status: 500 });
  }
}
