
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const Introduction: React.FC = () => {
  return (
    <section id="introduction" className="py-12 px-4 md:py-20">
      <div className="container mx-auto max-w-4xl">
        <h2 className="section-heading text-center">The Economics of Broadway</h2>
        <p className="section-subheading text-center text-gray-600">
          Analyzing the financial performance of hit shows and notable flops
        </p>
        
        <Card className="mt-8 border-none shadow-md">
          <CardContent className="p-6 md:p-8">
            <p className="mb-4">
              This independent study explores the economic factors that contribute to Broadway shows' 
              success or failure. By analyzing weekly grosses, ticket prices, and theater capacity, 
              we can identify patterns and draw conclusions about what makes a show financially viable.
            </p>
            <p className="mb-4">
              For this analysis, I've selected three critically acclaimed successes 
              (<span className="font-semibold">Hamilton</span>, <span className="font-semibold">Wicked</span>, 
              and <span className="font-semibold">The Lion King</span>) and three notable commercial failures 
              (<span className="font-semibold">Spider-Man: Turn Off the Dark</span>, 
              <span className="font-semibold">King Kong</span>, and <span className="font-semibold">The Capeman</span>).
            </p>
            <p>
              The interactive visualizations below present weekly gross revenue trends alongside key financial 
              metrics, offering insights into the economic trajectories of these productions.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Introduction;
