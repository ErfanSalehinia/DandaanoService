import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.user.findMany({
    where: { role: "Doctor", isActive: true },
    select: { id: true, fullName: true, mobile: true },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({ ok: true, items });
}
