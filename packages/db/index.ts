import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
const prismaClientSingleton = () => {
  dotenv.config();
  console.log("Current working directory:", process.cwd());
console.log("Database URL found:", process.env.DATABASE_URL);
  return new PrismaClient(
    {
      adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })

    }
  )
}

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma: ReturnType<typeof prismaClientSingleton> = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma