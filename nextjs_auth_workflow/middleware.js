import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  // Public routes that don’t require authentication
  const publicPaths = ["/", "/signin", "/signup"];
  const isPublic = publicPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );

  // Read JWT token from NextAuth
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const userRole = token?.role || token?.user?.role;

  // --------------------------------------------------------
  // 1. Prevent logged-in users from opening /signin again
  // --------------------------------------------------------
  if (token && pathname.startsWith("/signin")) {
    let redirectPath = "/";
    if (userRole === "admin") redirectPath = "/admin_dashboard";
    if (userRole === "student") redirectPath = "/student_dashboard";

    const url = req.nextUrl.clone();
    url.pathname = redirectPath;
    return NextResponse.redirect(url);
  }

  // --------------------------------------------------------
  // 2. Allow access to public routes (signin, signup, home)
  // --------------------------------------------------------
  if (isPublic) {
    return NextResponse.next();
  }

  // --------------------------------------------------------
  // 3. If user is NOT logged in → redirect to signin
  // --------------------------------------------------------
  if (!token) {
    console.log(
      `[MIDDLEWARE] No token found. Redirecting from ${pathname} → /signin`
    );

    const signinUrl = req.nextUrl.clone();
    signinUrl.pathname = "/signin";
    signinUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signinUrl);
  }

  // --------------------------------------------------------
  // 4. Admin-only route protection
  // --------------------------------------------------------
  if (pathname.startsWith("/admin_dashboard") && userRole !== "admin") {
    console.log(
      `[MIDDLEWARE] User role '${userRole}' attempted to access /admin_dashboard → Redirecting`
    );

    const url = req.nextUrl.clone();
    url.pathname =
      userRole === "student" ? "/student_dashboard" : "/";
    return NextResponse.redirect(url);
  }

  // --------------------------------------------------------
  // 5. Student-only route protection
  // --------------------------------------------------------
  if (pathname.startsWith("/student_dashboard") && userRole !== "student") {
    console.log(
      `[MIDDLEWARE] User role '${userRole}' attempted to access /student_dashboard → Redirecting`
    );

    const url = req.nextUrl.clone();
    url.pathname =
      userRole === "admin" ? "/admin_dashboard" : "/";
    return NextResponse.redirect(url);
  }

  // --------------------------------------------------------
  // 6. Allow access to valid authenticated users
  // --------------------------------------------------------
  return NextResponse.next();
}

// Apply middleware to specific route groups
export const config = {
  matcher: ["/admin_dashboard/:path*", "/student_dashboard/:path*"],
};
