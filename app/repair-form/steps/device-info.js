import { GlassSelect, Input, SectionCard, Textarea } from "../components/form-ui";

const deviceOptions = ["یونیت", "اتوکلاو", "ایکس ری", "لایت کیور", "ساکشن", "کمپرسور", "سایر"];

export default function DeviceInfo({ data, onFieldChange }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCard title="مشخصات فنی دستگاه" subtitle="اطلاعات اصلی دستگاه برای شناسایی دقیق.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <GlassSelect label="نوع دستگاه" options={deviceOptions} value={data.deviceType} onChange={(v) => onFieldChange("deviceType", v)} />

          {data.deviceType === "سایر" && (
            <Input label="نام دستگاه" value={data.deviceTypeOther} onChange={(v) => onFieldChange("deviceTypeOther", v)} placeholder="نوع دستگاه را وارد کنید" />
          )}

          <Input label="برند" value={data.brand} onChange={(v) => onFieldChange("brand", v)} placeholder="مثلا NSK" />
          <Input label="مدل" value={data.model} onChange={(v) => onFieldChange("model", v)} placeholder="Model / Series" />
          <Input label="شماره سریال" value={data.serialNumber} onChange={(v) => onFieldChange("serialNumber", v)} placeholder="Serial Number" />

          <div className="lg:col-span-2">
            <Textarea label="متعلقات همراه" value={data.accessories} onChange={(v) => onFieldChange("accessories", v)} placeholder="کابل، پدال، هندپیس، آداپتور و ..." rows={5} />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="وضعیت تحویل" subtitle="جزئیات تکمیلی مرتبط با نحوه ورود دستگاه.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Input label="وضعیت بسته بندی" value={data.packageCondition} onChange={(v) => onFieldChange("packageCondition", v)} placeholder="مناسب / نامناسب" />
          <Input label="تعداد اقلام همراه" value={data.itemsCount} onChange={(v) => onFieldChange("itemsCount", v)} placeholder="مثلا 3" />
          <Input label="رمز یا قفل احتمالی" value={data.lockCode} onChange={(v) => onFieldChange("lockCode", v)} placeholder="در صورت وجود" />
          <Input label="ولتاژ / مشخصه برق" value={data.voltageSpec} onChange={(v) => onFieldChange("voltageSpec", v)} placeholder="در صورت نیاز" />
        </div>
      </SectionCard>
    </div>
  );
}
