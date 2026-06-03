"use client";

import { useEffect, useRef, useState } from "react";

export function SectionCard({ title, subtitle, children }) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-white/55">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function Label({ children }) {
  return <label className="mb-2 block text-sm font-medium text-white/80">{children}</label>;
}

export function Input({ label, value, onChange, placeholder = "", type = "text", disabled = false }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none backdrop-blur-xl transition focus:border-orange-300/60 focus:bg-white/12 disabled:cursor-not-allowed disabled:opacity-70"
      />
    </div>
  );
}

export function Textarea({ label, value, onChange, placeholder = "", rows = 4 }) {
  return (
    <div>
      <Label>{label}</Label>
      <textarea
        rows={rows}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none backdrop-blur-xl transition focus:border-orange-300/60 focus:bg-white/12"
      />
    </div>
  );
}

export function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/85 transition hover:bg-white/10">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-[#ff7900]"
      />
      <span>{label}</span>
    </label>
  );
}

export function Checklist({ options, values, onToggle }) {
  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
      {options.map((label) => (
        <Checkbox
          key={label}
          label={label}
          checked={values.includes(label)}
          onChange={(checked) => onToggle(label, checked)}
        />
      ))}
    </div>
  );
}

export function GlassSelect({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClick(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative flex flex-col gap-2" ref={ref}>
      <Label>{label}</Label>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl px-4 py-3 text-white shadow-lg flex justify-between items-center transition hover:bg-black/50"
      >
        <span>{value || "انتخاب کنید"}</span>
        <span className={`transition ${open ? "rotate-180" : ""}`}>▼</span>
      </button>

      {open && (
        <div className="absolute top-full mt-2 w-full z-50 rounded-2xl border border-white/20 bg-black/50 backdrop-blur-2xl shadow-xl overflow-hidden">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className="block w-full px-4 py-3 text-right text-white cursor-pointer hover:bg-white/20 transition"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
