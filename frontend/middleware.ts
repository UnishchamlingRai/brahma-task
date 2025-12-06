import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

export default auth((req) => {
  const { nextUrl, auth } = req;
  const isLoggedIn = !!auth?.user;

  // If not logged in, redirect to login page
  if (!isLoggedIn) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/", // Protect home page
    "/dashboard/:path*", // Protect dashboard routes
    "/invoices/:path*", // Protect invoice routes
    "/((?!login|register|api|_next/static|_next/image|favicon.ico).*)", // Protect all routes except auth pages and assets
  ],
};
