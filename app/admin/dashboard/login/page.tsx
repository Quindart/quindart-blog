import { redirect } from "next/navigation";

// The login page used to live here.
export default function OldLoginRedirect() {
  redirect("/admin/login");
}
