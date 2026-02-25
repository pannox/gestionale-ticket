import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/** Elenco sedi (id, nome) per il dropdown di accesso per sede. Pubblico. */
export async function GET() {
  const sedi = await prisma.location.findMany({
    orderBy: { nome: "asc" },
    select: { id: true, nome: true },
  });
  return NextResponse.json(sedi);
}
