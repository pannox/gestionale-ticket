import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const {
    nome,
    email_referente,
    telefono,
    nome_referente,
    note,
    credenziali,
    password_sede,
  } = body;

  if (!nome?.trim() || !email_referente?.trim()) {
    return NextResponse.json(
      { error: "Nome e email referente obbligatori" },
      { status: 400 }
    );
  }

  const email = email_referente.trim().toLowerCase();

  try {
    const location = await prisma.location.create({
      data: {
        nome: nome.trim(),
        emailReferente: email,
        telefono: telefono?.trim() || null,
        nomeReferente: nome_referente?.trim() || null,
        note: note?.trim() || null,
        credenziali: credenziali?.trim() || null,
      },
    });

    if (password_sede?.trim()) {
      const passwordHash = await bcrypt.hash(password_sede.trim(), 10);
      await prisma.user.create({
        data: {
          email,
          passwordHash,
          role: "sede",
          locationId: location.id,
        },
      });
    }

    return NextResponse.json(location);
  } catch (e: unknown) {
    const err = e as { code?: string };
    if (err?.code === "P2002") {
      return NextResponse.json(
        { error: "Email referente già presente per un'altra sede" },
        { status: 400 }
      );
    }
    throw e;
  }
}
