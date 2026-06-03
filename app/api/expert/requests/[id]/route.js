import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  }

  const { trackingNumber, status } = await request.json();

  const before = await prisma.repairForm.findUnique({ where: { id }, select: { id: true, status: true } });
  if (!before) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });

  await prisma.repairForm.update({
    where: { id },
    data: {
      trackingNumber: trackingNumber ?? undefined,
      status: status ?? undefined,
      updatedAt: new Date(),
    },
  });

  if (status && status !== before.status) {
    await prisma.repairFormStatusHistory.create({
      data: {
        repairFormId: id,
        fromStatus: before.status,
        toStatus: status,
        changedByUserId: Number(session.userId),
        note: "تغییر وضعیت توسط Expert",
      },
    });
  }

  return NextResponse.json({ ok: true });
}
