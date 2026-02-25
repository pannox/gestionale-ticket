import { redirect } from "next/navigation";
import { getProfile, signOut as authSignOut } from "@/lib/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { Logo } from "@/components/logo";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getProfile();
  if (!profile) redirect("/login");

  if (profile.role === "admin") redirect("/admin/dashboard");

  const location = profile.location_id
    ? await prisma.location.findUnique({
        where: { id: profile.location_id },
        select: { nome: true },
      })
    : null;

  async function signOut() {
    "use server";
    await authSignOut();
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo href="/dashboard" size={36} className="h-9 w-auto" />
            <Link href="/dashboard" className="font-semibold text-slate-900 hidden sm:inline">
              Ticketing Assistenza
            </Link>
            <span className="text-sm text-muted-foreground">
              Sede: {location?.nome ?? "—"}
            </span>
          </div>
          <form action={signOut}>
            <Button type="submit" variant="ghost" size="sm">
              Esci
            </Button>
          </form>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
