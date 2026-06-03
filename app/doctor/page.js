"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const statusLabel = {
  PendingReview: "در انتظار بررسی",
  Submitted: "ثبت شده",
  Received: "تحویل گرفته شده",
  InRepair: "در حال تعمیر",
  Ready: "آماده تحویل",
  Delivered: "تحویل داده شده",
  Canceled: "لغو شده",
};

export default function DoctorDashboardPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const response = await fetch("/api/doctor/repair-forms");
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "خطا در دریافت درخواست ها");
        return;
      }
      setItems(result.items || []);
    }

    load();
  }, []);

  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">داشبورد دکتر</h1>
        <Link href="/doctor/new" className="rounded-xl bg-[#ff7900] px-4 py-2 font-semibold text-white">ثبت درخواست جدید</Link>
      </div>

      {error && <p className="mb-4 text-red-300">{error}</p>}

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.10] to-white/[0.03] p-5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold">درخواست #{item.id}</p>
              <span className="rounded-full bg-black/30 px-3 py-1 text-xs text-orange-200">{item.currentStatusFa || statusLabel[item.status] || item.status || "-"}</span>
            </div>

            <div className="space-y-2 text-sm text-white/90">
              <p><span className="text-white/60">شماره پیگیری:</span> {item.trackingNumber || "-"}</p>
              <p><span className="text-white/60">تاریخ ورود:</span> {item.entryDate || "-"}</p>
              <p><span className="text-white/60">نام مشتری:</span> {item.customerName || item.dentistName || "-"}</p>
              <p><span className="text-white/60">نوع دستگاه:</span> {item.deviceType || "-"}</p>
              <p><span className="text-white/60">نام تکنسین:</span> {item.technicianName || item.assignedTechnicianName || "-"}</p>
              <p><span className="text-white/60">توضیحات:</span> {item.adminNote || "-"}</p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs text-white/50">{item.createdAt ? new Date(item.createdAt).toLocaleString("fa-IR") : "-"}</p>
              <Link href={`/doctor/repair-forms/${item.id}`} className="rounded-lg bg-white/10 px-3 py-2 text-sm text-orange-200 hover:bg-white/15">
                مشاهده کامل
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
