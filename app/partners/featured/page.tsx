import { redirect } from "next/navigation";
import { packages } from "@/lib/hosting";

export default function Featured() {
  redirect(packages[1].applicationUrl);
}
