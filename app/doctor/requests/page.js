"use client";

import { useEffect, useState } from "react";

export default function DoctorRequestsPage() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const response = await fetch("/api/doctor/requests");
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "دسترسی غیرمجاز");
        return;
      }
      setItems(result.items || []);
    }

    load();
  }, []);

  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20">
      <h1 className="mb-8 text-3xl font-bold text-white">درخواست های من</h1>
      {error && <p className="mb-6 text-red-300">{error}</p>}

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-white">
            <p>کد پیگیری: {item.trackingNumber || "-"}</p>
            <p>وضعیت: {item.status || "-"}</p>
            <p>تاریخ ثبت: {new Date(item.createdAt).toLocaleString("fa-IR")}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
