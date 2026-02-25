import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { FormSede } from "../form-sede";

export default async function ModificaSedePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sede = await prisma.location.findUnique({ where: { id } });
  if (!sede) notFound();
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/sedi">← Sedi</Link>
        </Button>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Modifica sede</h1>
      <FormSede sede={sede} />
    </div>
  );
}
