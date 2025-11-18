// Import NextAuth and the Credentials Provider for manual email/password login
import CredentialsProvider from "next-auth/providers/credentials";
import NextAuth from "next-auth/next";

// Hardcoded users (mock database)
// Each user includes a role (admin, author, consumer)
const users = [
  { id: "1", email: "admin@example.com", password: "adminpass", name: "admin", role: "admin" },
  { id: "2", email: "author@example.com", password: "authorpass", name: "author", role: "author" },
  { id: "3", email: "consumer@example.com", password: "consumerpass", name: "consumer", role: "consumer" },
];

// Main NextAuth configuration
export const NEXT_AUTH = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      /**
       * authorize() validates login credentials.
       * If login is valid → returns a user object.
       * If invalid → returns null (login fails).
       */
      async authorize(credentials) {
        // Validate input
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        // Find user
        const user = users.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );

        // Invalid login
        if (!user) return null;

        // Return the user → this becomes part of the JWT token
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role, // IMPORTANT → needed for role-based routing
        };
      },
    }),
  ],

  // Secret used to encrypt the JWT (stored in .env.local)
  secret: process.env.NEXTAUTH_SECRET,

  // Use JWT instead of database sessions
  session: {
    strategy: "jwt",
  },

  callbacks: {
    /**
     * jwt() runs when:
     * - User logs in
     * - JWT is created or updated
     *
     * Here we store custom data inside the token.
     */
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;     // Store user name
        token.role = user.role;     // STORE USER ROLE IN TOKEN
        token.email = user.email;   // Optional
      }
      return token;
    },

    /**
     * session() runs whenever useSession() is called.
     * It exposes token fields to the session object sent to the client.
     */
    async session({ session, token }) {
      if (session.user) {
        session.user.name = token.name;
        session.user.id = token.sub;
        session.user.role = token.role;  // EXPOSE ROLE TO CLIENT
        session.user.email = token.email;
      }
      return session;
    },
  },

  // Custom sign-in page
  pages: {
    signIn: "/signin",
  },
};

// Export GET and POST handlers for Next.js App Router
const handler = NextAuth(NEXT_AUTH);
export { handler as GET, handler as POST };
