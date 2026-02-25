import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
      <header className="border-b border-slate-200/60 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Logo href="/" size={100} className="h-10 w-auto" />
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
            <Link href="/admin/login">Admin IT</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 flex-1 flex flex-col items-center justify-center py-16 max-w-2xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-3">
          Ticketing Assistenza
        </h1>
        <p className="text-lg text-slate-600 mb-10">
          Apri una richiesta di assistenza o consulta lo stato dei ticket della tua sede.
        </p>
        <Button asChild size="lg" className="text-lg px-10 py-6 h-auto rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <Link href="/login?redirect=/dashboard/nuovo">Apri richiesta di assistenza</Link>
        </Button>
        <p className="mt-6 text-sm text-muted-foreground">
          Verrai chiesto di accedere come utente (email) o per sede.
        </p>
      </main>
    </div>
  );
}
