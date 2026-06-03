"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "ورود ناموفق بود.");
        return;
      }

      if (result.role === "Doctor") router.push("/doctor");
      else router.push("/admin");
      window.dispatchEvent(new Event("auth-changed"));
      router.refresh();
    } catch {
      setMessage("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  };

  const onForgotPassword = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, newPassword }),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || "تغییر رمز ناموفق بود.");
        return;
      }

      setMessage("رمز با موفقیت تغییر کرد. حالا وارد شوید.");
      setShowForgot(false);
      setMobile("");
      setNewPassword("");
    } catch {
      setMessage("خطا در ارتباط با سرور");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative z-10 mx-auto min-h-screen max-w-lg px-6 py-24">
      <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-xl">
        {!showForgot ? (
          <form onSubmit={onSubmit}>
            <h1 className="mb-6 text-3xl font-bold text-white">ورود کاربران</h1>

            <label className="mb-2 block text-sm text-white/70">نام کاربری</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="mb-4 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />

            <label className="mb-2 block text-sm text-white/70">رمز عبور</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mb-6 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />

            <button disabled={loading} className="w-full rounded-xl bg-[#ff7900] py-3 font-semibold text-white disabled:opacity-70">
              {loading ? "در حال ورود..." : "ورود"}
            </button>

            <button type="button" onClick={() => setShowForgot(true)} className="mt-4 w-full text-sm text-orange-300 hover:text-orange-200">
              فراموشی رمز عبور
            </button>

            {message && <p className="mt-4 text-sm text-red-300">{message}</p>}

            <p className="mt-6 text-sm text-white/70">
              اگر دکتر هستید و حساب ندارید، <Link className="text-[#ff7900]" href="/register">اینجا ثبت نام کنید</Link>.
            </p>
          </form>
        ) : (
          <form onSubmit={onForgotPassword}>
            <h2 className="mb-6 text-2xl font-bold text-white">فراموشی رمز</h2>

            <label className="mb-2 block text-sm text-white/70">شماره موبایل</label>
            <input value={mobile} onChange={(e) => setMobile(e.target.value)} className="mb-4 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />

            <label className="mb-2 block text-sm text-white/70">رمز جدید</label>
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mb-6 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-white" />

            <button disabled={loading} className="w-full rounded-xl bg-[#ff7900] py-3 font-semibold text-white disabled:opacity-70">
              {loading ? "در حال ثبت..." : "ثبت رمز جدید"}
            </button>

            <button type="button" onClick={() => setShowForgot(false)} className="mt-4 w-full text-sm text-white/70 hover:text-white">
              بازگشت به ورود
            </button>

            {message && <p className="mt-4 text-sm text-red-300">{message}</p>}
          </form>
        )}
      </div>
    </main>
  );
}
