import { getCart } from '@/lib/cart'
import React from 'react'
import CartEntry from './cartEntery'
import { setProductQuantity } from './action'
import formats from '@/lib/formats'
export const metadata ={
    title: "Your Car - Tomify",
}
async function page() {
    const cart = await getCart()
  return (
    <div className='m-8'>
        <h1 className='text-xl m-4 font-bold'>Shopping Cart</h1>
        {cart?.items.map(cartItem =>(
            <CartEntry cartItem={cartItem} key={cartItem.id} setProductQuantity={setProductQuantity}/>

        ))}
        {cart?.items.length === 0  && <p className='m-4 text-lg font-semibold flex items-center text-pink-800'>Your cart is empty</p>}
        <div className='flex flex-col md:items-center  items-end text-lg font-bold'>
            <p>Total: {formats(cart?.subtotal || 0)}</p>
            <button className='btn btn-primary sm:w-[200px]'>CheckOut</button>
        </div>
      
    </div>
  )
}

export default page
