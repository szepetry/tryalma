import { NextRequest, NextResponse } from "next/server";
import { verify } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { email, password } = body;
  const ok = verify(email, password);
  if (!ok)
    return NextResponse.json({ ok: false, error: "Invalid" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("alma_auth", "1", { httpOnly: true, path: "/" });
  return res;
}
