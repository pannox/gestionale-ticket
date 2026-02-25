import { redirect } from "next/navigation";
import { getProfile } from "@/lib/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { statoBadgeClass } from "@/lib/ticket-utils";
import type { TicketStato } from "@/types/database";

export default async function DashboardSedePage() {
  const profile = await getProfile();
  if (!profile || profile.role !== "sede" || !profile.location_id) redirect("/login");

  const tickets = await prisma.ticket.findMany({
    where: { locationId: profile.location_id },
    orderBy: { creatoIl: "desc" },
    select: {
      id: true,
      titolo: true,
      priorita: true,
      stato: true,
      nomeDipendente: true,
      creatoIl: true,
      category: { select: { nome: true } },
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Sede</h1>
          <p className="text-muted-foreground">Crea e consulta i ticket della tua sede.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/nuovo">Nuovo ticket</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>I tuoi ticket</CardTitle>
          <CardDescription>Elenco dei ticket inviati dalla tua sede con stato aggiornato.</CardDescription>
        </CardHeader>
        <CardContent>
          {!tickets.length ? (
            <p className="text-muted-foreground py-8 text-center">
              Nessun ticket presente.{" "}
              <Link href="/dashboard/nuovo" className="underline font-medium">
                Crea il primo ticket
              </Link>
            </p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titolo</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Dipendente</TableHead>
                    <TableHead>Priorità</TableHead>
                    <TableHead>Stato</TableHead>
                    <TableHead>Data</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tickets.map((t) => (
                    <TableRow key={t.id}>
                      <TableCell className="font-medium">
                        <Link href={`/dashboard/ticket/${t.id}`} className="hover:underline">
                          {t.titolo}
                        </Link>
                      </TableCell>
                      <TableCell>{t.category?.nome ?? "—"}</TableCell>
                      <TableCell>{t.nomeDipendente}</TableCell>
                      <TableCell>{t.priorita}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={statoBadgeClass(t.stato as TicketStato)}>{t.stato}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(t.creatoIl).toLocaleDateString("it-IT")}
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
