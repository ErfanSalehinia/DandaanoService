export default function ContactPage() {
  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl lg:p-12">
        <h1 className="mb-4 text-4xl font-bold text-white">تماس با ما</h1>
        <p className="mb-10 text-white/70">برای پیگیری فرم پذیرش، مشاوره تعمیرات یا هماهنگی ارسال دستگاه با ما در تماس باشید.</p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="mb-2 text-sm text-white/50">شماره تماس</p>
            <p className="text-lg font-semibold text-white">021-00000000</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
            <p className="mb-2 text-sm text-white/50">موبایل پشتیبانی</p>
            <p className="text-lg font-semibold text-white">0912-000-0000</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-5 md:col-span-2">
            <p className="mb-2 text-sm text-white/50">آدرس</p>
            <p className="text-lg font-semibold text-white">تهران، خیابان نمونه، پلاک 12، مرکز خدمات DANDAANO</p>
          </div>
        </div>
      </div>
    </main>
  );
}
