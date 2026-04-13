// prisma/seed.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Démarrage du seed...");

  // Seed Employés
  const emp1 = await prisma.employe.upsert({
    where: { email: "amadou.diallo@press221.sn" },
    update: {},
    create: {
      prenom: "Amadou",
      nom: "Diallo",
      email: "amadou.diallo@press221.sn",
      telephone: "+221771234567",
      poste: "ACCUEIL",
    },
  });

  const emp2 = await prisma.employe.upsert({
    where: { email: "fatou.ndiaye@press221.sn" },
    update: {},
    create: {
      prenom: "Fatou",
      nom: "Ndiaye",
      email: "fatou.ndiaye@press221.sn",
      telephone: "+221769876543",
      poste: "REPASSEUR",
    },
  });

  // Seed Clients
  const client1 = await prisma.client.upsert({
    where: { email: "moussa.sow@gmail.com" },
    update: {},
    create: {
      prenom: "Moussa",
      nom: "Sow",
      email: "moussa.sow@gmail.com",
      telephone: "+221781112233",
      adresse: "Dakar Plateau, Rue 10",
    },
  });

  // Seed Types de service
  const svc1 = await prisma.typeService.upsert({
    where: { code: "NETT_SEC" },
    update: {},
    create: {
      code: "NETT_SEC",
      libelle: "Nettoyage à sec",
      prix: 3500,
      delai: 48,
    },
  });

  const svc2 = await prisma.typeService.upsert({
    where: { code: "REPASS" },
    update: {},
    create: {
      code: "REPASS",
      libelle: "Repassage",
      prix: 1500,
      delai: 24,
    },
  });

  // Seed Dépôt
  const now = new Date();
  const dateRetraitPrevue = new Date(now.getTime() + svc1.delai * 60 * 60 * 1000);

  await prisma.depot.create({
    data: {
      clientId: client1.id,
      employeId: emp1.id,
      serviceId: svc1.id,
      description: "Costume gris taille L",
      dateDepot: now,
      dateRetraitPrevue,
      statut: "DEPOSE",
    },
  });

  console.log("✅ Seed terminé avec succès !");
}

main()
  .catch((e) => {
    console.error("❌ Erreur seed :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
