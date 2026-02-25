"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Location } from "@prisma/client";

export function FormSede({ sede }: { sede?: Location | null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      nome: (formData.get("nome") as string).trim(),
      email_referente: (formData.get("email_referente") as string).trim(),
      telefono: (formData.get("telefono") as string).trim() || null,
      nome_referente: (formData.get("nome_referente") as string).trim() || null,
      note: (formData.get("note") as string).trim() || null,
      credenziali: (formData.get("credenziali") as string).trim() || null,
      password_sede: (formData.get("password_sede") as string) || undefined,
    };

    const url = sede ? `/api/admin/locations/${sede.id}` : "/api/admin/locations";
    const res = await fetch(url, {
      method: sede ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Errore durante il salvataggio.");
      return;
    }
    router.push("/admin/sedi");
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{sede ? "Modifica sede" : "Dati sede"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md bg-destructive/10 text-destructive text-sm p-3">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="nome">Nome sede *</Label>
            <Input id="nome" name="nome" defaultValue={sede?.nome} placeholder="Es. Sede Roma" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email_referente">Email referente *</Label>
            <Input id="email_referente" name="email_referente" type="email" defaultValue={sede?.emailReferente} placeholder="referente@sede.it" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="nome_referente">Nome referente</Label>
            <Input id="nome_referente" name="nome_referente" defaultValue={sede?.nomeReferente ?? ""} placeholder="Mario Rossi" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="telefono">Telefono</Label>
            <Input id="telefono" name="telefono" type="tel" defaultValue={sede?.telefono ?? ""} placeholder="+39 06 1234567" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="note">Note</Label>
            <Textarea id="note" name="note" defaultValue={sede?.note ?? ""} placeholder="Note interne..." rows={2} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="credenziali">Credenziali (note)</Label>
            <Input id="credenziali" name="credenziali" defaultValue={sede?.credenziali ?? ""} placeholder="Eventuali riferimenti credenziali" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password_sede">{sede ? "Nuova password sede (lascia vuoto per non cambiare)" : "Password per accesso sede (opzionale)"}</Label>
            <Input id="password_sede" name="password_sede" type="password" placeholder={sede ? "••••••••" : "Min. 6 caratteri; puoi impostarla dopo"} minLength={6} />
          </div>
          <Button type="submit" disabled={loading}>{loading ? "Salvataggio..." : sede ? "Salva modifiche" : "Crea sede"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
