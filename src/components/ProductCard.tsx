import React from 'react'

import  { Product }  from '@/generated/prisma/client'
import Link from 'next/link'
import PiceTag from './PiceTag'
import Image from 'next/image'

interface ProductCardProps {
    product: Product
}

const ProductCard = ({product}:ProductCardProps) => {
  const isNew = new Date(product.createdAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  return (
   <Link href={'/products/' + product.id} 
   className='card w-full bg-base-300 hover:shadow-xl transition-shadow'>
    <figure>
    <Image src={product.imageUrl} alt={product.name} width={800} height={400} className='w-full h-48 object-cover' />
  </figure>
  <div className="card-body space-y-2">
    <h2 className="card-title">{product.name}</h2>
    {isNew && <span className='badge badge-secondary'>New</span>}
    <p>{product.description}</p>
    <PiceTag price={product.price}/>
   
  </div>
   </Link>
  )
}

export default ProductCard
