import { ArrowUpRight } from "lucide-react";

export function HostBooking({ className, label = "Apply to host", href }: { className: string; label?: string; href: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {label} <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
