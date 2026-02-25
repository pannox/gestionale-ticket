import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { FormCategoria } from "../form-categoria";

export default async function ModificaCategoriaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const categoria = await prisma.category.findUnique({ where: { id } });
  if (!categoria) notFound();
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/categorie">← Categorie</Link>
        </Button>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Modifica categoria</h1>
      <FormCategoria categoria={categoria} />
    </div>
  );
}
