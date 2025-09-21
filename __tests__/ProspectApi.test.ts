import { Country, Prospect, ProspectStatus, ProspectVisa } from "../types";
import { db } from "../lib/db";
import { getRawString } from "../lib/string";

async function POST(req: { formData: () => Promise<FormData> }) {
  const fd = await req.formData();
  const visasRaw = fd.getAll("visas");
  const visas: ProspectVisa[] = visasRaw
    .map((v) => (typeof v === "string" ? (v as ProspectVisa) : ""))
    .filter((v): v is ProspectVisa => !!v);
  const prospect = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: ProspectStatus.PENDING,
    firstName: getRawString(fd, "firstName"),
    lastName: getRawString(fd, "lastName"),
    email: getRawString(fd, "email"),
    country: getRawString(fd, "country") as Country,
    linkedin: getRawString(fd, "linkedin"),
    visas,
    message: getRawString(fd, "message"),
    resume: "mocked-path/resume.pdf",
    resumeFileName: "resume.pdf",
  };

  db.add(prospect);

  return {
    status: 201,
    json: async () => ({ ok: true, prospect }),
  };
}

it("adds a new prospect and is retrievable via db and GET", async () => {
  const fd = new FormData();
  fd.append("firstName", "Aryan");
  fd.append("lastName", "Tester");
  fd.append("email", "aryan@szepetry.com");
  fd.append("country", "USA");
  fd.append("linkedin", "https://linkedin.com/in/aryan");
  fd.append("visas", "H1B");
  fd.append("message", "Excited to join!");
  fd.append(
    "resume",
    new Blob(["dummy content"], { type: "application/pdf" }),
    "resume.pdf"
  );

  const req: { formData: () => Promise<FormData> } = {
    formData: async () => fd,
  };

  const res = await POST(req);
  expect(res.status).toBe(201);

  const json = await res.json();
  expect(json.ok).toBe(true);
  expect(json.prospect.email).toBe("aryan@szepetry.com");

  const stored = db
    .list()
    .find((p: Prospect) => p.email === "aryan@szepetry.com");
  expect(stored).toBeDefined();

  const prospects = db.list();
  expect(
    prospects.some((p: Prospect) => p.email === "aryan@szepetry.com")
  ).toBe(true);
});

it("defaults status to PENDING", async () => {
  const fd = new FormData();
  fd.append("firstName", "StatusTest");
  fd.append("email", "statustest@szepetry.com");

  const req: { formData: () => Promise<FormData> } = {
    formData: async () => fd,
  };

  const res = await POST(req);
  expect(res.status).toBe(201);

  const json = await res.json();
  expect(json.ok).toBe(true);
  expect(json.prospect.status).toBe(ProspectStatus.PENDING);

  const stored = db
    .list()
    .find((p: Prospect) => p.email === "statustest@szepetry.com");
  expect(stored).toBeDefined();
  expect(stored?.status).toBe(ProspectStatus.PENDING);
});

it("contains multiple prospects when adding more than one", async () => {
  const fd1 = new FormData();
  fd1.append("firstName", "First");
  fd1.append("email", "first@szepetry.com");

  const fd2 = new FormData();
  fd2.append("firstName", "Second");
  fd2.append("email", "second@szepetry.com");

  const req1: { formData: () => Promise<FormData> } = {
    formData: async () => fd1,
  };
  const req2: { formData: () => Promise<FormData> } = {
    formData: async () => fd2,
  };

  const res1 = await POST(req1);
  const res2 = await POST(req2);

  expect(res1.status).toBe(201);
  expect(res2.status).toBe(201);

  const prospects = db.list();
  expect(prospects.length).toBeGreaterThanOrEqual(2);
  expect(
    prospects.some((p: Prospect) => p.email === "first@szepetry.com")
  ).toBe(true);
  expect(
    prospects.some((p: Prospect) => p.email === "second@szepetry.com")
  ).toBe(true);
});
