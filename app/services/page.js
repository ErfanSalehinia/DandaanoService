import { Card } from "../components/UI";

export default function ServicesPage() {
  const services = [
    { title: "تعمیر تخصصی یونیت", desc: "سرویس کامل و عیب‌یابی انواع یونیت‌های دندانپزشکی" },
    { title: "تعمیر اتوکلاو", desc: "رفع خطاهای نرم‌افزاری و سخت‌افزاری انواع اتوکلاو" },
    { title: "تعمیر هندپیس و توربین", desc: "تعویض بلبرینگ و سرویس تخصصی تجهیزات چرخشی" },
    { title: "خدمات ساکشن و کمپرسور", desc: "بهینه‌سازی و تعمیر موتور و سیستم‌های مکش" },
    { title: "تعمیر لایت کیور", desc: "رفع مشکلات نوردهی و تعویض باتری و برد" },
    { title: "کالیبراسیون تجهیزات", desc: "تنظیم دقیق پارامترهای عملکردی دستگاه‌ها" },
  ];

  return (
    <main className="relative z-10 p-8 lg:p-20 min-h-screen">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
          خدمات تخصصی <span className="text-[#ff7900]">DANDAANO Service</span>
        </h1>

        <p className="text-white/60 mb-16 max-w-2xl mx-auto">
          ما در مرکز تعمیرات دندانپزشکی DANDAANO Service، با استفاده از قطعات اصلی و تکنسین‌های مجرب، بهترین خدمات را ارائه می‌دهیم.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              title={service.title}
              description={service.desc}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
