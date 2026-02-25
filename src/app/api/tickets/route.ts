import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getProfile } from "@/lib/auth";
import type { TicketPriorita } from "@/types/database";

export async function POST(request: Request) {
  try {
    const profile = await getProfile();
    if (!profile || profile.role !== "sede" || !profile.location_id) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
    }

    const body = await request.json();
    const {
      titolo,
      descrizione,
      priorita,
      nome_dipendente,
      ubicazione_postazione,
      id_sede,
      id_categoria,
    } = body as {
      titolo: string;
      descrizione: string;
      priorita: TicketPriorita;
      nome_dipendente: string;
      ubicazione_postazione?: string;
      id_sede: string;
      id_categoria?: string;
    };

    if (!titolo?.trim() || !descrizione?.trim() || !priorita || !nome_dipendente?.trim() || !id_sede) {
      return NextResponse.json(
        { error: "Campi obbligatori mancanti" },
        { status: 400 }
      );
    }

    if (id_sede !== profile.location_id) {
      return NextResponse.json({ error: "Non autorizzato per questa sede" }, { status: 403 });
    }

    const ticket = await prisma.ticket.create({
      data: {
        titolo: titolo.trim(),
        descrizione: descrizione.trim(),
        priorita,
        stato: "Aperto",
        nomeDipendente: nome_dipendente.trim(),
        ubicazionePostazione: ubicazione_postazione?.trim() || null,
        locationId: id_sede,
        categoryId: id_categoria || null,
      },
    });

    // Invio email in background (opzionale, solo se Resend configurato)
    fetch(`${process.env.NEXT_PUBLIC_APP_URL ?? request.url.replace(/\/api.*/, "")}/api/email/ticket-aperto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticketId: ticket.id }),
    }).catch((e) => console.error("Email send failed:", e));

    return NextResponse.json({
      id: ticket.id,
      titolo: ticket.titolo,
      priorita: ticket.priorita,
      stato: ticket.stato,
      nome_dipendente: ticket.nomeDipendente,
      id_sede: ticket.locationId,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Errore interno del server" },
      { status: 500 }
    );
  }
}
