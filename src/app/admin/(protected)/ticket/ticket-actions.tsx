"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { TicketStato } from "@/types/database";

const STATI: TicketStato[] = ["Aperto", "Preso in carico", "Attesa ricambi", "Risolto"];

export function TicketActions({ ticketId, stato, commentiInterni }: { ticketId: string; stato: string; commentiInterni: string | null }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statoVal, setStatoVal] = useState(stato);
  const [commenti, setCommenti] = useState(commentiInterni ?? "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(`/api/admin/tickets/${ticketId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stato: statoVal, commenti_interni: commenti.trim() || null }),
    });
    setLoading(false);
    if (res.ok) {
      setOpen(false);
      router.refresh();
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Gestisci</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Aggiorna ticket</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Stato</Label>
            <Select value={statoVal} onValueChange={(v) => setStatoVal(v as TicketStato)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {STATI.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Commenti interni</Label>
            <Textarea value={commenti} onChange={(e) => setCommenti(e.target.value)} placeholder="Note per il coordinamento IT..." rows={4} />
          </div>
          <Button type="submit" disabled={loading}>{loading ? "Salvataggio..." : "Salva"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
