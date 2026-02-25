"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { TicketPriorita } from "@/types/database";

const PRIORITA: TicketPriorita[] = ["Bassa", "Media", "Alta", "Critica"];

type Category = { id: string; nome: string };

export function FormNuovoTicket({
  categories,
  idSede,
}: {
  categories: Category[];
  idSede: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [id_categoria, setIdCategoria] = useState<string>("");
  const [priorita, setPriorita] = useState<string>("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (!priorita) {
      setError("Seleziona una priorità.");
      return;
    }
    setLoading(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const titolo = formData.get("titolo") as string;
    const descrizione = formData.get("descrizione") as string;
    const nome_dipendente = formData.get("nome_dipendente") as string;
    const ubicazione_postazione = (formData.get("ubicazione_postazione") as string)?.trim() || undefined;

    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titolo,
        descrizione,
        priorita: priorita as TicketPriorita,
        nome_dipendente,
        ubicazione_postazione,
        id_sede: idSede,
        id_categoria: id_categoria || undefined,
      }),
    });

    const data = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Errore durante la creazione del ticket.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dettagli ticket</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-md bg-destructive/10 text-destructive text-sm p-3">
              {error}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="id_categoria">Categoria</Label>
            <Select name="id_categoria" value={id_categoria} onValueChange={setIdCategoria}>
              <SelectTrigger id="id_categoria" className="w-full">
                <SelectValue placeholder="Seleziona categoria" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="titolo">Titolo</Label>
            <Input
              id="titolo"
              name="titolo"
              placeholder="Breve descrizione del problema"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="descrizione">Descrizione</Label>
            <Textarea
              id="descrizione"
              name="descrizione"
              placeholder="Descrivi il guasto in dettaglio..."
              rows={4}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="priorita">Priorità</Label>
            <Select name="priorita" value={priorita} onValueChange={setPriorita} required>
              <SelectTrigger id="priorita" className="w-full">
                <SelectValue placeholder="Seleziona priorità" />
              </SelectTrigger>
              <SelectContent>
                {PRIORITA.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="ubicazione_postazione">Ubicazione postazione di lavoro o apparato</Label>
            <Input
              id="ubicazione_postazione"
              name="ubicazione_postazione"
              placeholder="Es. Ufficio 3, piano 2 / PC reception / Stampante sala riunioni"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="nome_dipendente">Nome dipendente che segnala</Label>
            <Input
              id="nome_dipendente"
              name="nome_dipendente"
              placeholder="Mario Rossi"
              required
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Invio in corso..." : "Invia ticket"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
