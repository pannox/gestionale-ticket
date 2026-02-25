"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Category } from "@prisma/client";

export function FormCategoria({ categoria }: { categoria?: Category | null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const nome = (formData.get("nome") as string).trim();
    if (!nome) {
      setError("Nome obbligatorio.");
      setLoading(false);
      return;
    }
    const url = categoria ? `/api/admin/categories/${categoria.id}` : "/api/admin/categories";
    const res = await fetch(url, {
      method: categoria ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome }),
    });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) {
      setError(data.error ?? "Errore durante il salvataggio.");
      return;
    }
    router.push("/admin/categorie");
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{categoria ? "Modifica categoria" : "Nuova categoria"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md bg-destructive/10 text-destructive text-sm p-3">{error}</div>
          )}
          <div className="space-y-2">
            <Label htmlFor="nome">Nome *</Label>
            <Input id="nome" name="nome" defaultValue={categoria?.nome} placeholder="Es. Hardware" required />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Salvataggio..." : categoria ? "Salva" : "Crea"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
