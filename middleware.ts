import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { demoApiResponse } from "./lib/demo/api";

export const config = {
  matcher: ["/api/:path*"],
};

export function middleware(req: NextRequest) {
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "1") {
    return NextResponse.next();
  }

  const { pathname, searchParams } = req.nextUrl;
  const response = demoApiResponse(pathname, req.method, searchParams);

  if (response.stream) {
    return new NextResponse(response.stream, {
      status: response.status,
      headers: response.headers,
    });
  }

  if (response.status === 204) {
    return new NextResponse(null, { status: 204, headers: response.headers });
  }

  return NextResponse.json(response.body, {
    status: response.status,
    headers: response.headers,
  });
}
