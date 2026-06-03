import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!requireRole(session, ["Doctor"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.repairForm.findMany({
    where: { doctorId: Number(session.userId) },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({ ok: true, items });
}
