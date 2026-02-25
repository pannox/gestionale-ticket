import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  const [countSedi, countCategorie, countTicket, countAperti] = await Promise.all([
    prisma.location.count(),
    prisma.category.count(),
    prisma.ticket.count(),
    prisma.ticket.count({ where: { stato: "Aperto" } }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin IT</h1>
        <p className="text-muted-foreground">Gestione sedi, categorie e ticket.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Sedi</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{countSedi}</p>
            <Button variant="link" className="p-0 h-auto" asChild>
              <Link href="/admin/sedi">Gestisci sedi</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Categorie</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{countCategorie}</p>
            <Button variant="link" className="p-0 h-auto" asChild>
              <Link href="/admin/categorie">Gestisci categorie</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ticket totali</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{countTicket}</p>
            <Button variant="link" className="p-0 h-auto" asChild>
              <Link href="/admin/ticket">Vedi tutti</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Ticket aperti</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">{countAperti}</p>
            <Button variant="link" className="p-0 h-auto" asChild>
              <Link href="/admin/ticket?stato=Aperto">Vedi aperti</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
