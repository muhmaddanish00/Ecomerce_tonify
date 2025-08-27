"use client"
import { CgProfile } from "react-icons/cg";
import { TfiMenu } from "react-icons/tfi";
import {Session}  from 'next-auth'
import Image from 'next/image'
import React from 'react'
import { button } from "framer-motion/client";
import { signIn, signOut } from "next-auth/react";

interface UserMenuButtonProps{
    session:Session | null

}

function UserMenuButton({session}:UserMenuButtonProps) {
    const user = session?.user
  
  return (
    <div className='dropdown dropdown-end'>
        <label tabIndex={0} className='btn btn-ghost btn-circle'>
        {user ? (
          user.image ? (
            <Image
              src={user.image}
              alt="user profile"
              width={40}
              height={40}
              className="rounded-full"
            />
          ) : (
            <CgProfile size={28} />
          )
        ) : (
          <TfiMenu size={24} />
        )}
        </label>
        <ul className="dropdown-content menu rounded-box menu-sm mt-3 w-52 bg-base-100 p-2 shadow  ">
            <li>
                {user ?(
                    <button onClick={()=> signOut({callbackUrl:'/'})}>Sign Out</button>

                ):(
                     <button onClick={() =>signIn()}>Sign In</button>

                )}
            </li>
        </ul>
      
    </div>
  )
}

export default UserMenuButton
