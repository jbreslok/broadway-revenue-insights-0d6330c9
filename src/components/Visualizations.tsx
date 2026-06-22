
import React, { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useShowData } from '@/hooks/useShowData';
import ShowCard from './ShowCard';
import ShowChart from './ShowChart';

const Visualizations: React.FC = () => {
  const { data: shows, isLoading, error } = useShowData();
  const [selectedShow, setSelectedShow] = useState<any>(null);
  const [category, setCategory] = useState<'success' | 'failure'>('success');
  
  const successShows = shows?.filter(show => show.type === 'success') || [];
  const failureShows = shows?.filter(show => show.type === 'failure') || [];

  // Effect to set initial selected show when data loads
  useEffect(() => {
    if (shows && shows.length > 0) {
      if (category === 'success' && successShows.length > 0) {
        const lionKing = successShows.find(show => show.name === "The Lion King") || successShows[0];
        setSelectedShow(lionKing);
      } else if (category === 'failure' && failureShows.length > 0) {
        const capeman = failureShows.find(show => show.name === "The Capeman") || failureShows[0];
        setSelectedShow(capeman);
      }
    }
  }, [shows, category]);

  // Effect to update selected show when category changes
  useEffect(() => {
    if (shows && shows.length > 0) {
      if (category === 'success' && successShows.length > 0) {
        const lionKing = successShows.find(show => show.name === "The Lion King") || successShows[0];
        setSelectedShow(lionKing);
      } else if (category === 'failure' && failureShows.length > 0) {
        const capeman = failureShows.find(show => show.name === "The Capeman") || failureShows[0];
        setSelectedShow(capeman);
      }
    }
  }, [category]);

  if (isLoading) {
    return (
      <section id="visualizations" className="py-20 px-6 bg-muted/40">
        <div className="container mx-auto">
          <div className="text-center font-light italic text-foreground/60">Loading show data…</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="visualizations" className="py-20 px-6 bg-muted/40">
        <div className="container mx-auto">
          <div className="text-center text-destructive">Error loading show data. Please try again later.</div>
        </div>
      </section>
    );
  }

  return (
    <section id="visualizations" className="py-20 md:py-28 px-6 bg-muted/40">
      <div className="container mx-auto max-w-6xl">
        <p className="editorial-kicker text-center mb-4">Chapter I</p>
        <h2 className="section-heading">Broadway Shows Analysis</h2>
        <p className="section-subheading">
          Explore the financial data of hit shows and notable flops
        </p>

        <Tabs
          defaultValue="success"
          className="w-full mt-12"
          onValueChange={(value) => setCategory(value as 'success' | 'failure')}
        >
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-10 bg-background border border-accent/40 rounded-sm">
            <TabsTrigger value="success" className="uppercase tracking-[0.15em] text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-sm">Successful Shows</TabsTrigger>
            <TabsTrigger value="failure" className="uppercase tracking-[0.15em] text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-sm">Unsuccessful Shows</TabsTrigger>
          </TabsList>

          <TabsContent value="success" className="mt-0 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {successShows.map((show) => (
                <ShowCard
                  key={show.id}
                  show={show}
                  onClick={() => setSelectedShow(show)}
                  active={selectedShow?.id === show.id && category === 'success'}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="failure" className="mt-0 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
              {failureShows.map((show) => (
                <ShowCard
                  key={show.id}
                  show={show}
                  onClick={() => setSelectedShow(show)}
                  active={selectedShow?.id === show.id && category === 'failure'}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Separator className="my-10 bg-accent/40" />

        <div className="bg-card p-6 md:p-8 border border-accent/40 rounded-sm">
          <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6">
            Weekly Gross Revenue Analysis
          </h3>
          <ShowChart show={category === selectedShow?.type ? selectedShow : null} />
        </div>
      </div>
    </section>
  );
};

export default Visualizations;

