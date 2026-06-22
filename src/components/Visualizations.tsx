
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
      <section id="visualizations" className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center">Loading show data...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="visualizations" className="py-16 px-4 md:px-8 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center text-red-600">Error loading show data. Please try again later.</div>
        </div>
      </section>
    );
  }

  return (
    <section id="visualizations" className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto">
        <h2 className="section-heading">Broadway Shows Analysis</h2>
        <p className="section-subheading text-gray-600">
          Explore the financial data of hit shows and notable flops
        </p>

        <Tabs 
          defaultValue="success" 
          className="w-full"
          onValueChange={(value) => setCategory(value as 'success' | 'failure')}
        >
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="success">Successful Shows</TabsTrigger>
            <TabsTrigger value="failure">Unsuccessful Shows</TabsTrigger>
          </TabsList>
          
          <TabsContent value="success" className="mt-0 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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

        <Separator className="my-8" />
        
        <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm">
          <h3 className="text-2xl font-bold text-broadway-primary mb-6">
            Weekly Gross Revenue Analysis
          </h3>
          <ShowChart show={category === selectedShow?.type ? selectedShow : null} />
        </div>
      </div>
    </section>
  );
};

export default Visualizations;
