export type TicketPriorita = "Bassa" | "Media" | "Alta" | "Critica";
export type TicketStato =
  | "Aperto"
  | "Preso in carico"
  | "Attesa ricambi"
  | "Risolto";

export interface Location {
  id: string;
  nome: string;
  email_referente: string;
  telefono: string | null;
  nome_referente: string | null;
  note: string | null;
  credenziali: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  nome: string;
  created_at: string;
}

export interface Ticket {
  id: string;
  titolo: string;
  descrizione: string;
  priorita: TicketPriorita;
  stato: TicketStato;
  nome_dipendente: string;
  id_sede: string;
  id_categoria: string | null;
  commenti_interni: string | null;
  creato_il: string;
  updated_at: string;
  locations?: Location | null;
  categories?: Category | null;
}

export interface Profile {
  id: string;
  role: "admin" | "sede";
  location_id: string | null;
  created_at: string;
  updated_at: string;
}
