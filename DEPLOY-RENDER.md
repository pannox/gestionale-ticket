# Pubblicare il sito su Render

Guida passo-passo per rendere il gestionale ticket accessibile da internet su [Render](https://render.com).

---

## 1. Prepara il codice su GitHub

1. Se non l’hai già fatto, crea un repository su [GitHub](https://github.com/new).
2. Assicurati che il progetto da pubblicare sia nella cartella **`gestionale-ticket`** (quella con `package.json`, `prisma/`, `src/`).
   - Se il repo contiene solo questa cartella, la **Root Directory** su Render sarà vuota (`.`).
   - Se il repo è la cartella superiore (es. "GESTIONALE TICKET") e dentro c’è `gestionale-ticket/`, su Render imposterai **Root Directory**: `gestionale-ticket`.
3. Fai push del codice:
   ```bash
   cd gestionale-ticket
   git init
   git add .
   git commit -m "Deploy su Render"
   git branch -M main
   git remote add origin https://github.com/TUO-USERNAME/TUO-REPO.git
   git push -u origin main
   ```

---

## 2. Crea un account Render

1. Vai su [render.com](https://render.com) e registrati (puoi usare “Sign in with GitHub”).
2. Autorizza Render ad accedere ai repository GitHub.

---

## 3. Crea il Web Service

1. Dal **Dashboard** di Render clicca **New** → **Web Service**.
2. Collega il repository GitHub: se non lo vedi, clicca **Configure account** e autorizza il repo.
3. Seleziona il repository del progetto.
4. Compila così:
   - **Name**: `gestionale-ticket` (o un nome a piacere).
   - **Region**: scegli la più vicina (es. Frankfurt).
   - **Root Directory**:  
     - Lascia vuoto se il repo è già la cartella `gestionale-ticket`.  
     - Scrivi `gestionale-ticket` se il repo è la cartella padre.
   - **Runtime**: **Node**.
   - **Build Command**:
     ```bash
     npx prisma generate && npm run build
     ```
   - **Start Command**:
     ```bash
     npm run start:render
     ```
     (esegue le migrazioni del database e poi avvia l’app.)
   - **Instance Type**: Free (o a pagamento se preferisci).

---

## 4. Aggiungi il disco per SQLite

Senza un disco persistente il database SQLite verrebbe cancellato a ogni deploy.

1. Nella stessa pagina del Web Service, scorri fino a **Disk**.
2. Clicca **Add Disk**.
3. Imposta:
   - **Name**: `ticket-data`
   - **Mount Path**: `/data`
   - **Size**: 1 GB (basta per iniziare).
4. Salva.

---

## 5. Variabili d’ambiente

Sempre nella pagina del Web Service, vai in **Environment** e aggiungi:

| Chiave | Valore | Obbligatorio |
|--------|--------|--------------|
| `DATABASE_URL` | `file:/data/prod.db` | Sì |
| `AUTH_SECRET` | Una stringa casuale lunga (vedi sotto) | Sì |
| `AUTH_URL` | L’URL pubblico del sito (es. `https://gestionale-ticket.onrender.com`) | Consigliato |
| `NEXT_PUBLIC_APP_URL` | Stesso URL (es. `https://gestionale-ticket.onrender.com`) | Consigliato |

**Generare AUTH_SECRET** (da terminale):

- **Windows (PowerShell)**:
  ```powershell
  [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }) -as [byte[]])
  ```
- **Mac/Linux**:
  ```bash
  openssl rand -base64 32
  ```

Copia il risultato e incollalo come valore di `AUTH_SECRET` (senza spazi).

**Nota**: dopo il primo deploy Render ti mostrerà l’URL del tipo `https://gestionale-ticket.onrender.com`. Aggiorna allora `AUTH_URL` e `NEXT_PUBLIC_APP_URL` con quell’URL e fai un nuovo deploy (redeploy).

**Opzionali – primo admin (consigliato):**

Per creare subito un utente admin e le categorie predefinite, imposta anche:

- `SEED_ADMIN_EMAIL` – email dell’admin (es. `admin@tuaazienda.it`)
- `SEED_ADMIN_PASSWORD` – password dell’admin (scegli una password sicura)

Poi nella pagina del Web Service vai in **Settings** → **Release Command** e imposta:

```bash
npm run db:seed
```

Render eseguirà lo seed dopo ogni deploy. Lo script usa `upsert`, quindi è sicuro ripeterlo (non duplica dati). Le sedi andranno create dopo il primo accesso dall’area admin.

**Opzionali (per le email):**

- `RESEND_API_KEY` – chiave API Resend
- `EMAIL_FROM` – indirizzo mittente
- `EMAIL_IT` – indirizzo del reparto IT

Senza queste variabili l’app funziona, ma non invierà email.

---

## 6. Deploy

1. Clicca **Create Web Service**.
2. Render avvierà build e deploy. La prima volta può richiedere alcuni minuti.
3. Alla fine vedrai l’URL del tipo:  
   `https://gestionale-ticket.onrender.com`
4. Apri quel link: dovresti vedere la homepage del gestionale.

---

## 7. Dopo il primo deploy

1. Vai in **Environment** e imposta (se non l’hai già fatto):
   - `AUTH_URL` = `https://TUO-SERVIZIO.onrender.com`
   - `NEXT_PUBLIC_APP_URL` = `https://TUO-SERVIZIO.onrender.com`
2. Salva e, dalla scheda **Manual Deploy**, clicca **Deploy latest commit** per riavviare con le variabili aggiornate.

---

## 8. Primo utilizzo (admin e sedi)

- Se hai impostato **Release Command** `npm run db:seed` e le variabili `SEED_ADMIN_EMAIL` e `SEED_ADMIN_PASSWORD`, dopo il primo deploy avrai un utente admin e le categorie (Hardware, Software, Rete).
- Accedi all’area admin da **Admin IT** nella homepage (in alto a destra) con quell’email e password.
- Le **sedi** si creano dall’area admin (Dashboard → Sedi). Dopo aver creato una sede e impostato la password sede, le sedi potranno accedere dal login “Sede”.

---

## Riepilogo comandi Render

| Campo | Valore |
|--------|--------|
| Build Command | `npx prisma generate && npm run build` |
| Start Command | `npm run start:render` |
| Disk Mount | `/data` |
| `DATABASE_URL` | `file:/data/prod.db` |

---

## Problemi comuni

- **Errore al avvio / database**: controlla che il **Disk** sia aggiunto e che `DATABASE_URL` sia esattamente `file:/data/prod.db`.
- **Redirect / sessione non funziona**: imposta `AUTH_URL` e `NEXT_PUBLIC_APP_URL` con l’URL reale del servizio (con `https://`).
- **Free tier si “addormenta”**: dopo circa 15 min senza visite il servizio free si sospende; la prima richiesta successiva può richiedere 30–60 secondi (cold start).

Se vuoi, nel prossimo passo possiamo aggiungere lo **seed** per creare il primo admin e la prima sede direttamente al deploy.
