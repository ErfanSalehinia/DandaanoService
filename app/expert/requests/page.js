"use client";

import { useEffect, useState } from "react";

const statusOptions = ["PendingReview", "Submitted", "Received", "InRepair", "Ready", "Delivered", "Canceled"];

export default function ExpertRequestsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    const response = await fetch("/api/expert/requests");
    const result = await response.json();
    if (!response.ok) {
      setError(result.error || "دسترسی غیرمجاز");
      return;
    }
    setItems(result.items || []);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20">
      <h1 className="mb-2 text-3xl font-bold text-white">پنل Expert</h1>
      <p className="mb-8 text-white/70">مدیریت سریع وضعیت و کد پیگیری درخواست ها</p>
      {error && <p className="mb-6 text-red-300">{error}</p>}

      <div className="grid gap-4">
        {items.map((item) => (
          <ExpertRow key={item.id} item={item} onSaved={load} />
        ))}
      </div>
    </main>
  );
}

function ExpertRow({ item, onSaved }) {
  const [trackingNumber, setTrackingNumber] = useState(item.trackingNumber || "");
  const [status, setStatus] = useState(item.status || "PendingReview");
  const [saving, setSaving] = useState(false);

  const onUpdate = async () => {
    setSaving(true);
    await fetch(`/api/expert/requests/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trackingNumber, status }),
    });
    setSaving(false);
    onSaved();
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-5 text-white backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-semibold">#{item.id} - {item.doctorName || item.dentistName}</p>
        <span className="rounded-full bg-black/30 px-3 py-1 text-xs text-white/80">{item.mobile}</span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <input value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2" placeholder="کد پیگیری" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2">
          {statusOptions.map((s) => (
            <option key={s} value={s} className="bg-[#0b1d35]">{s}</option>
          ))}
        </select>
        <button onClick={onUpdate} disabled={saving} className="rounded-xl bg-[#ff7900] px-4 py-2 font-semibold disabled:opacity-70">
          {saving ? "در حال ذخیره..." : "ذخیره"}
        </button>
      </div>
    </div>
  );
}
