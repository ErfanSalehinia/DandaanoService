import RepairRequestForm from "@/app/components/RepairRequestForm";

export default function AdminNewRequestPage() {
  return (
    <main className="relative z-10 min-h-screen px-6 py-24 lg:px-20">
      <h1 className="mb-8 text-3xl font-bold text-white">ثبت درخواست از طرف دکتر</h1>
      <RepairRequestForm mode="admin" />
    </main>
  );
}
