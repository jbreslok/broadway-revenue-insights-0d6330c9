## 1. Replace the carousel with grouped bullet lists

**File:** `src/components/Economics.tsx`
- Remove the `<EconomicsCarousel />` import and usage in Part 3 ("What Might Affect a Show's Grosses?").
- Replace with a 3-column (md+) / stacked (mobile) grid of three editorial cards, one per category, styled to match the existing `border border-accent/40 rounded-sm bg-card` pattern (same as the "Where money is made" / "Costs" cards above).
- Each card has a serif `text-primary` heading and a `list-disc list-inside` bulleted list. Each bullet has a bold lead phrase plus 1–2 sentences expanding on it (Jake's own framing, lightly edited).

**File:** `src/components/EconomicsCarousel.tsx`
- Delete (no longer referenced).

### Content for the three cards

**In the Show's Direct Control**
- **Stunt casting** — Bringing in a celebrity or returning Broadway star (e.g. a Hollywood name on a limited run) reliably spikes ticket demand and average prices.
- **Ticket pricing strategy** — Premium seats, dynamic pricing, discount codes, TKTS, rush, lottery, and digital lottery all shape both gross and the audience mix.
- **Marketing campaign** — Social-media presence, TikTok clips of show numbers, out-of-home advertising in Times Square, and email/CRM to past buyers.
- **Production quality and consistency** *(new)* — Maintaining performance standards, swing/understudy depth, and reliable show conditions keeps word-of-mouth from turning negative.

**Out of the Show's Control**
- **Reviews and awards** — A *New York Times* rave or a Best Musical Tony win can extend a run for years; a pan can sink a show in weeks.
- **Word of mouth** — Audience reactions on TikTok, Instagram, and Reddit increasingly outweigh traditional critics for younger buyers.
- **Agent and talent dynamics** *(new, drawn from the BJ Holt call)* — When a star's representation pushes hard or a lead departs, casting churn can ripple into marketing and grosses.

**External Factors**
- **Time of year** — Holiday weeks and summer drive tourist-heavy grosses; January and post-Labor Day are historically the softest stretches.
- **Macro events** — Pandemics, recessions, transit strikes, and weather events all suppress walk-up and tourist sales.
- **Competing shows** — A crowded slate of new openings or a juggernaut next door (e.g. *Wicked*, *Hamilton*) splits the available audience.
- **Theater size** — A 1,900-seat house has a much higher ceiling — and a much higher weekly break-even — than a 600-seat one.
- **Target demographic** — Family shows, tourist shows, and adult-skewing plays each draw from different, differently-sized pools.
- **Tourism and exchange rates** *(new)* — International visitors are a major share of Broadway's audience; a strong dollar or visa slowdowns reduce that pool.

---

## 2. New section: "Industry Perspective: BJ Holt"

Add a new section drawing on the transcript, placed in `src/pages/Index.tsx` between `<Economics />` and `<CaseStudy />`.

**New file:** `src/components/IndustryPerspective.tsx`
- Section id `industry-perspective`, cream background, same editorial pattern as other chapters: `editorial-kicker` ("Chapter III"), `section-heading` ("Industry Perspective"), italic dek introducing BJ Holt as the General Manager of *Chicago* on Broadway (and previously the Chicago tour and Chicago London), interviewed by Jake on the management and economics of running a show.
- Renumber the downstream chapters in their components (`CaseStudy.tsx` → Chapter IV, `Simulator.tsx` → Chapter V) so the kickers stay in order.

### Subsections inside the new component

**a. How a Broadway show is structured**
Editorial card with a labeled ladder: Producer → Executive Producer → General Manager → Company Manager. Each level gets a one-sentence description from the call: producer guides the creative team and raises capital; executive producer is the day-to-day conduit to the GM; GM owns budgets, contracts, hiring, and the recoupment schedule; company manager runs the day-to-day of one production (payroll, box-office settlement, house seats, workers' comp, theater settlement each week).

**b. What the General Manager actually owns**
Bullet list pulled from the transcript:
- Drafting the production and operating budgets in tandem with the producers, with explicit assumptions the producers sign off on.
- Building the **recoupment schedule** — when investors are projected to be paid back.
- Overseeing the production schedule (e.g. costume and set build deadlines so load-in stays on track).
- Hiring within an approved budget once casting hands over a "hire sheet."
- Sitting above multiple company managers running individual productions.

**c. The weekly money loop** (directly reinforces the existing "weekly gross vs. operating budget" point in the Economics section)
- After every performance, the company manager and the house treasurer review and sign off on the gross and deductions.
- At the end of every week, a **theater settlement** reconciles costs and revenue with the house.
- Every expense is coded to a budget line; miscoding distorts the operating reports the GM uses to manage the show.

**d. Tools and skills the business actually uses**
Two-column card:
- *Hard skills* — Excel (heavily), Word, clear written communication, QuickBooks / Quicken for check-writing and expense coding.
- *Soft skills* — Negotiation, and the ability to disagree without telling someone they're wrong ("for every problem there's a solution — we just have to figure out what it is"). Note that creative teams are generally easier counterparts than talent agents.

**e. AI in theater (pull-quote)**
Accent-bordered pull-quote styled like the existing italic callout in Economics:
> "In the entertainment industry, AI is more hated than loved… a lot of times this stuff comes up with stuff that's wrong." — BJ Holt
Followed by a one-sentence frame explaining that, today, AI-generated proposals are easy to spot and poorly received in Broadway management offices.

**f. Attribution line**
Small uppercase tracked caption at the bottom: "Source: Holt, BJ. Interview by Jake Breslow, 2026."

---

## 3. Works Cited entry

**File:** `src/components/WorksCited.tsx`
- Insert, in alphabetical order (between the existing Glassman and Lynch entries):
  `Holt, BJ. The General Manager's Role on Broadway. Interview by Jake Breslow, 2026.`

---

## 4. Wiring

**File:** `src/pages/Index.tsx`
- Import `IndustryPerspective` and render it between `<Economics />` and `<CaseStudy />`.

**File:** `src/components/Header.tsx`
- Add a nav link to `#industry-perspective` labeled "Industry" (or "Interview") so the new chapter is reachable from the sticky nav.

---

## Out of scope
- No data, hook, or chart changes.
- No restructuring of Economics part 1 or part 2.
- No new dependencies.
- Exact wording of the date on the Holt citation can be tightened if you want a specific month/day — say the word and I'll adjust.
