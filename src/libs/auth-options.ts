import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        contactNumber: { label: "contactNumber", type: "text" },
        otp: { label: "otp", type: "text" },
        dialCode: { label: "dialCode", type: "text" },
        accessToken: { label: "accessToken", type: "text" },
        user: { label: "user", type: "text" },
      },
      async authorize(credentials: any) {
        // ✅ 1. Post-registration login path
        if (credentials?.accessToken && credentials?.user) {
          const user = JSON.parse(credentials.user);

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            accessToken: credentials.accessToken,
          };
        }

        // ✅ 2. OTP-based login path
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE}/users/verify-otp`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contactNumber: credentials?.contactNumber,
              otp: credentials?.otp,
              dialCode: credentials?.dialCode,
            }),
          }
        );

        const data = await res.json();

        if (res.ok && data.accessToken) {
          return {
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
            accessToken: data.accessToken,
          };
        }

        throw new Error(
          JSON.stringify({ responseCode: data.responseCode || 400 })
        );
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.accessToken = user.accessToken;
      }
      return token;
    },

    async session({ session, token }: any) {
      if (token?.id) session.user.id = token.id;
      if (token?.accessToken) session.user.accessToken = token.accessToken;
      return session;
    },
    // async redirect({ baseUrl, token }: any) {
    //   if (token?.isProfessional) {
    //     return `${baseUrl}/dashboard`;
    //   } else {
    //     return baseUrl;
    //   }
    // },
  },
};
