import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { Country, Prospect, ProspectStatus, ProspectVisa } from "@/types";
import { randomUUID } from "crypto";
import { writeFile } from "fs/promises";
import path from "path";
import os from "os";
import { getRawString } from "@/lib/string";

export async function GET() {
  return NextResponse.json({ prospects: db.list() });
}

export async function POST(req: NextRequest) {
  const fd = await req.formData();

  const firstName = getRawString(fd, "firstName");
  const lastName = getRawString(fd, "lastName");
  const email = getRawString(fd, "email");
  const country = getRawString(fd, "country");
  const linkedin = getRawString(fd, "linkedin");
  const visasRaw = fd.getAll("visas");
  const visas: ProspectVisa[] = visasRaw
    .map((v) => (typeof v === "string" ? (v as ProspectVisa) : ""))
    .filter((v): v is ProspectVisa => !!v);
  const message = getRawString(fd, "message");

  // * Validation for required fields
  const missing = [];
  if (!firstName) missing.push("firstName");
  if (!lastName) missing.push("lastName");
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    missing.push("email");
  if (!linkedin) missing.push("linkedin");
  if (!country) missing.push("country");
  if (visas.length === 0) missing.push("visas");
  const file = fd.get("resume") as unknown as File | null;
  if (!file) missing.push("resume");
  if (missing.length) {
    return NextResponse.json({ ok: false, missing }, { status: 400 });
  }

  let resumeFileName: string | undefined;
  let resumeUrl: string | undefined;

  // * If there's a file, save it to a temp location
  if (file && typeof file.arrayBuffer === "function") {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const tmpName = `${Date.now()}-${file.name.replace(/\s+/g, "_")}`;
    const full = path.join(os.tmpdir(), tmpName);
    await writeFile(full, buffer);
    resumeFileName = file.name;
    resumeUrl = full;
  }

  const prospect: Prospect = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    firstName,
    lastName,
    email,
    country: country as Country,
    linkedin,
    visas,
    message,
    resumeFileName,
    resumeUrl,
    status: ProspectStatus.PENDING,
  };

  db.add(prospect);
  return NextResponse.json({ ok: true, prospect }, { status: 201 });
}
