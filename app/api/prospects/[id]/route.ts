import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ProspectStatus } from "@/types";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { status } = await req.json();
  if (
    status !== ProspectStatus.PENDING &&
    status !== ProspectStatus.REACHED_OUT
  ) {
    return NextResponse.json(
      { ok: false, error: "Bad status" },
      { status: 400 }
    );
  }
  const { id } = await context.params;
  const updated = db.updateStatus(id, status);
  if (!updated)
    return NextResponse.json(
      { ok: false, error: "Not found" },
      { status: 404 }
    );
  return NextResponse.json({ ok: true, prospect: updated });
}
