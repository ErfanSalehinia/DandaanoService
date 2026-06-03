import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_request, { params }) {
  const session = await getSession();
  if (!requireRole(session, ["Doctor"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  }

  const item = await prisma.repairForm.findFirst({
    where: { id, doctorId: Number(session.userId) },
  });

  if (!item) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });

  const history = await prisma.repairFormStatusHistory.findMany({
    where: { repairFormId: id },
    select: { id: true, repairFormId: true, fromStatus: true, toStatus: true, note: true, createdAt: true },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({ ok: true, item, history });
}
