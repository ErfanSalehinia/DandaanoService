import Link from "next/link";

export default function Home() {
  return (
    <main className="h-full text-white">

      {/* HERO */}
      <section className="min-h-[60vh] flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold mb-8 tracking-tight leading-tight">
            مرکز تخصصی تعمیرات تجهیزات دندانپزشکی <span className="text-[#ff7900]">Dandaano Service</span>
          </h1>
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">
            تیم ما با بیش از ۱۰ سال سابقه، دستگاه شما را مثل روز اول تحویل می‌دهد. سریع، مطمئن و با گارانتی.
          </p>

          <Link
            href="/repair-form"
            className="inline-block px-10 py-5 rounded-2xl bg-[#ff7900] text-white font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,121,0,0.4)]"
          >
            ثبت پذیرش تعمیر
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold mb-16 text-center">خدمات حرفه‌ای ما</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "تعمیر سخت‌افزار", desc: "عیب‌یابی تخصصی قطعات داخلی و بردهای الکترونیکی" },
            { title: "تعمیر نرم‌افزار", desc: "رفع باگ‌ها، بروزرسانی و نصب سیستم‌عامل" },
            { title: "سرویس دوره‌ای", desc: "پیشگیری از خرابی با سرویس‌های دوره‌ای حرفه‌ای" },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-white/5 hover:bg-white/10 backdrop-blur-lg border border-white/10 p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/20"
            >
              <div className="w-12 h-12 bg-[#ff7900]/20 rounded-xl mb-6 flex items-center justify-center text-[#ff7900] font-bold">
                0{i + 1}
              </div>

              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>

              <p className="text-white/60 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-white/5 to-transparent rounded-[2rem] p-12 border border-white/5">
          <h2 className="text-3xl font-bold mb-12 text-center">چرا ما را انتخاب کنید؟</h2>

          <div className="grid md:grid-cols-3 gap-12 text-center">
            {["۱۰+ سال تجربه", "پشتیبانی سریع", "ضمانت کیفیت"].map((item, i) => (
              <div key={i}>
                <div className="text-4xl font-black text-[#ff7900] mb-2">
                  {item === "۱۰+ سال تجربه" ? "10+" : "✓"}
                </div>

                <div className="text-lg font-medium">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
