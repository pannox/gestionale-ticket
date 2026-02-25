import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function AdminCategoriePage() {
  const categorie = await prisma.category.findMany({ orderBy: { nome: "asc" } });
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestione Categorie</h1>
          <p className="text-muted-foreground">Categorie per i ticket (es. Hardware, Software, Rete).</p>
        </div>
        <Button asChild>
          <Link href="/admin/categorie/nuova">Nuova categoria</Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Elenco categorie</CardTitle>
          <CardDescription>Le categorie sono usate nel form di creazione ticket.</CardDescription>
        </CardHeader>
        <CardContent>
          {!categorie.length ? (
            <p className="text-muted-foreground py-8 text-center">
              Nessuna categoria. <Link href="/admin/categorie/nuova" className="underline font-medium">Aggiungi la prima</Link>
            </p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categorie.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{c.nome}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/admin/categorie/${c.id}`}>Modifica</Link>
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
