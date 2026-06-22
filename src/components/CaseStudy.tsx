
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
      <section id="case-study" className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center">Loading case study data...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="case-study" className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center text-red-600">Error loading case study data. Please try again later.</div>
        </div>
      </section>
    );
  }

  return (
    <section id="case-study" className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto">
        <h2 className="section-heading text-center">Case Study: The Lion King vs. Spider-Man Turn Off the Dark</h2>
        
        {/* Combined Chart */}
        <div className="mb-12">
          <Card className="border-none shadow-md">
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
        <div className="space-y-8">
          <h2 className="section-heading text-center">Broadway Shows Analysis</h2>
          
          {/* Holiday Spikes */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-broadway-primary mb-4 text-center">Holiday Spikes</h3>
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  A trend across not just these shows but all shows in general is a spike in grosses around the holiday season, specifically the last week of the year. There are also normal peaks around other school breaks, like spring break, and over the summer. This is because there is a large influx of tourists during those times. While the monetary numbers on this graph vary with The Lion King trending higher, the patterns of spikes and dips are mostly consistent across the two shows.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Press and Awards */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-broadway-primary mb-4 text-center">Press and Awards</h3>
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Reviews, press, and awards often make or break a show. The Lion King received amazing reviews and 11 Tony nominations, which it won 6 of (including best musical). These factors set it up for a strong run. In contrast, in the beginning Spider-Man received terrible reviews. Not only that, but it was only nominated for two Tony awards, and won neither. Furthermore, during Spider-Man's run, there were at least 5 major cast member injuries, which led to more bad press throughout the run, and deterred possible audience-members from seeing the show.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* A Deeper Look into the Grosses */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-broadway-primary mb-4 text-center">A Deeper Look into the Grosses</h3>
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  Spider-Man's Broadway run was financially crazy for the industry. The show's production budget was 75 million dollars, the most expensive broadway show to produce to this day. At the end of its run, the show lost investors around 60 million dollars. Even though on the graph, its grosses were not massively under The Lion King, Spider-Man's operating budget of around 1.3 million led to the show mostly just breaking even or losing money each week. While The Lion King's production budget was still expensive ($27.5 million), it's operating budget was more sustainable. This shows that high grosses doesn't necessarily guarantee success when there are other high costs at play.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
