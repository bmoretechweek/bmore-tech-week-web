import { ArrowUpRight } from "lucide-react";

const bookingUrl = "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ352NX8-o51XF4AwDil4t1eXh0Y-OuIvHy5pPjZtq6XxlYUusRtsDf2nbb6Sa5X_LAM9UNtmGWN";

export function HostBooking({ className, label = "Book a Hosting Call" }: { className: string; label?: string }) {
  return (
    <a className={className} href={bookingUrl} target="_blank" rel="noopener noreferrer">
      {label} <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}
