import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function Admin() {
  const cookieStore = cookies();
  const isAuthenticated =
    (await cookieStore).get("alma_auth") !== undefined &&
    (await cookieStore).get("alma_auth")?.value === "1";

  if (!isAuthenticated) {
    redirect("/admin/login");
  } else {
    redirect("/admin/prospects");
  }
}
