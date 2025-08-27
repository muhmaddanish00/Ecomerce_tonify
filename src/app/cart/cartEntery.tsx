"use client";

import { cartItemWithProduct } from "@/lib/cart";
import formats from "@/lib/formats";
import Image from "next/image";
import Link from "next/link";
import React, { JSX, useTransition } from "react";
interface CartEntryProps {
  cartItem: cartItemWithProduct;
  setProductQuantity: (productId: string, quantity: number) => Promise<void>;
}
const quantityOptions: JSX.Element[] = [];
for (let i = 1; i < 99; i++) {
  quantityOptions.push(
    <option className='h-full' key={i} value={i}>
      {i}
    </option>
  );
}

function CartEntry({
  cartItem: { product, quantity },
  setProductQuantity,
}: CartEntryProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={200}
          height={100}
          className="rounded-lg object-cover w-[100px]"
        />
        <div>
          <Link href={"/product/" + product.id} className="font-bold">
            {product.name}
          </Link>
          <div className="">Price:{formats(product.price)}</div>
          <div className="my-1 flex items-center gap-2">
            Quantity:
            <select
           
              onChange={(e) => {
                const newQuantity = parseInt(e.currentTarget.value);
                startTransition(async () => {
                  await setProductQuantity(product.id, newQuantity);
                });
              }}
              defaultValue={quantity}
              className="max-w-[80px] m-4  w-full select select-bordered"

            >
                <option value={0}>remove</option>
                
              {quantityOptions}
                
            </select>
          </div>
          <div className="flex gap-1">

          <div>Total:{formats(product.price * quantity)}</div>
          {isPending && <span className="loading loading-ball loading-sm" />}
          
          </div>
        </div>
      </div>
      <div className="divider" />
    </div>
  );
}

export default CartEntry;
