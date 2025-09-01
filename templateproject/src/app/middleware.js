import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { cookieManager } from "@/lib/utils";

// This function will run on every request
export function middleware(req) {
  // Get the cookies from the request
  const cookieStore = cookies();
  const authToken = cookieManager.get(COOKIES_LABELS.AUTH_TOKEN)  // Replace 'auth_token' with your cookie name

  // If the authToken exists, the user is authenticated, and we continue with the request
  if (authToken) {
    return NextResponse.next(); // Allow the request to continue
  }

  // If no authToken exists, redirect the user to the login page
  const loginUrl = new URL("/login", req.url); // Set the login URL
  return NextResponse.redirect(loginUrl); // Redirect to login
}

// Define which routes should trigger this middleware
export const config = {
  matcher: ["/admin", "/main"], // Add routes where authentication is needed
};
