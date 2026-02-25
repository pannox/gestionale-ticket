# Mettere il progetto su GitHub

Segui questi passi dalla cartella **gestionale-ticket** (quella con `package.json` e `src`).

---

## 1. Crea un repository su GitHub

1. Vai su [github.com](https://github.com) e accedi.
2. Clicca **+** in alto a destra → **New repository**.
3. Compila:
   - **Repository name**: ad es. `gestionale-ticket`
   - **Visibility**: Public (o Private se preferisci)
   - **Non** spuntare "Add a README" (il progetto esiste già).
4. Clicca **Create repository**.

Ti verrà mostrata una pagina con l’URL del repo, tipo:
`https://github.com/TUO-USERNAME/gestionale-ticket.git`

---

## 2. Apri il terminale nella cartella del progetto

Apri PowerShell (o il terminale che usi) e vai **dentro** la cartella del progetto:

```powershell
cd "C:\Users\PC\Desktop\GESTIONALE TICKET\gestionale-ticket"
```

(Oppure: `cd` fino a dove si trova la cartella `gestionale-ticket`.)

---

## 3. Inizializza Git e fai il primo commit

Copia e incolla questi comandi uno alla volta (sostituisci con il tuo nome ed email se vuoi):

```powershell
git init
git add .
git status
```

Controlla che in `git status` non compaiano file `.env` o `prisma/dev.db` (devono essere ignorati). Poi:

```powershell
git commit -m "Progetto iniziale - gestionale ticket"
git branch -M main
```

---

## 4. Collega il repository GitHub e invia il codice

Sostituisci `TUO-USERNAME` e `gestionale-ticket` con il tuo username e il nome del repo creato al passo 1.

```powershell
git remote add origin https://github.com/TUO-USERNAME/gestionale-ticket.git
git push -u origin main
```

Ti verrà chiesto di accedere a GitHub (browser o token). Dopo il push, il codice sarà su GitHub.

---

## 5. Su Render

Quando crei il Web Service su Render:

- Collega questo repository GitHub.
- Lascia **Root Directory** vuoto (il repo è già la cartella dell’app).

Se invece crei un repo che contiene **solo** una sottocartella (es. il repo si chiama "GESTIONALE TICKET" e dentro c’è la cartella `gestionale-ticket`), allora su Render imposta **Root Directory**: `gestionale-ticket`.

---

## Riepilogo

| Cosa | Comando / azione |
|------|-------------------|
| Entrare nella cartella | `cd "C:\Users\PC\Desktop\GESTIONALE TICKET\gestionale-ticket"` |
| Inizializzare Git | `git init` |
| Aggiungere i file | `git add .` |
| Primo commit | `git commit -m "Progetto iniziale - gestionale ticket"` |
| Branch main | `git branch -M main` |
| Collegare GitHub | `git remote add origin https://github.com/TUO-USERNAME/gestionale-ticket.git` |
| Caricare su GitHub | `git push -u origin main` |
