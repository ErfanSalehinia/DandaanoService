import { Checklist, SectionCard, Textarea } from "../components/form-ui";

const appearanceOptions = [
  "بدنه سالم است",
  "شکستگی در قطعات دیده می شود",
  "برچسب یا پلاک دستگاه مخدوش است",
  "آلودگی یا آثار مواد مصرفی دیده می شود",
  "کابل یا اتصالات ظاهرا آسیب دارند",
  "نیاز به مستندسازی تصویری بیشتر دارد",
];

export default function DeviceAppearance({ data, onFieldChange, onChecklistToggle }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCard title="بازرسی ظاهری دستگاه" subtitle="وضعیت بدنه و ظاهر فیزیکی دستگاه را ثبت کنید.">
        <div className="grid grid-cols-1 gap-4">
          <Textarea label="خط و خش / توضیحات" value={data.scratches} onChange={(v) => onFieldChange("scratches", v)} placeholder="وجود یا عدم وجود خط و خش" />
          <Textarea label="ضربه خوردگی / توضیحات" value={data.impacts} onChange={(v) => onFieldChange("impacts", v)} placeholder="وجود یا عدم وجود آثار ضربه" />
          <Textarea label="زنگ زدگی / توضیحات" value={data.corrosion} onChange={(v) => onFieldChange("corrosion", v)} placeholder="وجود یا عدم وجود آثار زنگ زدگی" />
          <Textarea label="توضیحات تکمیلی ظاهر" value={data.appearanceNotes} onChange={(v) => onFieldChange("appearanceNotes", v)} placeholder="سایر مشاهدات ظاهری" />
        </div>
      </SectionCard>

      <SectionCard title="چک لیست سریع وضعیت" subtitle="ثبت سریع مشاهدات ظاهری توسط پذیرش.">
        <Checklist
          options={appearanceOptions}
          values={data.appearanceChecks}
          onToggle={(label, checked) => onChecklistToggle("appearanceChecks", label, checked)}
        />
      </SectionCard>
    </div>
  );
}
