import { Input, SectionCard } from "../components/form-ui";

export default function ReceptionInfo({ data, onFieldChange }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCard title="مشخصات اولیه پذیرش" subtitle="اطلاعات شروع فرآیند ثبت دستگاه را وارد کنید.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Input
            label="شماره پیگیری"
            value={data.trackingNumber}
            onChange={(v) => onFieldChange("trackingNumber", v)}
            placeholder="پیشنهاد: DS-14050331-001"
          />
          <Input
            label="تاریخ پذیرش"
            type="date"
            value={data.receptionDate}
            onChange={(v) => onFieldChange("receptionDate", v)}
          />
          <Input label="نام کارشناس پذیرش" value={data.receiverName} onChange={(v) => onFieldChange("receiverName", v)} placeholder="نام و نام خانوادگی" />
          <Input label="نماینده فروش ارجاع‌دهنده" value={data.referralSales} onChange={(v) => onFieldChange("referralSales", v)} placeholder="در صورت وجود" />
        </div>
      </SectionCard>

      <SectionCard title="اطلاعات تماس سریع" subtitle="برای ارتباط داخلی و پیگیری سریع پرونده.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Input label="کد داخلی" value={data.internalCode} onChange={(v) => onFieldChange("internalCode", v)} placeholder="مثلا 204" />
          <Input label="بخش پذیرش" value={data.receptionDepartment} onChange={(v) => onFieldChange("receptionDepartment", v)} placeholder="مثلا خدمات پس از فروش" />
          <Input label="اولویت پرونده" value={data.casePriority} onChange={(v) => onFieldChange("casePriority", v)} placeholder="عادی / فوری" />
          <Input label="نحوه دریافت دستگاه" value={data.receiveMethod} onChange={(v) => onFieldChange("receiveMethod", v)} placeholder="حضوری / پیک / نماینده" />
        </div>
      </SectionCard>
    </div>
  );
}
