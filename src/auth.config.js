// Edge-safe Auth.js config (no DB / bcrypt imports) shared by the proxy
// (route protection) and the full config in src/auth.js.
export const authConfig = {
  pages: {
    signIn: "/admin/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8, // 8 hours
  },
  trustHost: true,
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const path = nextUrl.pathname;

      if (path.startsWith("/api/admin")) {
        return isLoggedIn
          ? true
          : Response.json({ error: "Unauthorized" }, { status: 401 });
      }
      if (path === "/admin/login") {
        return isLoggedIn
          ? Response.redirect(new URL("/admin", nextUrl))
          : true;
      }
      if (path.startsWith("/admin")) {
        return isLoggedIn; // false -> redirect to /admin/login
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) token.uid = user.id;
      return token;
    },
    session({ session, token }) {
      if (session.user && token.uid) session.user.id = token.uid;
      return session;
    },
  },
};
