import { Checklist, Input, SectionCard, Textarea } from "../components/form-ui";

const statementOptions = [
  "دستگاه قبلا تعمیر شده است",
  "دستگاه تا به حال تعمیر نشده است",
  "مشکل به صورت متناوب رخ می دهد",
  "دستگاه کاملا از کار افتاده است",
];

export default function CustomerStatement({ data, onFieldChange, onChecklistToggle }) {
  return (
    <div className="grid grid-cols-1 gap-5">
      <SectionCard title="اظهارات مشتری" subtitle="شرح مشکل از دید مشتری و سابقه بروز خرابی.">
        <div className="grid grid-cols-1 gap-4">
          <Textarea
            label="شرح خرابی از زبان مشتری"
            value={data.customerIssue}
            onChange={(v) => onFieldChange("customerIssue", v)}
            placeholder="به طور کامل توضیح دهید که دستگاه چه مشکلی دارد..."
            rows={6}
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Input label="زمان تقریبی بروز خرابی" value={data.issueStartedAt} onChange={(v) => onFieldChange("issueStartedAt", v)} placeholder="مثلا یک هفته پیش" />
            <Input label="آخرین زمان استفاده صحیح" value={data.lastHealthyUsage} onChange={(v) => onFieldChange("lastHealthyUsage", v)} placeholder="مثلا دیروز" />
          </div>

          <Checklist
            options={statementOptions}
            values={data.customerStatementChecks}
            onToggle={(label, checked) => onChecklistToggle("customerStatementChecks", label, checked)}
          />
        </div>
      </SectionCard>
    </div>
  );
}
