# Baltimore Tech Week marketing and sales QA

December 23, 2026 · Live site and local release candidate

## Release decision

Hold promotion of the revised host packages until the application forms match. The live hosting page still shows Community and Featured packages, an off-site option and separate sponsorship. The local version consolidates three tiers. Both versions point buyers to older forms.

## Correct the application handoff first

| Destination | Observed on the first page in Chrome | Required for the revised offer |
|---|---|---|
| [Community](https://tally.so/r/M15Ob8) | Roundtables and workshops run 45 minutes. | Community Host · $250 · up to 20. Offer a 30-minute talk, workshop or product demo. |
| [Signature Host](https://tally.so/r/Vp8lZj) | Featured Host offers panels and roundtables. Workshops show 20 seats and 45 minutes. | Signature Host · $500 · up to 75. Same formats and duration as Community. Lead with featured placement, dedicated promotion and priority scheduling. |
| [Current sponsorship form](https://tally.so/r/aOGx1W) | Three sponsor tiers. $1,000 buys Supporting Sponsor. Presenting Sponsor is $2,500. | Create a dedicated Presenting Host application. $1,000 · up to 75 · 30-minute panel or roundtable. Include speed networking. Keep festival sponsorship inquiries separate. |

Use new form links for the new offer so current applicants retain their terms. Update the two links in lib/hosting.ts and the sponsor destination in components/HostBoard.tsx, including the production environment override. Review earlier agreements individually.

### Suggested Presenting Host form

**Presenting Host · $1,000**

Lead a 30-minute panel or roundtable for up to 75 people at 4MLK on April 27 or 28. Your team leads the discussion. Baltimore Tech Week provides the room, AV, promotion and presenter credit. Apply by Friday, March 5, 2027. No payment is due today.

1. Choose a panel, discussion roundtable or speed networking roundtable.
2. What’s your working title? Who should attend and what will they take away?
3. Who will lead the conversation? For panels, list the moderator and up to three panelists if known.
4. Which dates and times work for your team?
5. Enter your organization, contact name and email.

**Button** — Apply as a Presenting Host

**Confirmation** — Thanks for applying. We’ll review the topic and timing and email you about next steps. Your spot is confirmed after approval and payment.

## Ticket conversion

- Direct Chrome check showed $50 general and $25 student, with a calendar action before sales open. An older web result showed $30. Verify the live checkout price before sharing campaigns.
- The release candidate opens sales December 25 at midnight Eastern only if a checkout URL is configured and sold-out mode is off. Confirm the checkout URL in the deployed build. A missing link leaves visitors seeing “soon.”
- Before launch, make email updates primary and calendar saving secondary. Verify the signup storage and confirmation before enabling the form. After launch, keep pricing and student rules visible before checkout.
- Clarify that a pass covers the festival and that individual rooms have limits. Give buyers one practical example of what they can do without publishing a provisional schedule.

## Host sales and growth

- Use “Apply to host” with the tier name on each card. Put “No payment today. We review your event before you pay.” above the buttons. Offer one optional 15-minute call below the cards. The current call request opens email.
- Give each tier a concrete example. Community can demonstrate a tool in a small group. Signature Host can teach a workshop with dedicated promotion. Presenting can convene an employer roundtable with presenter credit.
- With permission, show three confirmed hosts and their topics near the application buttons. Keep tentative times and individual payments private.
- Start with six unique host referral links and one for each confirmed distribution partner. Example path /?utm_source=host01&utm_medium=partner&utm_campaign=btw2027. Use separate links for host recruitment and ticket referrals. Verify attribution survives consent, navigation, Tally and checkout. The code passes campaign tags after analytics consent. End-to-end attribution is unverified.
- Review weekly by channel. Track applications per hosting page visitor, paid hosts per approved application, paid tickets per checkout start, and committed versus collected revenue. Separate referral sources from direct or unknown traffic. Establish a baseline before setting conversion targets.

## Release checks

- [ ] On phone and desktop, follow all three buttons. Match name, price, room size, duration and eligible formats through confirmation.
- [ ] Verify applications reach the correct inbox and retain the selected package. Use test records only.
- [ ] Confirm the ticket flow before launch, after launch and when sold out. Check both general and student totals.
- [ ] Confirm Monday coworking ends at noon everywhere, including the FAQ. Verify old sponsor and off-site links resolve to the intended hosting page.
- [ ] Confirm the publicity plan before promising an exact schedule release date.
- [ ] Validate referral attribution with analytics consent accepted and declined.

Scope covered public copy, first-page browser checks, local code and generated links. No forms were submitted, no purchases made and no private analytics or production settings accessed.
