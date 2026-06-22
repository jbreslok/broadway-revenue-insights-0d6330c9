import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useShowData2012 } from '@/hooks/useShowData2012';
import CaseStudyChart from './CaseStudyChart';

const CaseStudy: React.FC = () => {
  const { data: shows2012, isLoading, error } = useShowData2012();

  const lionKingShow = shows2012?.find(show => show.name === "The Lion King");
  const spiderManShow = shows2012?.find(show => show.name === "Spider-Man Turn Off the Dark");

  if (isLoading) {
    return (
      <section id="case-study" className="py-20 px-6 bg-muted/40">
        <div className="container mx-auto">
          <div className="text-center font-light italic text-foreground/60">Loading case study data…</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="case-study" className="py-20 px-6 bg-muted/40">
        <div className="container mx-auto">
          <div className="text-center text-destructive">Error loading case study data. Please try again later.</div>
        </div>
      </section>
    );
  }

  const sections = [
    {
      title: 'Holiday Spikes',
      body: "A trend across not just these shows but all shows in general is a spike in grosses around the holiday season, specifically the last week of the year. There are also normal peaks around other school breaks, like spring break, and over the summer. This is because there is a large influx of tourists during those times. While the monetary numbers on this graph vary with The Lion King trending higher, the patterns of spikes and dips are mostly consistent across the two shows.",
    },
    {
      title: 'Press and Awards',
      body: "Reviews, press, and awards often make or break a show. The Lion King received amazing reviews and 11 Tony nominations, which it won 6 of (including best musical). These factors set it up for a strong run. In contrast, in the beginning Spider-Man received terrible reviews. Not only that, but it was only nominated for two Tony awards, and won neither. Furthermore, during Spider-Man's run, there were at least 5 major cast member injuries, which led to more bad press throughout the run, and deterred possible audience-members from seeing the show.",
    },
    {
      title: 'A Deeper Look into the Grosses',
      body: "Spider-Man's Broadway run was financially crazy for the industry. The show's production budget was 75 million dollars, the most expensive broadway show to produce to this day. At the end of its run, the show lost investors around 60 million dollars. Even though on the graph, its grosses were not massively under The Lion King, Spider-Man's operating budget of around 1.3 million led to the show mostly just breaking even or losing money each week. While The Lion King's production budget was still expensive ($27.5 million), it's operating budget was more sustainable. This shows that high grosses doesn't necessarily guarantee success when there are other high costs at play.",
    },
  ];

  return (
    <section id="case-study" className="py-20 md:py-28 px-6 bg-muted/40">
      <div className="container mx-auto max-w-5xl">
        <p className="editorial-kicker text-center mb-4">Chapter III</p>
        <h2 className="section-heading">Case Study</h2>
        <p className="section-subheading">
          The Lion King vs. Spider-Man: Turn Off the Dark
        </p>

        {/* Combined Chart */}
        <div className="mt-12 mb-16">
          <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
            <CardContent className="p-6">
              <CaseStudyChart
                lionKingShow={lionKingShow || null}
                spiderManShow={spiderManShow || null}
                title="2012 Weekly Gross Comparison"
              />
            </CardContent>
          </Card>
        </div>

        {/* Analysis Section */}
        <div className="space-y-10">
          {sections.map((s, i) => (
            <article key={s.title} className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-accent/30 pt-8">
              <div className="md:col-span-4">
                <p className="editorial-kicker mb-2">Note {String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-serif text-3xl text-primary leading-tight">{s.title}</h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-foreground/85 leading-relaxed text-lg">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
