import React from 'react';
import { Card, CardContent } from '@/components/ui/card';


const Economics: React.FC = () => {
  return (
    <section id="economics" className="py-20 md:py-28 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <p className="editorial-kicker text-center mb-4">Chapter II</p>
        <h2 className="section-heading">Economics of Broadway</h2>

        {/* Part 1: Raising Money */}
        <div className="mt-16 mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center italic">
            Raising Money for a Broadway Production
          </h3>
          <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
            <CardContent className="p-6 md:p-8 space-y-6">
              <p className="text-lg">Broadway shows have two budgets:</p>

              <div>
                <h4 className="font-serif text-xl text-primary mb-2">The Production Budget</h4>
                <ul className="list-disc list-inside text-foreground/85 space-y-1">
                  <li>What it costs to get to opening night</li>
                  <li>Money is raised by producers from investors</li>
                </ul>
              </div>

              <div>
                <h4 className="font-serif text-xl text-primary mb-2">The Operating Budget</h4>
                <ul className="list-disc list-inside text-foreground/85 space-y-1">
                  <li>Cost to run a show each week</li>
                  <li>ex: salaries, cost to rent the theater, cost to maintain sets, costumes, props, lighting and sound, etc.</li>
                </ul>
              </div>

              <div className="space-y-3 text-foreground/85 border-t border-accent/30 pt-5">
                <p>
                  Prior to recoupment (when 100% of the production budget is returned to the investors),
                  100% of profits (whatever is left over after operating budget is paid) goes to the investors.
                </p>
                <p>
                  After recoupment, 50% is returned to investors, the other 50% goes to producers.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <img
                  src="/lovable-uploads/f6a7b6bc-df3c-43d0-a471-aab457a0860c.png"
                  alt="Broadway producers' cut: Hamilton case study showing projected royalty pool post-recoupment"
                  className="w-full h-auto rounded-sm border border-accent/30"
                />
              </div>
              <div className="text-center">
                <img
                  src="/lovable-uploads/eb1473a8-9445-4e5c-9b3f-c674715ad8f3.png"
                  alt="Average weekly overhead costs for a Broadway musical showing operating expenses"
                  className="w-full h-auto rounded-sm border border-accent/30"
                />
              </div>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-foreground/60 text-center">
              Breglio, 2016, as cited in Dent, 2024
            </p>
          </div>
        </div>

        {/* Part 2: How Broadway Makes Money */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6 text-center italic">
            How Broadway Makes (or Loses) Money
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-4">Where money is made</h4>
                <ul className="list-disc list-inside text-foreground/85 space-y-2">
                  <li>Ticket sales</li>
                  <li>Merchandise</li>
                  <li>Eventually licensing rights to perform the show purchased by schools, community theaters, and professional theaters (almost always after a show closes on broadway)</li>
                  <li>Also if a show starts a U.S. tour or London production</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-4">Costs</h4>
                <ul className="list-disc list-inside text-foreground/85 space-y-2">
                  <li>Operating budget (as previously mentioned)</li>
                  <li>Advertising</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-l-4 border-accent border-y-0 border-r-0 rounded-none bg-accent/10 shadow-none">
            <CardContent className="p-6">
              <p className="text-foreground text-center italic text-lg font-light">
                A show is profitable when its weekly gross exceeds its operating budget, and unprofitable when it falls below.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Part 3: What Affects Grosses */}
        <div>
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-8 text-center italic">
            What Might Affect a Show's Grosses?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-4">In the Show's Direct Control</h4>
                <ul className="space-y-3 text-foreground/85 text-[15px] leading-relaxed">
                  <li><span className="font-semibold text-foreground">Stunt casting.</span> Bringing in a celebrity or returning Broadway star for a limited run reliably spikes ticket demand and average prices.</li>
                  <li><span className="font-semibold text-foreground">Ticket pricing strategy.</span> Premium seats, dynamic pricing, discount codes, TKTS, rush, and digital lottery all shape both gross and the audience mix.</li>
                  <li><span className="font-semibold text-foreground">Marketing campaign.</span> Social-media presence, TikTok clips of show numbers, Times Square out-of-home advertising, and email/CRM to past buyers.</li>
                  <li><span className="font-semibold text-foreground">Production quality and consistency.</span> Maintaining performance standards, swing/understudy depth, and reliable show conditions keeps word-of-mouth from turning negative.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-4">Out of the Show's Control</h4>
                <ul className="space-y-3 text-foreground/85 text-[15px] leading-relaxed">
                  <li><span className="font-semibold text-foreground">Reviews and awards.</span> A <em>New York Times</em> rave or a Best Musical Tony win can extend a run for years; a pan can sink a show in weeks.</li>
                  <li><span className="font-semibold text-foreground">Word of mouth.</span> Audience reactions on TikTok, Instagram, and Reddit increasingly outweigh traditional critics for younger buyers.</li>
                  <li><span className="font-semibold text-foreground">Agent and talent dynamics.</span> When a star's representation pushes hard or a lead departs, casting churn can ripple into marketing and grosses.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-6">
                <h4 className="font-serif text-xl text-primary mb-4">External Factors</h4>
                <ul className="space-y-3 text-foreground/85 text-[15px] leading-relaxed">
                  <li><span className="font-semibold text-foreground">Time of year.</span> Holiday weeks and summer drive tourist-heavy grosses; January and post-Labor Day are historically the softest stretches.</li>
                  <li><span className="font-semibold text-foreground">Macro events.</span> Pandemics, recessions, transit strikes, and weather all suppress walk-up and tourist sales.</li>
                  <li><span className="font-semibold text-foreground">Competing shows.</span> A crowded slate of new openings or a juggernaut next door (e.g. <em>Wicked</em>, <em>Hamilton</em>) splits the available audience.</li>
                  <li><span className="font-semibold text-foreground">Theater size.</span> A 1,900-seat house has a much higher ceiling — and a much higher weekly break-even — than a 600-seat one.</li>
                  <li><span className="font-semibold text-foreground">Target demographic.</span> Family, tourist, and adult-skewing shows each draw from differently-sized pools.</li>
                  <li><span className="font-semibold text-foreground">Tourism and exchange rates.</span> International visitors are a major share of Broadway's audience; a strong dollar or visa slowdowns reduce that pool.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Economics;
