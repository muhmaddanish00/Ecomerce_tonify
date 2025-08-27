
import PaginationBar from "@/components/PaginationBar";
import ProductCard from "@/components/ProductCard";
  import { prisma } from "@/lib/prisma";
  import Image from "next/image";
  import Link from "next/link";
  import React from "react";


interface HomeProps {
  searchParams: Promise<{ page?: string }>
}
  const page = async ({searchParams}:HomeProps) => {
      const { page = "1" } = await searchParams; // ✅ now it's unwrapped
    const currentPages = parseInt(page);
    const pageSize = 9
    const heroItemCount = 1
    const totalItemCount = await  prisma.product.count()
    const totalPages = Math.ceil((totalItemCount - heroItemCount)/pageSize)
    const products = await prisma.product.findMany({
      orderBy: { id: "desc" },
      skip: (currentPages - 1) * pageSize + (currentPages === 1 ? 0 : heroItemCount),
      take: pageSize + (currentPages === 1 ? heroItemCount : 0),
    });
    return (
      <div className="flex flex-col items-center">
        <div className="hero bg-base-200 rounded-2xl ">
          <div className="hero-content flex-col lg:flex-row">
            <Image
              src={products[0].imageUrl}
              alt={products[0].name}
              width={800}
              height={400}
              className="max-w-xs rounded-lg shadow-2xl"
            />
            <div>
              <h1 className="md:text-5xl text-3xl font-bold ">{products[0].name}</h1>
              <p className="py-6">{products[0].description}</p>
              <Link
                href={"/products/" + products[0].id}
                className="btn btn-primary"
              >
                Check it out
              </Link>
            </div>
          </div>
        </div>
       
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-3 mt-4">
          {products.slice(1).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          </div>
          {totalPages > 1 && (

          <PaginationBar currentPages={currentPages} totalPages={totalPages}/>
          )}
          
      </div>
    );
  };

  export default page;
