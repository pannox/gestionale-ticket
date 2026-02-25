import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { TicketStato } from "@/types/database";

const STATI: TicketStato[] = [
  "Aperto",
  "Preso in carico",
  "Attesa ricambi",
  "Risolto",
];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const { stato, commenti_interni } = body as {
    stato?: TicketStato;
    commenti_interni?: string | null;
  };

  const updates: { stato?: TicketStato; commentiInterni?: string | null } = {};
  if (stato !== undefined && STATI.includes(stato)) updates.stato = stato;
  if (commenti_interni !== undefined)
    updates.commentiInterni = commenti_interni?.trim() || null;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "Nessun campo da aggiornare" },
      { status: 400 }
    );
  }

  const data = await prisma.ticket.update({
    where: { id },
    data: updates,
  });
  return NextResponse.json(data);
}
