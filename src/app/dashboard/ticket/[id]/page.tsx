import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { getProfile } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { statoBadgeClass } from "@/lib/ticket-utils";
import type { TicketStato } from "@/types/database";

export default async function DettaglioTicketSedePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = await getProfile();
  if (!profile || profile.role !== "sede" || !profile.location_id) redirect("/login");

  const ticket = await prisma.ticket.findFirst({
    where: { id, locationId: profile.location_id },
    include: { category: { select: { nome: true } } },
  });

  if (!ticket) notFound();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard">← Indietro</Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-xl">{ticket.titolo}</CardTitle>
            <Badge variant="outline" className={statoBadgeClass(ticket.stato as TicketStato)}>
              {ticket.stato}
            </Badge>
            <Badge variant="secondary">{ticket.priorita}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Categoria: {ticket.category?.nome ?? "—"} · Creato il{" "}
            {new Date(ticket.creatoIl).toLocaleString("it-IT")}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Dipendente</p>
            <p>{ticket.nomeDipendente}</p>
          </div>
          {ticket.ubicazionePostazione && (
            <div>
              <p className="text-sm font-medium text-muted-foreground">Ubicazione postazione / apparato</p>
              <p>{ticket.ubicazionePostazione}</p>
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-muted-foreground">Descrizione</p>
            <p className="whitespace-pre-wrap">{ticket.descrizione}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
