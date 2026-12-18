// Next.js 16 "proxy" (formerly middleware): first line of defence for the
// admin panel. Every admin page and admin API route also re-checks the
// session on the server (see src/lib/adminGuard.js and the admin layout).
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth;

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
