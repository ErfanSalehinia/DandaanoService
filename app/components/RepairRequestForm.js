"use client";

import { useEffect, useState } from "react";

const statusOptions = ["PendingReview", "Submitted", "Received", "InRepair", "Ready", "Delivered", "Canceled"];

export default function RepairRequestForm({ mode = "doctor" }) {
  const isAdminMode = mode === "admin";
  const [sessionUser, setSessionUser] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    doctorId: "",
    dentistName: "",
    mobile: "",
    clinicName: "",
    phone: "",
    address: "",
    deviceType: "",
    brand: "",
    model: "",
    serialNumber: "",
    customerIssue: "",
    trackingNumber: "",
    internalOrderNo: "",
    assignedTechnicianName: "",
    adminNote: "",
    status: "PendingReview",
  });

  useEffect(() => {
    async function init() {
      const meRes = await fetch("/api/auth/me");
      if (meRes.ok) {
        const me = await meRes.json();
        const user = me.user;
        setSessionUser(user);
        if (user?.role === "Doctor") {
          setForm((prev) => ({ ...prev, dentistName: user.fullName || "", mobile: user.mobile || "" }));
        }
      }

      if (isAdminMode) {
        const docRes = await fetch("/api/admin/doctors");
        if (docRes.ok) {
          const docData = await docRes.json();
          setDoctors(docData.items || []);
        }
      }
    }

    init();
  }, [isAdminMode]);

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const onDoctorChange = (id) => {
    update("doctorId", id);
    const d = doctors.find((item) => String(item.id) === String(id));
    if (d) {
      update("dentistName", d.fullName || "");
      update("mobile", d.mobile || "");
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const endpoint = isAdminMode ? "/api/admin/repair-forms" : "/api/doctor/repair-forms";
      const payload = {
        ...form,
        doctorId: isAdminMode ? Number(form.doctorId) : undefined,
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "ثبت فرم ناموفق بود");
        return;
      }

      setMessage(`درخواست با موفقیت ثبت شد. شناسه: ${result.id}`);
      setForm((prev) => ({
        ...prev,
        clinicName: "",
        phone: "",
        address: "",
        deviceType: "",
        brand: "",
        model: "",
        serialNumber: "",
        customerIssue: "",
        trackingNumber: "",
        internalOrderNo: "",
        assignedTechnicianName: "",
        status: "PendingReview",
      }));
    } catch {
      setMessage("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl">
      <div className="mb-6 grid gap-4 md:grid-cols-2">
        {isAdminMode && (
          <div>
            <label className="mb-2 block text-sm text-white/70">انتخاب دکتر</label>
            <select value={form.doctorId} onChange={(e) => onDoctorChange(e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white" required>
              <option value="">انتخاب کنید</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id} className="bg-[#0b1d35]">{d.fullName} - {d.mobile}</option>
              ))}
            </select>
          </div>
        )}

        <Field label="نام دکتر" value={form.dentistName} onChange={(v) => update("dentistName", v)} disabled={!isAdminMode} required />
        <Field label="موبایل" value={form.mobile} onChange={(v) => update("mobile", v)} disabled={!isAdminMode} required />
        <Field label="نام کلینیک" value={form.clinicName} onChange={(v) => update("clinicName", v)} />
        <Field label="تلفن ثابت" value={form.phone} onChange={(v) => update("phone", v)} />
        <Field label="نوع دستگاه" value={form.deviceType} onChange={(v) => update("deviceType", v)} required />
        <Field label="برند" value={form.brand} onChange={(v) => update("brand", v)} />
        <Field label="مدل" value={form.model} onChange={(v) => update("model", v)} />
        <Field label="شماره سریال" value={form.serialNumber} onChange={(v) => update("serialNumber", v)} />

        {isAdminMode && (
          <>
            <Field label="کد پیگیری" value={form.trackingNumber} onChange={(v) => update("trackingNumber", v)} />
            <Field label="شماره داخلی" value={form.internalOrderNo} onChange={(v) => update("internalOrderNo", v)} />
            <Field label="تکنسین" value={form.assignedTechnicianName} onChange={(v) => update("assignedTechnicianName", v)} />
            <Field label="توضیحات ادمین" value={form.adminNote} onChange={(v) => update("adminNote", v)} />
            <div>
              <label className="mb-2 block text-sm text-white/70">وضعیت</label>
              <select value={form.status} onChange={(e) => update("status", e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white">
                {statusOptions.map((status) => (
                  <option key={status} value={status} className="bg-[#0b1d35]">{status}</option>
                ))}
              </select>
            </div>
          </>
        )}

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-white/70">آدرس</label>
          <textarea value={form.address} onChange={(e) => update("address", e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white" rows={3} />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm text-white/70">شرح خرابی</label>
          <textarea value={form.customerIssue} onChange={(e) => update("customerIssue", e.target.value)} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white" rows={4} required />
        </div>
      </div>

      <button disabled={loading} className="rounded-xl bg-[#ff7900] px-5 py-3 font-semibold text-white disabled:opacity-70">
        {loading ? "در حال ثبت..." : "ثبت درخواست"}
      </button>
      {message && <p className="mt-4 text-sm text-white/85">{message}</p>}
    </form>
  );
}

function Field({ label, value, onChange, disabled = false, required = false }) {
  return (
    <div>
      <label className="mb-2 block text-sm text-white/70">{label}</label>
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white disabled:opacity-70"
      />
    </div>
  );
}
