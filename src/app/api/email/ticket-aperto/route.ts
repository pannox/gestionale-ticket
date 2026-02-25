import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";

const EMAIL_FROM = process.env.EMAIL_FROM ?? "Ticketing <onboarding@resend.dev>";
const EMAIL_IT = process.env.EMAIL_IT ?? "it@azienda.it";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("RESEND_API_KEY non configurato, skip email");
    return NextResponse.json({ ok: true });
  }
  const resend = new Resend(apiKey);

  try {
    const { ticketId } = (await request.json()) as { ticketId: string };
    if (!ticketId) {
      return NextResponse.json({ error: "ticketId richiesto" }, { status: 400 });
    }

    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
      include: {
        location: { select: { nome: true, emailReferente: true } },
        category: { select: { nome: true } },
      },
    });

    if (!ticket) {
      return NextResponse.json({ error: "Ticket non trovato" }, { status: 404 });
    }

    const emailSede = ticket.location.emailReferente;
    const nomeSede = ticket.location.nome;
    const dataOra = new Date(ticket.creatoIl).toLocaleString("it-IT");
    const categoria = ticket.category?.nome ?? "—";

    if (emailSede) {
      await resend.emails.send({
        from: EMAIL_FROM,
        to: emailSede,
        subject: `[Ticket #${ticketId.slice(0, 8)}] Conferma apertura ticket`,
        html: `
          <h2>Ticket registrato</h2>
          <p>La sede <strong>${nomeSede}</strong> ha aperto il seguente ticket.</p>
          <ul>
            <li><strong>Titolo:</strong> ${ticket.titolo}</li>
            <li><strong>Categoria:</strong> ${categoria}</li>
            <li><strong>Priorità:</strong> ${ticket.priorita}</li>
            <li><strong>Dipendente:</strong> ${ticket.nomeDipendente}</li>
            ${ticket.ubicazionePostazione ? `<li><strong>Ubicazione postazione/apparato:</strong> ${ticket.ubicazionePostazione}</li>` : ""}
            <li><strong>Data/ora:</strong> ${dataOra}</li>
          </ul>
          <p><strong>Descrizione:</strong></p>
          <p>${ticket.descrizione}</p>
          <p>Il reparto IT prenderà in carico il ticket al più presto. Potrai consultare lo stato dalla dashboard.</p>
        `,
      });
    }

    await resend.emails.send({
      from: EMAIL_FROM,
      to: EMAIL_IT,
      subject: `[Nuovo ticket] ${ticket.titolo} - ${nomeSede}`,
      html: `
        <h2>Nuovo ticket di assistenza</h2>
        <p><strong>Sede:</strong> ${nomeSede}</p>
        <ul>
          <li><strong>ID:</strong> ${ticket.id}</li>
          <li><strong>Titolo:</strong> ${ticket.titolo}</li>
          <li><strong>Categoria:</strong> ${categoria}</li>
          <li><strong>Priorità:</strong> ${ticket.priorita}</li>
          <li><strong>Dipendente:</strong> ${ticket.nomeDipendente}</li>
          ${ticket.ubicazionePostazione ? `<li><strong>Ubicazione postazione/apparato:</strong> ${ticket.ubicazionePostazione}</li>` : ""}
          <li><strong>Data/ora:</strong> ${dataOra}</li>
        </ul>
        <p><strong>Descrizione:</strong></p>
        <p>${ticket.descrizione}</p>
        <p>Accedi alla dashboard Admin IT per prendere in carico il ticket.</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Invio email ticket-aperto:", err);
    return NextResponse.json(
      { error: "Errore invio email" },
      { status: 500 }
    );
  }
}
