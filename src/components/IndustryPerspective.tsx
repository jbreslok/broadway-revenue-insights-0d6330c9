import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const IndustryPerspective: React.FC = () => {
  return (
    <section id="industry-perspective" className="py-20 md:py-28 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <p className="editorial-kicker text-center mb-4">Chapter III</p>
        <h2 className="section-heading">Industry Perspective</h2>

        <p className="mt-6 text-center font-serif text-xl md:text-2xl italic text-foreground/80 max-w-3xl mx-auto leading-relaxed">
          A conversation with <span className="text-primary not-italic font-semibold">BJ Holt</span>,
          General Manager of <em>Chicago</em> on Broadway — previously GM of the <em>Chicago</em> national
          tour and the London production — on what it actually takes to run a show.
        </p>

        {/* a. Org structure */}
        <div className="mt-16 mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center italic">
            How a Broadway Show Is Structured
          </h3>
          <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
            <CardContent className="p-6 md:p-8">
              <ol className="space-y-5">
                <li className="border-l-2 border-accent pl-5">
                  <h4 className="font-serif text-xl text-primary">Producer</h4>
                  <p className="text-foreground/85 leading-relaxed">
                    Guides the creative team — director, designers, composer — and is ultimately
                    responsible for raising the capital and understanding, at a high level, where
                    that money goes.
                  </p>
                </li>
                <li className="border-l-2 border-accent pl-5">
                  <h4 className="font-serif text-xl text-primary">Executive Producer</h4>
                  <p className="text-foreground/85 leading-relaxed">
                    The day-to-day conduit between the producer and the general manager. First
                    stop for authorizations; often makes the call in tandem with the GM.
                  </p>
                </li>
                <li className="border-l-2 border-accent pl-5">
                  <h4 className="font-serif text-xl text-primary">General Manager</h4>
                  <p className="text-foreground/85 leading-relaxed">
                    Owns budgets, contracts, hiring, the production schedule, and the recoupment
                    schedule. Hires and oversees the production manager, casting agent, and
                    company managers.
                  </p>
                </li>
                <li className="border-l-2 border-accent pl-5">
                  <h4 className="font-serif text-xl text-primary">Company Manager</h4>
                  <p className="text-foreground/85 leading-relaxed">
                    Runs the day-to-day of one production — payroll, house seats, workers' comp,
                    nightly box-office reconciliation, weekly theater settlement. On tour, also
                    owns travel and housing.
                  </p>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* b. What the GM owns */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center italic">
            What the General Manager Actually Owns
          </h3>
          <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
            <CardContent className="p-6 md:p-8">
              <ul className="list-disc list-inside text-foreground/85 space-y-2 leading-relaxed">
                <li>Drafting the <strong>production</strong> and <strong>operating</strong> budgets in tandem with the producers, with explicit assumptions the producers sign off on.</li>
                <li>Building the <strong>recoupment schedule</strong> — when investors are projected to be paid back.</li>
                <li>Overseeing the <strong>production schedule</strong> so costume and set builds stay on track for load-in.</li>
                <li>Hiring within the approved budget once casting hands over a "hire sheet."</li>
                <li>Sitting above multiple company managers running individual productions in parallel.</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* c. Weekly money loop */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center italic">
            The Weekly Money Loop
          </h3>
          <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
            <CardContent className="p-6 md:p-8">
              <ul className="list-disc list-inside text-foreground/85 space-y-2 leading-relaxed">
                <li>After <strong>every performance</strong>, the company manager and the house treasurer review and sign off on the gross and deductions.</li>
                <li>At the end of <strong>every week</strong>, a <strong>theater settlement</strong> reconciles costs and revenue with the house.</li>
                <li>Every expense is <strong>coded to a budget line</strong>; miscoding distorts the operating reports the GM relies on to manage the show.</li>
              </ul>
              <p className="mt-5 text-sm italic text-foreground/70">
                This is the mechanism behind the rule from the previous chapter: a show is profitable
                the week its gross exceeds its operating budget, and unprofitable the week it falls below.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* d. Tools & skills */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center italic">
            Tools &amp; Skills the Business Actually Uses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-3">Hard skills</h4>
                <ul className="list-disc list-inside text-foreground/85 space-y-2 leading-relaxed">
                  <li><strong>Excel</strong> — heavily used; proficiency expected.</li>
                  <li><strong>Word</strong> and clear written communication.</li>
                  <li><strong>QuickBooks / Quicken</strong> for check-writing and coding every expense to a budget line.</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-3">Soft skills</h4>
                <ul className="list-disc list-inside text-foreground/85 space-y-2 leading-relaxed">
                  <li><strong>Negotiation</strong> — and the ability to disagree without telling someone they're wrong.</li>
                  <li><em>"For every problem there's a solution — we just have to figure out what it is."</em></li>
                  <li>Creative teams are generally easier counterparts than talent agents.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* e. AI pull-quote */}
        <Card className="border-l-4 border-accent border-y-0 border-r-0 rounded-none bg-accent/10 shadow-none">
          <CardContent className="p-6 md:p-8">
            <p className="font-serif text-xl md:text-2xl italic text-foreground leading-snug">
              "In the entertainment industry, AI is more hated than loved… a lot of times this stuff
              comes up with stuff that's wrong."
            </p>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-foreground/70">— BJ Holt</p>
            <p className="mt-5 text-foreground/85 leading-relaxed">
              Today, AI-generated proposals are easy to spot inside a Broadway management office —
              and poorly received. Whatever the next five years bring, the current bar for trusted
              work is still entirely human.
            </p>
          </CardContent>
        </Card>

        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-foreground/60 text-center">
          Source: Holt, BJ. Interview by Jake Breslow, 2026.
        </p>
      </div>
    </section>
  );
};

export default IndustryPerspective;
