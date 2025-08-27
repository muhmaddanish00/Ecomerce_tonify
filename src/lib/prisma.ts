// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from '@/generated/prisma'

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const prismaBase =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // optional: logs SQL queries
  });
export const prisma = prismaBase.$extends({
  query:{
    cart:{
      async update({args,query}){
        args.data = {...args.data, updatedAt: new Date()}
        return query(args);
        
      }
    }
  }
})

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prismaBase;
