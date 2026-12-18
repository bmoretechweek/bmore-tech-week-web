# Baltimore Tech Week visual direction

## Reference

- Source: [Baltimore Tech Week homepage](https://www.bmoretechweek.com/)
- Captured with Firecrawl on December 10, 2026; full-page desktop screenshot metadata: 1440 × 3925 px.
- The screenshot capture is [available here](https://storage.googleapis.com/firecrawl-scrape-media/screenshot-cda4d16e-6233-47ae-a21d-b28f0ea60eef.png?GoogleAccessId=fire-engine%40firecrawl.iam.gserviceaccount.com&Expires=1797554155&Signature=hhoojaSanbCi%2BzOa9fg1z2zDXt1WoLvSEjZXbiY3%2FHaqmtGLaX8x%2BErWRbV6EAomw6d0u2%2BvqEyeN6wOBDDAIHjPk2pvQJxwe9AxLmyF5AAcElpaoMjAOf%2BStHXD9R5gxV2OuyrqXGe5P9XIjeULh5KmqQ3UV9UVAtSW5SQI6aI9MTSwIb3OxTiThXDVk35enN0beJHcLFRxCtQuSnOufMsOjjBpPKM8VahkdvWcB9yS23Murd4dOzDv%2BlA4l%2FhZUOKHRgr9g8VfK1dfynLnWZvW4Ad7a3o2IkkfptXs%2BpCjCawlHOFNFSXngy4iMN58LzGUmUKS8RYbHwsl5Doj2A%3D%3D).
- Firecrawl branding extraction supplied the palette and font names. The live page text contains event details that may not match the local 2027 plan; reuse the visual identity only, not its program copy.
- No mobile capture or interaction-state capture was available.

## Extracted palette

| Role | Value |
| --- | --- |
| Harbor-night background | `#07141F` |
| Warm paper | `#F3EAD7` |
| Harbor gold / primary action | `#E2B13C` |
| Light text on dark | `#F4F7FC` |
| Ink text on paper | `#16120C` |
| Input surface | `#FFFDF8` |

These values were returned by the branding extractor. Use proportional sans-serif type for labels, locations and dates throughout the site.

## Implementation direction

- Preserve the existing harbor illustration and sunset-to-night scroll as the signature hero.
- Use warm paper and ink for a single editorial overview, with the three dates presented as a slim timeline alongside the introduction.
- Follow with one harbor-night section that pairs the two currently open participation paths with a single email signup.
- Prefer generous whitespace, a restrained system-sans typographic hierarchy and thin rules over repeated full-width cards or slide-like panels.
- Keep navigation to a Baltimore Tech Week home link, `Dates`, and `Get involved`; the latter leads to the two active application paths on the homepage.
- Use direct language for mixed audiences: explain what people can do at the event without assuming a programming background.

## Festival guide · December 18, 2026

The current homepage below the harbor supersedes the original implementation direction above. The reference is [Meng To’s Aura gallery](https://www.aura.build/meng). I inspected the full desktop capture and the rendered gallery markup via Firecrawl. The profile page uses Inter, compact controls, 16px grid gaps, rounded previews, fine borders and small captions. Its individual template previews represent different styles. No single template was selected. The source capture is temporary and no Aura artwork is bundled.

The guide keeps the site's cream paper, navy and gold. Space Grotesk sets headings and controls, Figtree sets dates, and system sans sets descriptions. These are local design choices. The three date posters use original curves and a repeating grain tile. Keep date information in HTML. The three posters stack on small screens. A single Festival Guide link leads to the overview and day previews. The harbor intro remains independent of these styles.
