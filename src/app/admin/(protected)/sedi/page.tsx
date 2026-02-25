import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function AdminSediPage() {
  const sedi = await prisma.location.findMany({
    orderBy: { nome: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestione Sedi</h1>
          <p className="text-muted-foreground">Aggiungi e modifica le sedi.</p>
        </div>
        <Button asChild>
          <Link href="/admin/sedi/nuova">Nuova sede</Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Elenco sedi</CardTitle>
          <CardDescription>Le sedi possono accedere con l&apos;email referente (dopo invito).</CardDescription>
        </CardHeader>
        <CardContent>
          {!sedi?.length ? (
            <p className="text-muted-foreground py-8 text-center">
              Nessuna sede.{" "}
              <Link href="/admin/sedi/nuova" className="underline font-medium">
                Aggiungi la prima sede
              </Link>
            </p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Referente</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Telefono</TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sedi.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.nome}</TableCell>
                      <TableCell>{s.nomeReferente ?? "—"}</TableCell>
                      <TableCell>{s.emailReferente}</TableCell>
                      <TableCell>{s.telefono ?? "—"}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/sedi/${s.id}`}>Modifica</Link>
                        </Button>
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
