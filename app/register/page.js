"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, mobile, username, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "ثبت نام ناموفق بود.");
        return;
      }

      window.dispatchEvent(new Event("auth-changed"));
      router.push("/doctor");
      router.refresh();
    } catch {
      setMessage("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative z-10 mx-auto min-h-screen max-w-lg px-6 py-24">
      <form onSubmit={onSubmit} className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl">
        <h1 className="mb-6 text-3xl font-bold text-white">ثبت نام دکتر</h1>
        <label className="mb-2 block text-sm text-white/70">نام و نام خانوادگی</label>
        <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mb-4 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />
        <label className="mb-2 block text-sm text-white/70">شماره موبایل</label>
        <input value={mobile} onChange={(e) => setMobile(e.target.value)} className="mb-4 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />
        <label className="mb-2 block text-sm text-white/70">نام کاربری</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} className="mb-4 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />
        <label className="mb-2 block text-sm text-white/70">رمز عبور</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mb-6 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />
        <button disabled={loading} className="w-full rounded-xl bg-[#ff7900] py-3 font-semibold text-white disabled:opacity-70">{loading ? "در حال ثبت..." : "ثبت نام"}</button>
        {message && <p className="mt-4 text-sm text-red-300">{message}</p>}
      </form>
    </main>
  );
}
