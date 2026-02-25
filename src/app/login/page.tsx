"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { signIn, useSession } from "next-auth/react";
import { Logo } from "@/components/logo";

type LoginMode = "email" | "sede";

interface SedeOption {
  id: string;
  nome: string;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { update: updateSession } = useSession();
  const redirectTo = searchParams.get("redirect") ?? "/dashboard";
  const [mode, setMode] = useState<LoginMode>("email");
  const [email, setEmail] = useState("");
  const [sedeId, setSedeId] = useState("");
  const [password, setPassword] = useState("");
  const [sedi, setSedi] = useState<SedeOption[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode === "sede") {
      fetch("/api/sedi")
        .then((res) => res.json())
        .then((data) => setSedi(Array.isArray(data) ? data : []))
        .catch(() => setSedi([]));
    }
  }, [mode]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const credentialEmail =
      mode === "sede" ? `__sede__:${sedeId}` : email.trim().toLowerCase();
    if (mode === "sede" && !sedeId) {
      setError("Seleziona la sede.");
      setLoading(false);
      return;
    }
    if (mode === "email" && !email.trim()) {
      setError("Inserisci l'email.");
      setLoading(false);
      return;
    }
    const result = await signIn("credentials", {
      email: credentialEmail,
      password,
      redirect: false,
    });
    if (result?.error) {
      setLoading(false);
      setError(
        mode === "sede"
          ? "Password non corretta per questa sede."
          : "Email o password non corretti."
      );
      return;
    }
    if (result?.ok) {
      await updateSession();
      setLoading(false);
      router.push(redirectTo);
      router.refresh();
    } else {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="mb-6">
        <Logo href="/" size={140} />
      </div>
      <Card className="w-full max-w-md border-slate-200 shadow-md">
        <CardHeader>
          <CardTitle className="text-2xl">Accedi per aprire una richiesta</CardTitle>
          <CardDescription>
            Scegli il tipo di accesso qui sotto, poi inserisci i dati e la password.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm font-medium text-foreground mb-3">Come vuoi accedere?</p>
          <div className="grid grid-cols-2 gap-3 mb-5">
            <button
              type="button"
              onClick={() => {
                setMode("email");
                setError(null);
              }}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                mode === "email"
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-muted bg-muted/30 hover:border-muted-foreground/30 hover:bg-muted/50"
              }`}
            >
              <span className="block font-semibold text-foreground">Utente</span>
              <span className="block text-xs text-muted-foreground mt-1">Con email del referente</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("sede");
                setError(null);
              }}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                mode === "sede"
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-muted bg-muted/30 hover:border-muted-foreground/30 hover:bg-muted/50"
              }`}
            >
              <span className="block font-semibold text-foreground">Sede</span>
              <span className="block text-xs text-muted-foreground mt-1">Sede + password</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-md bg-destructive/10 text-destructive text-sm p-3">
                {error}
              </div>
            )}

            {mode === "email" ? (
              <div className="space-y-2">
                <Label htmlFor="email">Email referente</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="referente@sede.it"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label>Sede</Label>
                <Select value={sedeId} onValueChange={setSedeId} required>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Seleziona la sede" />
                  </SelectTrigger>
                  <SelectContent>
                    {sedi.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.nome}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {sedi.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    Nessuna sede configurata. Contatta l&apos;admin.
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete={mode === "sede" ? "off" : "current-password"}
                placeholder={mode === "sede" ? "Password della sede" : undefined}
              />
            </div>
            <Button
              type="submit"
              className="w-full"
              disabled={loading || (mode === "sede" && !sedeId)}
            >
              {loading ? "Accesso in corso..." : "Accedi"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            <Link href="/" className="underline hover:text-foreground">
              Torna alla home
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginSedePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          Caricamento...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
