import type { MetadataRoute } from "next";
import { communitySponsorLive, site } from "@/lib/site";

const paths = [
  "",
  ...(communitySponsorLive ? ["/community"] : []),
  "/about",
  "/schedule",
  "/partners",
  "/sponsors",
  "/community-events",
  "/faq",
  "/tickets",
  "/conduct",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date("2026-12-18"),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
