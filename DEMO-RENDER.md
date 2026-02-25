# Demo su Render (piano free, senza database persistente)

Configurazione per mostrare il sito al cliente. I dati si resettano quando il servizio va in pausa (dopo ~15 min di inattività), ma a ogni avvio vengono ricreati admin e sede demo.

---

## 1. Render – Nuovo Web Service

1. Vai su [render.com](https://render.com) → **New** → **Web Service**.
2. Collega il repo **pannox/gestionale-ticket**.
3. **Root Directory**: lascia vuoto.

---

## 2. Build e avvio

- **Build Command**: `npx prisma generate && npm run build`
- **Start Command**: `npm run start:demo`

**Non** aggiungere nessun Disk.

---

## 3. Variabili d’ambiente (Environment)

Aggiungi solo queste:

| Key | Value |
|-----|--------|
| `DATABASE_URL` | `file:./prisma/demo.db` |
| `AUTH_SECRET` | *(genera con PowerShell sotto)* |
| `AUTH_URL` | *(dopo il primo deploy: l’URL che ti dà Render, es. https://gestionale-ticket-xxx.onrender.com)* |
| `NEXT_PUBLIC_APP_URL` | *(stesso URL di sopra)* |

**Generare AUTH_SECRET** (PowerShell):

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }) -as [byte[]])
```

Copia il risultato e incollalo come valore di `AUTH_SECRET`.

Dopo il primo deploy, prendi l’URL del servizio (es. `https://gestionale-ticket-xxxx.onrender.com`) e imposta `AUTH_URL` e `NEXT_PUBLIC_APP_URL` con quell’URL, poi salva (Render farà un redeploy).

---

## 4. Credenziali demo (da dare al compratore)

| Accesso | Come | Credenziali |
|--------|------|--------------|
| **Admin IT** | Dalla homepage: link **Admin IT** in alto a destra | Email: `admin@localhost` — Password: `admin123` |
| **Sede (per sede)** | Dalla homepage: **Apri richiesta** → scegli **Sede** → seleziona "Sede Demo" | Password: `demo123` |
| **Sede (per utente)** | **Apri richiesta** → **Utente (email)** | Email: `referente@demo.it` — Password: `demo123` |

Il compratore può così provare admin, apertura ticket come sede e come utente. I dati non sono persistenti (reset dopo pausa del servizio), adatti solo a demo.
