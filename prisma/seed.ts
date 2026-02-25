import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const defaultPassword = process.env.SEED_ADMIN_PASSWORD ?? "admin123";
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "admin@localhost";

  const hash = await bcrypt.hash(defaultPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash: hash,
      role: "admin",
    },
  });
  console.log("Admin creato:", admin.email);

  const categories = ["Hardware", "Software", "Rete"];
  for (const nome of categories) {
    await prisma.category.upsert({
      where: { nome },
      update: {},
      create: { nome },
    });
  }
  console.log("Categorie create:", categories.join(", "));

  // Sede demo (per login "Per sede" e per utente referente)
  const sedeDemo = await prisma.location.upsert({
    where: { emailReferente: "referente@demo.it" },
    update: {},
    create: {
      nome: "Sede Demo",
      emailReferente: "referente@demo.it",
      nomeReferente: "Referente Demo",
      telefono: "",
    },
  });
  const hashSede = await bcrypt.hash("demo123", 10);
  await prisma.user.upsert({
    where: { email: "referente@demo.it" },
    update: { passwordHash: hashSede },
    create: {
      email: "referente@demo.it",
      passwordHash: hashSede,
      role: "sede",
      locationId: sedeDemo.id,
    },
  });
  console.log("Sede demo creata: Sede Demo (referente@demo.it / demo123)");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
