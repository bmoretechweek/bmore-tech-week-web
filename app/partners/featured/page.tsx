import { redirect } from "next/navigation";
import { hostApplicationUrl } from "@/lib/hosting";

export default function Featured() {
  redirect(hostApplicationUrl);
}
