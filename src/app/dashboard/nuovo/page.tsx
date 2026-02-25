import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FormNuovoTicket } from "./form-nuovo-ticket";

export default async function NuovoTicketPage() {
  const profile = await getProfile();
  if (!profile || profile.role !== "sede" || !profile.location_id) redirect("/login");

  const categories = await prisma.category.findMany({
    orderBy: { nome: "asc" },
    select: { id: true, nome: true },
  });

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-2">Nuovo ticket</h1>
      <p className="text-muted-foreground mb-6">
        Compila il form per segnalare un guasto. Riceverai una email di conferma.
      </p>
      <FormNuovoTicket
        categories={categories}
        idSede={profile.location_id}
      />
    </div>
  );
}
