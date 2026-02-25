import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FormSede } from "../form-sede";

export default function NuovaSedePage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/sedi">← Sedi</Link>
        </Button>
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Nuova sede</h1>
      <FormSede />
    </div>
  );
}
