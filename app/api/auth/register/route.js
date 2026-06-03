import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createSessionCookie } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const { fullName, mobile, username, password } = await request.json();

    if (!fullName || !mobile || !username || !password) {
      return NextResponse.json({ ok: false, error: "همه فیلدها الزامی هستند." }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ ok: false, error: "رمز عبور باید حداقل 6 کاراکتر باشد." }, { status: 400 });
    }

    const exists = await prisma.user.findFirst({
      where: { OR: [{ username }, { mobile }] },
      select: { id: true },
    });

    if (exists) {
      return NextResponse.json({ ok: false, error: "نام کاربری یا موبایل قبلا ثبت شده است." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        passwordHash,
        role: "Doctor",
        fullName,
        mobile,
        isActive: true,
      },
    });

    await createSessionCookie({
      userId: user.id,
      username: user.username,
      role: user.role,
      fullName: user.fullName,
      mobile: user.mobile,
    });

    return NextResponse.json({ ok: true, role: user.role });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error?.message || "Register failed" }, { status: 500 });
  }
}
