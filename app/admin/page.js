"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const statusOptions = [
  { value: "PendingReview", label: "در انتظار بررسی" },
  { value: "Submitted", label: "ثبت شده" },
  { value: "Received", label: "تحویل گرفته شده" },
  { value: "InRepair", label: "در حال تعمیر" },
  { value: "Ready", label: "آماده تحویل" },
  { value: "Delivered", label: "تحویل داده شده" },
  { value: "Canceled", label: "لغو شده" },
];

const statusLabel = Object.fromEntries(statusOptions.map((s) => [s.value, s.label]));

export default function AdminPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    const response = await fetch("/api/admin/repair-forms");
    const result = await response.json();
    if (!response.ok) {
      setError(result.error || "خطا در دریافت درخواست ها");
      return;
    }
    setItems(result.items || []);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const onUpdate = async (id, data) => {
    const response = await fetch(`/api/admin/repair-forms/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      load();
      return true;
    }

    const result = await response.json().catch(() => ({}));
    setError(result.error || "ذخیره انجام نشد");
    return false;
  };

  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">پنل ادمین</h1>
        <Link href="/admin/new" className="rounded-xl bg-[#ff7900] px-4 py-2 font-semibold text-white">ثبت از طرف دکتر</Link>
      </div>
      {error && <p className="mb-4 text-red-300">{error}</p>}
      <div className="grid gap-4">
        {items.map((item) => (
          <AdminRow key={item.id} item={item} onUpdate={onUpdate} statusOptions={statusOptions} statusLabel={statusLabel} />
        ))}
      </div>
    </main>
  );
}

function AdminRow({ item, onUpdate, statusOptions, statusLabel }) {
  const [form, setForm] = useState({
    status: item.status || "PendingReview",
    trackingNumber: item.trackingNumber || "",
    entryDate: item.entryDate || "",
    customerName: item.customerName || item.dentistName || "",
    contactPhone: item.contactPhone || item.mobile || "",
    deviceType: item.deviceType || "",
    brand: item.brand || "",
    serialNumber: item.serialNumber || "",
    currentStatusFa: item.currentStatusFa || "",
    handedToTechnicianDate: item.handedToTechnicianDate || "",
    technicianName: item.technicianName || item.assignedTechnicianName || "",
    technicianQuotedCost: item.technicianQuotedCost || "",
    technicianQuotedDate: item.technicianQuotedDate || "",
    finalCustomerCost: item.finalCustomerCost || "",
    priceAnnouncedDate: item.priceAnnouncedDate || "",
    customerOpinion: item.customerOpinion || "",
    receivedFromTechDate: item.receivedFromTechDate || "",
    exitDate: item.exitDate || "",
    deliveryMethod: item.deliveryMethod || "",
    settlementStatus: item.settlementStatus || "",
    nextFollowUp: item.nextFollowUp || "",
    adminNote: item.adminNote || "",
    internalOrderNo: item.internalOrderNo || "",
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState("");

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const save = async () => {
    setSaving(true);
    setSaved("");
    const ok = await onUpdate(item.id, form);
    setSaving(false);
    if (ok) setSaved("ذخیره شد");
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-5 text-white backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-semibold">#{item.id} - {item.doctorName || item.dentistName}</p>
        <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs">{statusLabel[item.status] || item.status || "-"}</span>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs text-white/70">وضعیت فعلی</label>
          <select value={form.status} onChange={(e) => update("status", e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2">
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#0b1d35]">{opt.label}</option>
            ))}
          </select>
        </div>

        <Field label="شماره پیگیری" value={form.trackingNumber} onChange={(v) => update("trackingNumber", v)} />
        <Field label="تاریخ ورود" value={form.entryDate} onChange={(v) => update("entryDate", v)} />
        <Field label="نام مشتری" value={form.customerName} onChange={(v) => update("customerName", v)} />
        <Field label="تلفن تماس" value={form.contactPhone} onChange={(v) => update("contactPhone", v)} />
        <Field label="نوع دستگاه" value={form.deviceType} onChange={(v) => update("deviceType", v)} />
        <Field label="برند دستگاه" value={form.brand} onChange={(v) => update("brand", v)} />
        <Field label="شماره سریال" value={form.serialNumber} onChange={(v) => update("serialNumber", v)} />
        <Field label="وضعیت فعلی (نمایش مشتری)" value={form.currentStatusFa} onChange={(v) => update("currentStatusFa", v)} />
        <Field label="تاریخ تحویل به تکنسین" value={form.handedToTechnicianDate} onChange={(v) => update("handedToTechnicianDate", v)} />
        <Field label="نام تکنسین" value={form.technicianName} onChange={(v) => update("technicianName", v)} />
        <Field label="هزینه اعلامی تکنسین" value={form.technicianQuotedCost} onChange={(v) => update("technicianQuotedCost", v)} />
        <Field label="تاریخ اعلامی تکنسین" value={form.technicianQuotedDate} onChange={(v) => update("technicianQuotedDate", v)} />
        <Field label="هزینه نهایی (فاکتور مشتری)" value={form.finalCustomerCost} onChange={(v) => update("finalCustomerCost", v)} />
        <Field label="تاریخ اعلام قیمت" value={form.priceAnnouncedDate} onChange={(v) => update("priceAnnouncedDate", v)} />
        <Field label="تاریخ دریافت از تکنسین" value={form.receivedFromTechDate} onChange={(v) => update("receivedFromTechDate", v)} />
        <Field label="تاریخ خروج" value={form.exitDate} onChange={(v) => update("exitDate", v)} />
        <Field label="نحوه ارسال به مشتری" value={form.deliveryMethod} onChange={(v) => update("deliveryMethod", v)} />
        <Field label="وضعیت تسویه" value={form.settlementStatus} onChange={(v) => update("settlementStatus", v)} />
        <Field label="پیگیری بعدی" value={form.nextFollowUp} onChange={(v) => update("nextFollowUp", v)} />
        <Field label="شماره ثبت داخلی" value={form.internalOrderNo} onChange={(v) => update("internalOrderNo", v)} />

        <div className="md:col-span-2 lg:col-span-3">
          <label className="mb-1 block text-xs text-white/70">نظر مشتری</label>
          <textarea value={form.customerOpinion} onChange={(e) => update("customerOpinion", e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2" rows={2} />
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <label className="mb-1 block text-xs text-white/70">توضیحات</label>
          <textarea value={form.adminNote} onChange={(e) => update("adminNote", e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2" rows={2} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button onClick={save} disabled={saving} className="rounded-xl bg-[#ff7900] px-4 py-2 font-semibold disabled:opacity-60">{saving ? "در حال ذخیره..." : "ذخیره"}</button>
        <Link href={`/admin/repair-forms/${item.id}`} className="text-[#ff7900]">جزئیات</Link>
        {saved && <span className="text-sm text-emerald-300">{saved}</span>}
      </div>
    </div>
  );
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-1 block text-xs text-white/70">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2" />
    </div>
  );
}
