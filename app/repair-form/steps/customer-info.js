import { Input, SectionCard, Textarea } from "../components/form-ui";

export default function CustomerInfo({ data, onFieldChange, lockDoctorIdentity = false }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCard title="اطلاعات مشتری" subtitle="مشخصات پزشک یا مجموعه درمانی را ثبت کنید.">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Input label="نام دندانپزشک" value={data.dentistName} onChange={(v) => onFieldChange("dentistName", v)} placeholder="مثلا دکتر محمدی" disabled={lockDoctorIdentity} />
          <Input label="نام کلینیک" value={data.clinicName} onChange={(v) => onFieldChange("clinicName", v)} placeholder="نام مرکز درمانی" />
          <Input label="شماره موبایل" value={data.mobile} onChange={(v) => onFieldChange("mobile", v)} placeholder="09xxxxxxxxx" disabled={lockDoctorIdentity} />
          <Input label="شماره تماس ثابت" value={data.phone} onChange={(v) => onFieldChange("phone", v)} placeholder="021xxxxxxx" />
          <div className="lg:col-span-2">
            <Textarea label="آدرس کامل" value={data.address} onChange={(v) => onFieldChange("address", v)} placeholder="آدرس کامل کلینیک یا مطب" rows={5} />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="شناسه های تکمیلی" subtitle="برای پرونده های سازمانی یا چندشعبه ای.">
        <div className="grid grid-cols-1 gap-4">
          <Input label="شخص تحویل دهنده دستگاه" value={data.deliveryPerson} onChange={(v) => onFieldChange("deliveryPerson", v)} placeholder="نام تحویل دهنده" />
          <Input label="سمت / نسبت با کلینیک" value={data.relationToClinic} onChange={(v) => onFieldChange("relationToClinic", v)} placeholder="مدیر داخلی، دستیار، تکنسین..." />
          <Input label="کد مشتری" value={data.customerCode} onChange={(v) => onFieldChange("customerCode", v)} placeholder="در صورت وجود" />
          <Input label="شهر / استان" value={data.cityProvince} onChange={(v) => onFieldChange("cityProvince", v)} placeholder="مثلا تهران" />
        </div>
      </SectionCard>
    </div>
  );
}
