import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(_request, { params }) {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  const item = await prisma.repairForm.findUnique({
    where: { id },
    include: { doctor: { select: { fullName: true } } },
  });
  if (!item) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });

  const history = await prisma.repairFormStatusHistory.findMany({
    where: { repairFormId: id },
    include: { changedBy: { select: { fullName: true } } },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({
    ok: true,
    item: { ...item, doctorName: item.doctor?.fullName || null },
    history: history.map((h) => ({ ...h, changedByName: h.changedBy?.fullName || null })),
  });
}

export async function PATCH(request, { params }) {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });

  const {
    status,
    trackingNumber,
    internalOrderNo,
    assignedTechnicianName,
    adminNote,
    entryDate,
    customerName,
    contactPhone,
    currentStatusFa,
    handedToTechnicianDate,
    technicianName,
    technicianQuotedCost,
    technicianQuotedDate,
    finalCustomerCost,
    priceAnnouncedDate,
    customerOpinion,
    receivedFromTechDate,
    exitDate,
    deliveryMethod,
    settlementStatus,
    nextFollowUp,
    note,
  } = await request.json();

  const before = await prisma.repairForm.findUnique({ where: { id }, select: { id: true, status: true } });
  if (!before) return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });

  await prisma.repairForm.update({
    where: { id },
    data: {
      status: status ?? undefined,
      trackingNumber: trackingNumber ?? undefined,
      internalOrderNo: internalOrderNo ?? undefined,
      assignedTechnicianName: assignedTechnicianName ?? undefined,
      adminNote: adminNote ?? undefined,
      entryDate: entryDate ?? undefined,
      customerName: customerName ?? undefined,
      contactPhone: contactPhone ?? undefined,
      currentStatusFa: currentStatusFa ?? undefined,
      handedToTechnicianDate: handedToTechnicianDate ?? undefined,
      technicianName: technicianName ?? undefined,
      technicianQuotedCost: technicianQuotedCost ?? undefined,
      technicianQuotedDate: technicianQuotedDate ?? undefined,
      finalCustomerCost: finalCustomerCost ?? undefined,
      priceAnnouncedDate: priceAnnouncedDate ?? undefined,
      customerOpinion: customerOpinion ?? undefined,
      receivedFromTechDate: receivedFromTechDate ?? undefined,
      exitDate: exitDate ?? undefined,
      deliveryMethod: deliveryMethod ?? undefined,
      settlementStatus: settlementStatus ?? undefined,
      nextFollowUp: nextFollowUp ?? undefined,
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
        note: note || "تغییر وضعیت توسط کارشناس/ادمین",
      },
    });
  }

  return NextResponse.json({ ok: true });
}
