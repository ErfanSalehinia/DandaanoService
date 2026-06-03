import {
  Upload,
  CheckCircle2,
  FileText,
  User,
  ShieldCheck,
  Wrench,
  ClipboardList,
  PackageSearch,
} from "lucide-react";

export const steps = [
  { id: 1, title: "اطلاعات پذیرش", icon: ClipboardList },
  { id: 2, title: "اطلاعات مشتری", icon: User },
  { id: 3, title: "مشخصات دستگاه", icon: PackageSearch },
  { id: 4, title: "شرح خرابی", icon: FileText },
  { id: 5, title: "وضعیت ظاهری", icon: ShieldCheck },
  { id: 6, title: "مستندات", icon: Upload },
  { id: 7, title: "ارزیابی تکنسین", icon: Wrench },
  { id: 8, title: "تأیید نهایی", icon: CheckCircle2 },
];

export const emptyFormData = {
  trackingNumber: "DS-",
  status: "در حال بررسی",
  receptionDate: "",
  receiverName: "",
  referralSales: "",
  internalCode: "",
  receptionDepartment: "",
  casePriority: "",
  receiveMethod: "",

  dentistName: "",
  clinicName: "",
  mobile: "",
  phone: "",
  address: "",
  deliveryPerson: "",
  relationToClinic: "",
  customerCode: "",
  cityProvince: "",

  deviceType: "",
  deviceTypeOther: "",
  brand: "",
  model: "",
  serialNumber: "",
  accessories: "",
  packageCondition: "",
  itemsCount: "",
  lockCode: "",
  voltageSpec: "",

  customerIssue: "",
  issueStartedAt: "",
  lastHealthyUsage: "",
  customerStatementChecks: [],

  scratches: "",
  impacts: "",
  corrosion: "",
  appearanceNotes: "",
  appearanceChecks: [],

  technicianCause: "",
  estimatedCost: "",
  estimatedDelivery: "",
  technicianDecisionChecks: [],

  confirmationChecks: [],
};
