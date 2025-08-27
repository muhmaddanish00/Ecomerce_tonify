import { prisma } from "@/lib/prisma";
import NextAuth, { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";  // ✅ import PrismaAdapter
import GoogleProvider from "next-auth/providers/google";
import { mergeAnonymusInToUserCart } from "@/lib/cart";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma), // ✅ pass prisma client here
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks:{
    session({session, user}){
        session.user.id = user.id;
        return session;
  },
},
events:{
  async signIn({ user }) {
    // Create a cart for the new user
    await mergeAnonymusInToUserCart(user.id);
  },
}
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
