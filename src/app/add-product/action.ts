"use server"

import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function AddFormproduct(formData: FormData) {
  "use server";
   const session = await getServerSession(authOptions);
    if (!session) {
      redirect("/api/auth/signin?callbackUrl=/add-product");
    }

    const name = formData.get("name")?.toString();
    const description = formData.get("description")?.toString();
    const imageUrl = formData.get("imageUrl")?.toString();
    const price = Number(formData.get("price") || 0);

    if (!name || !description || !imageUrl || !price) {
      throw new Error("Invalid form data");
    }
    

      await prisma.product.create({
        data: { name, description, imageUrl, price },
      });
    


    redirect("/");
  }