import { NextResponse } from "next/server";
import { getSession, requireRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  try {
    const session = await getSession();
    if (!requireRole(session, ["Doctor", "Admin"])) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const isDoctor = session.role === "Doctor";
    const doctorId = isDoctor ? Number(session.userId) : Number(body.doctorId || session.userId);

    const created = await prisma.repairForm.create({
      data: {
        doctorId,
        trackingNumber: body.trackingNumber || null,
        internalOrderNo: body.internalOrderNo || null,
        assignedTechnicianName: body.assignedTechnicianName || null,
        receptionDate: body.receptionDate || null,
        receiverName: body.receiverName || null,
        referralSales: body.referralSales || null,
        internalCode: body.internalCode || null,
        receptionDepartment: body.receptionDepartment || null,
        casePriority: body.casePriority || null,
        receiveMethod: body.receiveMethod || null,
        status: isDoctor ? "Submitted" : body.status || "PendingReview",
        dentistName: body.dentistName || session.fullName || "نامشخص",
        clinicName: body.clinicName || null,
        mobile: body.mobile || session.mobile || "نامشخص",
        phone: body.phone || null,
        address: body.address || null,
        deviceType: body.deviceType || null,
        brand: body.brand || null,
        model: body.model || null,
        serialNumber: body.serialNumber || null,
        customerIssue: body.customerIssue || null,
        estimatedCost: body.estimatedCost || null,
        estimatedDelivery: body.estimatedDelivery || null,
        payload: JSON.stringify(body),
      },
      select: { id: true, status: true },
    });

    await prisma.repairFormStatusHistory.create({
      data: {
        repairFormId: created.id,
        fromStatus: null,
        toStatus: created.status,
        changedByUserId: Number(session.userId),
        note: "ثبت از فرم چندمرحله ای",
      },
    });

    return NextResponse.json({ ok: true, id: created.id });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error?.message || "Database error" }, { status: 500 });
  }
}
