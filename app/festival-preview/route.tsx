import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const harbor = await readFile("public/images/harbor-sunset.jpg", "base64");
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#07141f", color: "#f3ead7" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "36px 52px" }}>
        <strong style={{ fontSize: 64, letterSpacing: -3 }}>{site.name}</strong>
        <span style={{ fontSize: 36, color: "#e2b13c" }}>{site.dates}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/jpeg;base64,${harbor}`} width="1200" height="490" style={{ objectFit: "cover" }} alt="" />
    </div>,
    { width: 1200, height: 630 },
  );
}
