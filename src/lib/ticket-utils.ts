import type { TicketStato } from "@/types/database";

/** Variante Shadcn Badge per stato (Aperto=rosso, Preso in carico=blu, Attesa ricambi=giallo, Risolto=verde) */
export const STATO_VARIANT: Record<TicketStato, "default" | "secondary" | "destructive" | "outline"> = {
  Aperto: "destructive",
  "Preso in carico": "default",
  "Attesa ricambi": "secondary",
  Risolto: "outline",
};

export function statoBadgeVariant(
  stato: TicketStato
): "default" | "secondary" | "destructive" | "outline" {
  return STATO_VARIANT[stato] ?? "secondary";
}

/** Classi Tailwind per colori stato (rosso, blu, giallo, verde) */
export const STATO_CLASS: Record<TicketStato, string> = {
  Aperto: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-200 dark:border-red-800",
  "Preso in carico": "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-200 dark:border-blue-800",
  "Attesa ricambi": "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800",
  Risolto: "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800",
};

export function statoBadgeClass(stato: TicketStato): string {
  return STATO_CLASS[stato] ?? "";
}
