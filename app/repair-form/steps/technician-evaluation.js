import { Checklist, Input, SectionCard, Textarea } from "../components/form-ui";

const decisionOptions = [
  "قابل تعمیر است",
  "نیاز به تامین قطعه دارد",
  "نیاز به تایید هزینه توسط مشتری دارد",
  "تعمیر مقرون به صرفه نیست",
  "پیشنهاد تعویض دستگاه/قطعه ارائه شود",
];

export default function TechnicianEvaluation({ data, onFieldChange, onChecklistToggle }) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SectionCard title="ارزیابی فنی تکنسین" subtitle="این بخش پس از بررسی تخصصی تکمیل می شود.">
        <div className="grid grid-cols-1 gap-4">
          <Textarea label="علت واقعی خرابی" value={data.technicianCause} onChange={(v) => onFieldChange("technicianCause", v)} placeholder="نتیجه بررسی فنی..." rows={6} />
          <Input label="هزینه برآوردی تعمیر" value={data.estimatedCost} onChange={(v) => onFieldChange("estimatedCost", v)} placeholder="مثلا 12,500,000 ریال" />
          <Input label="زمان تحویل" value={data.estimatedDelivery} onChange={(v) => onFieldChange("estimatedDelivery", v)} placeholder="مثلا 3 روز کاری" />
        </div>
      </SectionCard>

      <SectionCard title="جمع بندی سرویس" subtitle="تصمیم نهایی پیشنهادی برای پرونده.">
        <Checklist
          options={decisionOptions}
          values={data.technicianDecisionChecks}
          onToggle={(label, checked) => onChecklistToggle("technicianDecisionChecks", label, checked)}
        />
      </SectionCard>
    </div>
  );
}
