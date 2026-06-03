"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Home, Wrench, ClipboardList, Phone, UserRound } from "lucide-react";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    async function loadMe() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        setIsLoggedIn(response.ok);
        if (response.ok) {
          const result = await response.json();
          setRole(result?.user?.role || null);
        } else {
          setRole(null);
        }
      } catch {
        setIsLoggedIn(false);
        setRole(null);
      }
    }
    loadMe();

    const onAuthChanged = () => loadMe();
    window.addEventListener("auth-changed", onAuthChanged);
    return () => window.removeEventListener("auth-changed", onAuthChanged);
  }, [pathname]);

  const links = [{ href: "/", label: "خانه", icon: Home }, { href: "/services", label: "خدمات", icon: Wrench }, { href: "/contact", label: "تماس", icon: Phone }];
  if (role === "Doctor") {
    links.push({ href: "/doctor/new", label: "ثبت درخواست", icon: ClipboardList });
    links.push({ href: "/doctor", label: "پنل دکتر", icon: UserRound });
  }
  if (role === "Admin") {
    links.push({ href: "/admin", label: "پنل ادمین", icon: UserRound });
    links.push({ href: "/admin/new", label: "ثبت از طرف دکتر", icon: ClipboardList });
  }

  const linkClass = (href) =>
    `relative flex items-center gap-2 transition 
    ${pathname === href ? "text-[#ff7900]" : "text-white/80 hover:text-white"}`;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${
        scrolled
          ? "backdrop-blur-xl bg-white/10 border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300
        ${scrolled ? "py-2 px-6" : "py-5 px-6"}`}
      >
        {/* لوگو */}
        <Link
          href="/"
          className="relative h-10 w-36 md:h-12 md:w-44"
        >
          <Image
            src="/logo.png"
            alt="Dandaano Service"
            fill
            className="object-contain"
            priority
          />
        </Link>

        {/* منو دسکتاپ */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;

            return (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                <Icon size={18} />
                {link.label}

                {/* underline animation */}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-[#ff7900] transition-all duration-300
                  ${active ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </Link>
            );
          })}

          {isLoggedIn ? (
            <LogoutButton />
          ) : (
            <Link
              href="/login"
              className="bg-[#ff7900] text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
            >
              ورود
            </Link>
          )}
        </nav>

        {/* دکمه موبایل */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* منو موبایل */}
      {mobileOpen && (
        <div className="md:hidden backdrop-blur-xl bg-[#07111f]/90 border-t border-white/10">
          <div className="flex flex-col gap-4 p-6">
            {links.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 text-lg ${
                    active ? "text-[#ff7900]" : "text-white/80"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon size={20} />
                  {link.label}
                </Link>
              );
            })}

            {isLoggedIn ? (
              <button
                type="button"
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-red-500 to-rose-500 py-3 font-semibold text-white shadow-[0_8px_24px_rgba(244,63,94,0.35)]"
                onClick={async () => {
                  await fetch("/api/auth/logout", { method: "POST" });
                  window.dispatchEvent(new Event("auth-changed"));
                  setMobileOpen(false);
                  window.location.href = "/login";
                }}
              >
                خروج
              </button>
            ) : (
              <Link
                href="/login"
                className="bg-[#ff7900] text-white text-center py-3 rounded-xl"
                onClick={() => setMobileOpen(false)}
              >
                ورود
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
