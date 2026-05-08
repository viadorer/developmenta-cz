import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!pathname.startsWith("/admin")) return NextResponse.next();

  const password = process.env.DEVELOPMENTA_ADMIN_PASSWORD;
  if (!password) {
    return new NextResponse(
      "Admin sekce není nakonfigurovaná. Nastav DEVELOPMENTA_ADMIN_PASSWORD v .env.local.",
      { status: 503 },
    );
  }

  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Basic ")) {
    return new NextResponse("Vyžadováno přihlášení", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Developmenta admin"' },
    });
  }

  const [, encoded] = auth.split(" ");
  const decoded = Buffer.from(encoded, "base64").toString();
  const [user, pass] = decoded.split(":");

  if (user !== "admin" || pass !== password) {
    return new NextResponse("Špatné přihlašovací údaje", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Developmenta admin"' },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
