// * Helper to get and trim a string field from FormData, or return ""
export function getRawString(fd: FormData, field: string): string {
  const val = fd.get(field);
  return typeof val === "string" ? val.trim() : "";
}
