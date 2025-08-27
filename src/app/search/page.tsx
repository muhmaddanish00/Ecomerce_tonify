
import ProductCard from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";
import { Metadata } from "next";


interface SearchPageProps {
  searchParams: Promise<{ query?: string }>;
}
export async function generateMetadata({searchParams}:SearchPageProps):Promise<Metadata>{
    const {query} = await searchParams
    return{
        title: query ? `search ${query} -Tonify` : "Tonify"
    }

}

export default async function SearchPage({searchParams}:SearchPageProps) {
     const {query = ""} = await searchParams
    const products =  await prisma.product.findMany({
        where:{
            OR: [
                {name:{contains:query, mode:"insensitive"}},
                {description:{contains:query, mode:"insensitive"}}
            ]
        },
        orderBy:{id:"desc"}
    })
    if(products.length === 0) {
        return <div className="text-center">No Products found</div>
    }
    return (
        <div className="grid mb-3 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {products.map(product => (
                <ProductCard product={product} key={product.id}/>
            ))}
        </div>
    )
}