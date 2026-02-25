import { redirect } from "next/navigation";
import { getProfile, signOut as authSignOut } from "@/lib/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getProfile();
  if (!profile) redirect("/admin/login");
  if (profile.role !== "admin") redirect("/dashboard");

  async function signOut() {
    "use server";
    await authSignOut();
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <nav className="flex items-center gap-6">
            <Logo href="/admin/dashboard" size={36} className="h-9 w-auto" />
            <Link href="/admin/dashboard" className="font-semibold text-slate-900 hidden sm:inline">
              Admin IT
            </Link>
            <Link href="/admin/sedi" className="text-sm text-muted-foreground hover:text-foreground">
              Sedi
            </Link>
            <Link href="/admin/categorie" className="text-sm text-muted-foreground hover:text-foreground">
              Categorie
            </Link>
            <Link href="/admin/ticket" className="text-sm text-muted-foreground hover:text-foreground">
              Ticket
            </Link>
          </nav>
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
