"use client";

import { useRef } from "react";
import { Upload } from "lucide-react";

export default function UploadBox({ title, subtitle, accept, icon, files, setFiles, multiple = true }) {
  const inputRef = useRef(null);
  const Icon = icon;

  const onChange = (event) => {
    const selected = Array.from(event.target.files || []);
    setFiles(selected);
  };

  return (
    <div className="rounded-[28px] border border-dashed border-white/15 bg-white/[0.05] p-5 backdrop-blur-xl">
      <div className="mb-4 flex items-start gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-white/15 to-white/5 text-white shadow-inner">
          <Icon className="h-6 w-6" />
        </div>

        <div className="flex-1">
          <h4 className="text-base font-semibold text-white">{title}</h4>
          <p className="mt-1 text-sm text-white/55">{subtitle}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-sm text-white/60">
            {files.length > 0 ? `${files.length} فایل انتخاب شده` : "هنوز فایلی انتخاب نشده است"}
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ff7900] to-orange-400 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(255,121,0,0.28)] transition hover:scale-[1.02]"
          >
            <Upload className="h-4 w-4" />
            انتخاب فایل
          </button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={onChange}
          className="hidden"
        />

        {files.length > 0 && (
          <div className="mt-4 space-y-2">
            {files.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
              >
                <span className="truncate">{file.name}</span>
                <span className="text-xs text-white/40">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
