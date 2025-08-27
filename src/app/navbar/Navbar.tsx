import Image from 'next/image';
import Link from 'next/link';
import logo from '@/components/assets/logo.png'
import { redirect } from 'next/navigation';
import React from 'react'
import ShopingCartButton from './ShopingCartButton';
import { getCart } from '@/lib/cart';
import UserMenuButton from './UserMenuButton';
import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';


async function searchProduct(formdata:FormData) {
    "use server"
    const searchQuery = formdata.get("searchQuery")?.toString();

    if(searchQuery){
        redirect("/search?query=" + searchQuery)
    }
    
}
export default async function Navbar() {
    const session = await getServerSession(authOptions)
    const cart = await getCart()
  return (
    <div className='sticky z-50 pt-6 pb-2 top-0 bg-base-100/70 max-w-7xl min-w-[300px]'>
        <div className='navbar  md:flex-row flex-col'>
            <div className='flex-1'>
                <Link href='/'>
                <Image src={logo} alt='-Tonify'
                width={100}
                height={100}
                className='btn w-[150px] object-cover btn-ghost'
                />
               
                </Link>
            </div>
            <div className='flex '>
                <form action={searchProduct}>
                    <div className='form-control'>
                        <input type="text" name="searchQuery" placeholder='Search...' className='input input-bordered' />
                    </div>
                </form>
                <ShopingCartButton cart={cart} />
                <UserMenuButton session={session}/>

            </div>

        </div>
      
    </div>
  )
}
