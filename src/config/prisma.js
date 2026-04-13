// src/config/prisma.js
import { PrismaClient } from "@prisma/client";

class PrismaConfig {
  constructor() {
    if (PrismaConfig.instance) return PrismaConfig.instance;

    this.client = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
    });

    PrismaConfig.instance = this;
  }

  getClient() {
    return this.client;
  }

  async disconnect() {
    await this.client.$disconnect();
  }
}

const prismaConfig = new PrismaConfig();
export default prismaConfig.getClient();
