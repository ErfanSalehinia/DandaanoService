"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

const statusFa = {
  PendingReview: "در انتظار بررسی",
  Submitted: "ثبت شده",
  Received: "تحویل گرفته شده",
  InRepair: "در حال تعمیر",
  Ready: "آماده تحویل",
  Delivered: "تحویل داده شده",
  Canceled: "لغو شده",
};

export default function AdminRepairFormDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [item, setItem] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    async function load() {
      const response = await fetch(`/api/admin/repair-forms/${id}`);
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "خطا در دریافت اطلاعات");
        return;
      }

      setItem(result.item);
      setHistory(result.history || []);
    }

    load();
  }, [id]);

  const rows = useMemo(() => {
    if (!item) return [];
    return [
      ["شماره پیگیری", item.trackingNumber],
      ["تاریخ ورود", item.entryDate],
      ["نام مشتری", item.customerName || item.dentistName],
      ["تلفن تماس", item.contactPhone || item.mobile],
      ["نوع دستگاه", item.deviceType],
      ["برند دستگاه", item.brand],
      ["شماره سریال", item.serialNumber],
      ["وضعیت فعلی", item.currentStatusFa || statusFa[item.status] || item.status],
      ["تاریخ تحویل به تکنسین", item.handedToTechnicianDate],
      ["نام تکنسین", item.technicianName || item.assignedTechnicianName],
      ["هزینه اعلامی تکنسین", item.technicianQuotedCost],
      ["تاریخ اعلامی تکنسین", item.technicianQuotedDate],
      ["هزینه نهایی (فاکتور مشتری)", item.finalCustomerCost],
      ["تاریخ اعلام قیمت", item.priceAnnouncedDate],
      ["نظر مشتری", item.customerOpinion],
      ["تاریخ دریافت از تکنسین", item.receivedFromTechDate],
      ["تاریخ خروج", item.exitDate],
      ["نحوه ارسال به مشتری", item.deliveryMethod],
      ["وضعیت تسویه", item.settlementStatus],
      ["پیگیری بعدی", item.nextFollowUp],
      ["توضیحات", item.adminNote],
    ];
  }, [item]);

  if (error) return <main className="relative z-10 min-h-screen px-6 py-24 text-red-300">{error}</main>;
  if (!item) return <main className="relative z-10 min-h-screen px-6 py-24 text-white">در حال بارگذاری...</main>;

  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20 text-white">
      <h1 className="mb-2 text-3xl font-bold">جزئیات درخواست #{item.id}</h1>
      <p className="mb-6 text-white/70">دکتر: {item.doctorName || item.dentistName || "-"}</p>

      <div className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05]">
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-white/10 last:border-b-0">
                <td className="w-1/3 bg-white/5 px-4 py-3 font-semibold">{label}</td>
                <td className="px-4 py-3 text-white/90">{value || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-3 text-xl font-semibold">تاریخچه وضعیت</h2>
      <div className="space-y-3">
        {history.map((h) => (
          <div key={h.id} className="rounded-xl border border-white/10 bg-black/20 p-3">
            <p>{statusFa[h.fromStatus] || h.fromStatus || "-"} → {statusFa[h.toStatus] || h.toStatus || "-"}</p>
            <p className="text-sm text-white/60">{new Date(h.createdAt).toLocaleString("fa-IR")}</p>
            <p className="text-sm text-white/80">توسط: {h.changedByName || "سیستم"}</p>
            {h.note && <p className="text-sm text-white/80">{h.note}</p>}
          </div>
        ))}
      </div>
    </main>
  );
}
