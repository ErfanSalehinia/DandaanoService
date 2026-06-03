import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const items = await prisma.repairForm.findMany({
    include: { doctor: { select: { fullName: true } } },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({ ok: true, items: items.map((rf) => ({ ...rf, doctorName: rf.doctor?.fullName || null })) });
}
