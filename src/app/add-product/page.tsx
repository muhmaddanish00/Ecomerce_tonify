// app/add-product/page.tsx
import { redirect } from "next/navigation";
import SubmitFormButton from "@/components/SubmitFormButton";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { Metadata } from "next";
import { AddFormproduct } from "./action";

const metadata:Metadata = {
  title: "Add Product - TONIFY",
}

  export default async function addProductPage() {
  "use server"
    const session = await getServerSession(authOptions);
    if (!session) {
      redirect("/api/auth/signin?callbackUrl=/add-product");
    }


  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold my-4">Add Product</h1>
      <form action={AddFormproduct} className="flex flex-col">
        <input type="text" name="name" placeholder="Name" required className="border p-2 mb-3 rounded" />
        <textarea name="description" placeholder="Description" required className="border p-2 mb-3 rounded"></textarea>
        <input type="url" name="imageUrl" placeholder="Image URL" required className="border p-2 mb-3 rounded" />
        <input type="number" name="price" placeholder="Price" required className="border p-2 mb-3 rounded" />
        <SubmitFormButton className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Add Product
        </SubmitFormButton>
      </form>
    </div>
  );
}
