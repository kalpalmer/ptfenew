import { NextResponse } from "next/server";

export function middleware(request, ev) {
  const url = request.nextUrl.clone();
  const token = request.cookies.get("token");
  // haven't token redirect to home
  if (!token) {
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  } else if (token) {
    // const res = new NextResponse(null);
    // return res.redirect(url);
    return NextResponse.rewrite(request.nextUrl);
  }
}

export const config = {
  matcher: [
    // "/profile",
    "/profile/data-kpr",
    "/profile/data-kpr-empty",
    "/profile/form-kpr",
    "/profile/data-pengajuan",
  ],
};