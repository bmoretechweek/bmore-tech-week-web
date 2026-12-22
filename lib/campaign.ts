const key = "btw-campaign";
const fields = ["utm_source","utm_medium","utm_campaign","utm_content","ref"];

export function trackCampaign(allowed: boolean) {
  try {
    if (!allowed) {
      sessionStorage.removeItem(key);
      return;
    }
    const input = new URLSearchParams(location.search);
    const tags = new URLSearchParams();
    for (const field of fields) {
      const value = input.get(field);
      if (value && /^[a-z0-9_-]{1,60}$/i.test(value)) tags.set(field, value);
    }
    if (tags.size) sessionStorage.setItem(key, tags.toString());
  } catch { return; }

  function decorate(event: MouseEvent) {
    const link = event.target instanceof Element && event.target.closest("a");
    if (!(link instanceof HTMLAnchorElement)) return;
    const url = new URL(link.href);
    const checkout = process.env.NEXT_PUBLIC_TICKET_URL?.trim();
    if (url.hostname !== "tally.so" && link.href !== checkout) return;
    const original = link.href;
    const tags = new URLSearchParams(sessionStorage.getItem(key) || "");
    for (const field of fields) {
      const value = tags.get(field);
      if (value && !url.searchParams.has(field)) url.searchParams.set(field,value);
    }
    link.href = url.href;
    setTimeout(() => { link.href = original; }, 0);
  }
  document.addEventListener("click", decorate, true);
  return () => document.removeEventListener("click", decorate, true);
}
