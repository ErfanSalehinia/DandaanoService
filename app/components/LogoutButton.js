"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();

  const onLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.dispatchEvent(new Event("auth-changed"));
    router.push("/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={onLogout}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-red-300/30 bg-gradient-to-r from-red-500/80 to-rose-500/80 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(244,63,94,0.35)] transition hover:scale-[1.02] hover:from-red-500 hover:to-rose-500"
    >
      <LogOut size={16} />
      خروج
    </button>
  );
}
