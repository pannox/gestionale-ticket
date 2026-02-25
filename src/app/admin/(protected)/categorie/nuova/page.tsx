import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FormCategoria } from "../form-categoria";

export default function NuovaCategoriaPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/categorie">← Categorie</Link>
        </Button>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Nuova categoria</h1>
      <FormCategoria />
    </div>
  );
}
