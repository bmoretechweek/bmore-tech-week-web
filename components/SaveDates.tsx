import { CalendarPlus, ChevronDown } from "lucide-react";
import { site } from "@/lib/site";

const googleEvent = new URL("https://calendar.google.com/calendar/r/eventedit");
googleEvent.search = new URLSearchParams({
  action: "TEMPLATE",
  text: site.name,
  // All-day events end on the first day after the Tech Week.
  dates: "20270426/20270429",
  location: site.where,
  details: `Tech Week details and tickets: ${site.url}/`,
}).toString();

export function SaveDates({ className }: { className: string }) {
  return (
    <details className="save-dates">
      <summary className={className}>
        <CalendarPlus aria-hidden="true" /> Save the Dates <ChevronDown aria-hidden="true" />
      </summary>
      <a href={googleEvent.href} target="_blank" rel="noopener noreferrer">Google Calendar</a>
      <a href="/baltimore-tech-week.ics" download>Apple / Outlook (.ics)</a>
    </details>
  );
}
