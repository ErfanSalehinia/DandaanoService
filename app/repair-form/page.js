import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export default async function RepairFormLegacyPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (session.role === "Doctor") {
    redirect("/doctor/new");
  }

  redirect("/admin/new");
}
