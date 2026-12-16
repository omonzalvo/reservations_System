
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const { pathname } = request.nextUrl;
  const esAdmin = host.startsWith("admin.");

  // admin.tudominio.com/reservas  →  /admin/reservas
  if (esAdmin && !pathname.startsWith("/admin")) {
    const url = request.nextUrl.clone();
    url.pathname = `/admin${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  // tudominio.com/admin no existe para el público
  if (!esAdmin && pathname.startsWith("/admin")) {
    return new NextResponse("No encontrado", { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};