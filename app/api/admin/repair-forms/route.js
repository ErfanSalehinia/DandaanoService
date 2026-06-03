import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request) {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const doctorId = searchParams.get("doctorId");

  const where = {};
  if (status) where.status = status;
  if (doctorId) where.doctorId = Number(doctorId);

  const items = await prisma.repairForm.findMany({
    where,
    include: { doctor: { select: { fullName: true } } },
    orderBy: { id: "desc" },
  });

  return NextResponse.json({
    ok: true,
    items: items.map((rf) => ({ ...rf, doctorName: rf.doctor?.fullName || null })),
  });
}

export async function POST(request) {
  const session = await getSession();
  if (!requireRole(session, ["Admin"])) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  if (!body.doctorId) {
    return NextResponse.json({ ok: false, error: "doctorId is required" }, { status: 400 });
  }

  const doctor = await prisma.user.findFirst({
    where: { id: Number(body.doctorId), role: "Doctor" },
    select: { id: true, fullName: true, mobile: true },
  });

  if (!doctor) {
    return NextResponse.json({ ok: false, error: "Doctor not found" }, { status: 404 });
  }

  const statusValue = body.status || "PendingReview";
  const created = await prisma.repairForm.create({
    data: {
      doctorId: doctor.id,
      status: statusValue,
      trackingNumber: body.trackingNumber || null,
      internalOrderNo: body.internalOrderNo || null,
      assignedTechnicianName: body.assignedTechnicianName || null,
      adminNote: body.adminNote || null,
      entryDate: body.entryDate || null,
      customerName: body.customerName || null,
      contactPhone: body.contactPhone || null,
      currentStatusFa: body.currentStatusFa || null,
      handedToTechnicianDate: body.handedToTechnicianDate || null,
      technicianName: body.technicianName || null,
      technicianQuotedCost: body.technicianQuotedCost || null,
      technicianQuotedDate: body.technicianQuotedDate || null,
      finalCustomerCost: body.finalCustomerCost || null,
      priceAnnouncedDate: body.priceAnnouncedDate || null,
      customerOpinion: body.customerOpinion || null,
      receivedFromTechDate: body.receivedFromTechDate || null,
      exitDate: body.exitDate || null,
      deliveryMethod: body.deliveryMethod || null,
      settlementStatus: body.settlementStatus || null,
      nextFollowUp: body.nextFollowUp || null,
      dentistName: body.dentistName || doctor.fullName,
      clinicName: body.clinicName || null,
      mobile: body.mobile || doctor.mobile,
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
      toStatus: statusValue,
      changedByUserId: Number(session.userId),
      note: "ایجاد درخواست توسط کارشناس از طرف دکتر",
    },
  });

  return NextResponse.json({ ok: true, id: created.id });
}
