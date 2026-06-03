import { Checklist, SectionCard } from "../components/form-ui";

const confirmOptions = [
  "تایید شد و دستور تعمیر صادر گردید",
  "تایید نشد و دستگاه عودت داده شود",
  "هزینه اولیه به مشتری اعلام شد",
  "شرایط خدمات و SLA مطالعه و پذیرفته شد",
];

export default function Confirmation({ data, onChecklistToggle }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCard title="تایید مشتری" subtitle="وضعیت نهایی تصمیم مشتری برای ادامه فرآیند.">
        <Checklist
          options={confirmOptions}
          values={data.confirmationChecks}
          onToggle={(label, checked) => onChecklistToggle("confirmationChecks", label, checked)}
        />
      </SectionCard>

      <SectionCard title="بیانیه پذیرش" subtitle="متن خلاصه تایید اطلاعات.">
        <div className="rounded-2xl border border-white/10 bg-black/10 p-4 text-sm leading-8 text-white/70">
          با ثبت این فرم، مشتری و واحد پذیرش تایید می کنند که اطلاعات درج شده تا این مرحله صحیح
          بوده و فرآیند بررسی، اعلام هزینه، زمان تحویل و شرایط خدمات بر اساس ضوابط مجموعه انجام خواهد شد.
        </div>
      </SectionCard>
    </div>
  );
}
