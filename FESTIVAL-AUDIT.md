# Baltimore Tech Week launch review

## Priorities and site map

1. Before launch, verify the three separate Tally forms for Featured Host ($500), Community Host ($250) and Tuesday evening independent listings ($50). Check the form confirmation, notification recipient and consent language. A request does not confirm a booking.
2. Connect the ticket provider and email backend. The December 25 Eastern switch requires NEXT_PUBLIC_TICKET_URL at build time. Keep NEXT_PUBLIC_SIGNUP_ENABLED off until SUBMISSIONS_ORIGIN points at a distinct, tested HTTPS backend. The legacy applications and venue endpoints also use this setting. Never point it at this deployment. Require university .edu addresses in student checkout, verify age and enrollment, and check ID at registration. Set a shared limit of 175 paid tickets across general and student sales in checkout. Verify capacity separately. Decide refunds, session RSVPs and sponsor allocations. The current brief includes kickoff and closing in both passes.
3. Confirm the venue calendar, occupancy rules, lunch, the internal 15-minute setup buffer between sessions and existing commitments before offering times. Keep a shared register covering both rooms and all building occupants. Do not infer ticket inventory from room capacities. Use a waitlist at capacity.
4. Publish only confirmed sessions in lib/site.ts. The guide displays day, format and topic filters when entries exist. Add accessibility and registration information. Confirm the kickoff location.

The homepage leads to About, Festival Guide, hosting at 4MLK or an independent venue, Sponsors, FAQ and Tickets. About contains the founder story and local service inquiries. The guide contains photos and directions. Sponsor inquiries open email drafts. The site does not record draft creation as a submitted lead.

## Proposed first-year sponsor inventory

Internal estimates in USD for discussion only. All assets are on hold until approved. Costs are planning allowances, excluding staff time.

| Asset | Ask | Proposed limit | Benefits | Staffing | Estimated cost | Check before offering |
| --- | ---: | ---: | --- | --- | ---: | --- |
| Digital guide | 1500 | 1 | Guide credit and opt-in link | Web editor | 100 | Existing visibility commitments |
| Career connections | 3000 | 1 | Recruitment table and opt-in career resource | Coordinator and recruiter | 400 | Space, accessibility and employer exclusivity |
| Networking lounge | 5000 | 1 | Lounge signage and a hosted networking break | Floor lead and two hosts | 1000 | Venue branding, catering rights and traffic flow |

## Review and onboarding

Review applications for a clear audience, learning outcome and practical exercise for workshops. Ask panel applicants whether they need introductions. Check availability against existing bookings before contacting a host. Record decisions privately. Confirm payment independently before issuing confirmation. Send confirmed hosts their time, room, AV details, setup window, registration instructions, accessibility contact and deadlines for speaker bios, logos and promotional material. Ask for one resource or opportunity to share.

## Verification and gaps

Local checks cover package parsing and invalid requests, production compilation, application link destinations and page content. No real forms, emails, purchases, or database updates were submitted. Test the external form manually for both packages, workshop and panel branching, duplicate requests, independent events and mobile completion. Test consent withdrawal, keyboard navigation, mobile menus, contrast and reduced motion in a browser before launch.

Automated slot locking, hold expiry, payment webhooks, email confirmations, check-in limits, admin workflows and external conversion attribution are not connected. Test concurrent requests, full rooms, expired holds, abandoned payment and duplicate callbacks before enabling automatic confirmations. Count confirmed sales from provider records only. Browser analytics require opt-in. Compare weekly package choices, valid applications, completed bookings, revenue by source, subscriber and ticket counts. No conversion lift has been measured.
