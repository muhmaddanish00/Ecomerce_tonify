"use server"
import  createCart, { getCart } from "@/lib/cart"
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function incrementProductQuantity(ProductId:string) {
    const cart = await getCart() ?? await createCart()
    const articleInCart = cart.items.find(item => item.productId === ProductId);
    if(articleInCart){
        await prisma.cart.update({
            where:{id:cart.id},
            data:{
                items:{
                    update:{
                         where: { id: articleInCart.id },
                        data: { quantity: articleInCart.quantity + 1 }
                    }
                }
                
            }
        })
       
    } else{
        await prisma.cart.update({
            where:{id:cart.id},
            data:{
                items:{
                    create:{
                        productId: ProductId,
                quantity: 1

                    }
                }
            }

        })

    }
    
    revalidatePath('/products/[id]')
}