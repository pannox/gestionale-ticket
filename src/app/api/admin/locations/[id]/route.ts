import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });
  }

  const { id } = await params;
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
    const location = await prisma.location.update({
      where: { id },
      data: {
        nome: nome.trim(),
        emailReferente: email,
        telefono: telefono?.trim() || null,
        nomeReferente: nome_referente?.trim() || null,
        note: note?.trim() || null,
        credenziali: credenziali?.trim() || null,
      },
    });

    const existingUser = await prisma.user.findFirst({
      where: { locationId: id, role: "sede" },
    });
    if (password_sede?.trim()) {
      const passwordHash = await bcrypt.hash(password_sede.trim(), 10);
      if (existingUser) {
        await prisma.user.update({
          where: { id: existingUser.id },
          data: { email, passwordHash },
        });
      } else {
        await prisma.user.create({
          data: {
            email,
            passwordHash,
            role: "sede",
            locationId: location.id,
          },
        });
      }
    } else if (existingUser && existingUser.email !== email) {
      await prisma.user.update({
        where: { id: existingUser.id },
        data: { email },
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
