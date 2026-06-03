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
    select: {
      id: true,
      status: true,
      trackingNumber: true,
      entryDate: true,
      customerName: true,
      contactPhone: true,
      internalOrderNo: true,
      assignedTechnicianName: true,
      technicianName: true,
      technicianQuotedCost: true,
      technicianQuotedDate: true,
      finalCustomerCost: true,
      priceAnnouncedDate: true,
      customerOpinion: true,
      receivedFromTechDate: true,
      exitDate: true,
      deliveryMethod: true,
      settlementStatus: true,
      nextFollowUp: true,
      currentStatusFa: true,
      adminNote: true,
      dentistName: true,
      mobile: true,
      deviceType: true,
      brand: true,
      serialNumber: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({ ok: true, items });
}

export async function POST(request) {
  const session = await getSession();
  if (!requireRole(session, ["Doctor"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const created = await prisma.repairForm.create({
    data: {
      doctorId: Number(session.userId),
      status: "Submitted",
      dentistName: body.dentistName || session.fullName,
      clinicName: body.clinicName || null,
      mobile: body.mobile || session.mobile,
      phone: body.phone || null,
      address: body.address || null,
      deviceType: body.deviceType || null,
      brand: body.brand || null,
      model: body.model || null,
      serialNumber: body.serialNumber || null,
      customerIssue: body.customerIssue || null,
      payload: JSON.stringify(body || {}),
    },
    select: { id: true },
  });

  await prisma.repairFormStatusHistory.create({
    data: {
      repairFormId: created.id,
      fromStatus: null,
      toStatus: "Submitted",
      changedByUserId: Number(session.userId),
      note: "ایجاد درخواست توسط دکتر",
    },
  });

  return NextResponse.json({ ok: true, id: created.id });
}
