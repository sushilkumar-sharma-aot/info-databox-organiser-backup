import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Public routes accessible without login
const publicRoutes = ["/", "/dashboard", "/user-dashboard","/registration", "/registration/step1", "/registration/step2", "/registration/step3", "/shared", "/billing", "/members", "/modal-demo", "/setting", "/setting/manage-domains", "/snacker-demo"]; //temporarily made dashboard route public for making ui

const publicRoutePrefixes = ["/members/"];

function isPublicRoute(pathname: string): boolean {
  if (publicRoutes.includes(pathname)) return true;
  // return false;
  return publicRoutePrefixes.some((prefix) => pathname.startsWith(prefix));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isPublic = isPublicRoute(pathname);
  console.log(token);
  console.log(isPublic);
  console.log(pathname);

  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// Match all routes except API/static/image/favicon
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|assets|images).*)"],
};
