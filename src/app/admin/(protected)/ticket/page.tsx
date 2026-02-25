import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { statoBadgeClass } from "@/lib/ticket-utils";
import { TicketActions } from "./ticket-actions";
import type { TicketStato } from "@/types/database";

const STATI: TicketStato[] = ["Aperto", "Preso in carico", "Attesa ricambi", "Risolto"];

export default async function AdminTicketPage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const { stato: filterStato } = await searchParams;
  const tickets = await prisma.ticket.findMany({
    where: filterStato && STATI.includes(filterStato as TicketStato) ? { stato: filterStato as TicketStato } : undefined,
    orderBy: { creatoIl: "desc" },
    include: { location: { select: { nome: true } }, category: { select: { nome: true } } },
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Gestione Ticket</h1>
        <p className="text-muted-foreground">Tutti i ticket. Cambia stato e aggiungi commenti interni.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Elenco ticket</CardTitle>
          <CardDescription>
            <a href="/admin/ticket" className={!filterStato ? "font-medium underline" : "underline"}>Tutti</a>
            {" · "}
            <a href="/admin/ticket?stato=Aperto" className={filterStato === "Aperto" ? "font-medium underline" : "underline"}>Aperto</a>
            {" · "}
            <a href="/admin/ticket?stato=Preso in carico" className={filterStato === "Preso in carico" ? "font-medium underline" : "underline"}>Preso in carico</a>
            {" · "}
            <a href="/admin/ticket?stato=Attesa ricambi" className={filterStato === "Attesa ricambi" ? "font-medium underline" : "underline"}>Attesa ricambi</a>
            {" · "}
            <a href="/admin/ticket?stato=Risolto" className={filterStato === "Risolto" ? "font-medium underline" : "underline"}>Risolto</a>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!tickets.length ? (
            <p className="text-muted-foreground py-8 text-center">Nessun ticket.</p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titolo</TableHead>
                    <TableHead>Sede</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Dipendente</TableHead>
                    <TableHead>Priorità</TableHead>
                    <TableHead>Stato</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead className="w-[140px]">Azioni</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tickets.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="font-medium max-w-[200px] truncate">{t.titolo}</TableCell>
                      <TableCell>{t.location.nome}</TableCell>
                      <TableCell>{t.category?.nome ?? "—"}</TableCell>
                      <TableCell>{t.nomeDipendente}</TableCell>
                      <TableCell>{t.priorita}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={statoBadgeClass(t.stato as TicketStato)}>{t.stato}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{new Date(t.creatoIl).toLocaleDateString("it-IT")}</TableCell>
                      <TableCell>
                        <TicketActions ticketId={t.id} stato={t.stato} commentiInterni={t.commentiInterni} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
