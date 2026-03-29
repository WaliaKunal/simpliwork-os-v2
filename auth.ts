
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (credentials && credentials.email === "test@test.com" && credentials.password === "test") {
          return { id: "1", name: "Test User", email: "test@test.com" };
        } else {
          return null;
        }
      },
    }),
  ],
});
