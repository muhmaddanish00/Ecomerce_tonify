"use client"
import { ShoppingCart } from '@/lib/cart'
import formats from '@/lib/formats';
import Link from 'next/link';
import React from 'react'
import { FaCartPlus } from 'react-icons/fa6';
interface ShopingCartButtonProps {
    cart: ShoppingCart | null;

}

function ShopingCartButton({ cart }: ShopingCartButtonProps) {
  const closeDropDown = ()=>{
    const elem = document.activeElement as HTMLElement;
    if(elem){
      elem.blur();
  



    }
    

  }
  return (
    <div className='dropdown dropdown-end'>
        <label tabIndex={0} className='btn btn-ghost btn-circle'>
            <div className='indicator'>
               <FaCartPlus
               size={20} 
               />
               <span className='badge badge-xs indicator-item'>{cart?.size || 0}</span>

            </div>
        </label>
        <div
        tabIndex={0}
        className='card dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52'
        >
          <div className='card-body'>
            <span className='text-lg font-bold '>{cart?.size || 0} Items</span>
            <span className='text-info'>Subtotal{formats(cart?.subtotal || 0)}</span>
            <div className='card-actions'>
              <Link href='/cart' onClick={closeDropDown} className='btn btn-primary btn-block'>View cart</Link>
            </div>
          </div>

        </div>
      
    </div>
  )
}

export default ShopingCartButton
