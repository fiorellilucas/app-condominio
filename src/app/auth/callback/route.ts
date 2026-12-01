import { NextResponse, type NextRequest } from "next/server";
import { criarClienteServidor } from "@/lib/supabase/server";

/** Destino do link de confirmação de e-mail: troca o código por sessão. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  // Usa o host que o navegador acessou (ex.: 192.168.0.7:3000), não o 0.0.0.0 do servidor
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "http";
  const origin = host ? `${proto}://${host}` : request.nextUrl.origin;
  const code = searchParams.get("code");

  if (code) {
    const supabase = await criarClienteServidor();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}/`);
  }

  return NextResponse.redirect(`${origin}/login?erro=link`);
}
