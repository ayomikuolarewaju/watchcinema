import { NextResponse, NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const user = request.cookies.get("user")?.value;

  if (user) {
    const response = NextResponse.next();
    return response;
  }

  if(!user){
      const response = NextResponse.next();
      response.cookies.set("user", " ", {
      maxAge: 0,
      path: "/",
    });
  }
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: [
    "/movies/[id]",
    "/discover",
    "/profile",
    "/trending",
    "/mylist",
    "/movies",
  ],
};
