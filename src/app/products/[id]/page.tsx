
import PiceTag from '@/components/PiceTag'
import { prisma } from '@/lib/prisma'

import Image from 'next/image'
import { notFound } from 'next/navigation'
import React from 'react'

import { incrementProductQuantity } from './action'
import AddToCartButton from './AddToCartButton'
interface ProductPageProps {
  params: Promise<{ id: string }>
} 

const getProduct = async (id: string) => {
  try {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) notFound();
    return product;
  } catch (error) {
    notFound();
  }
}

export async function generateMetadata({ params }:ProductPageProps) {
  const { id } = await params; // ✅ await params
  const product = await getProduct(id);

  return {
    title: product.name + " - Tonify",
    description: product.description,
    openGraph: {
      title: product.name + " - Tonify",
      description: product.description,
      images: [
        {
          url: product.imageUrl,
        },
      ],
    },
  };
}

async function ProductPage({params}:ProductPageProps) {
  const {id} = await params;

  const product = await getProduct(id);
    
  return (
    <div className='flex flex-col lg:items-center lg:flex-row gap-4'>
      <Image src={product.imageUrl}
      alt={product.name}
      width={200}
      height={200}
      className='rounded-lg ' 
      priority
      />
      <div>

        <h1 className='font-bold lg:text-5xl text-3xl'>{product.name}</h1>
        <p className='mt-6 text-md'>{product.description}</p>
        <PiceTag price={product.price} className='btn btn-primary mt-8'/>
        <AddToCartButton
         productId={product.id} incrementProductQuantity={incrementProductQuantity} />

      </div>
      
      
    </div>
  )
}

export default ProductPage
