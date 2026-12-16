import { NextResponse, type NextRequest } from "next/server";
export function proxy(request: NextRequest) {
  // Compare the actual pathname; config redirects match without case sensitivity.
  if (request.nextUrl.pathname === "/aboutus")
    return NextResponse.redirect(new URL("/aboutUs", request.url), 308);
  return NextResponse.next();
}
export const config = { matcher: ["/aboutus"] };
