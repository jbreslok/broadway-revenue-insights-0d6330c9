

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import EconomicsCarousel from './EconomicsCarousel';

const Economics: React.FC = () => {
  return (
    <section id="economics" className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto">
        <h2 className="section-heading text-center">Economics of Broadway</h2>
        
        {/* Part 1: Raising Money */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-broadway-primary mb-6 text-center">
            Raising Money for a Broadway Production
          </h3>
          <Card className="border-none shadow-md">
            <CardContent className="p-6 md:p-8">
              <p className="mb-4">
                Broadway shows have two budgets:
              </p>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-broadway-primary mb-2">The Production Budget</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>What it costs to get to opening night</li>
                  <li>Money is raised by producers from investors</li>
                </ul>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-broadway-primary mb-2">The Operating Budget</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Cost to run a show each week</li>
                  <li>ex: salaries, cost to rent the theater, cost to maintain sets, costumes, props, lighting and sound, etc.</li>
                </ul>
              </div>
              
              <div className="space-y-3 text-gray-700">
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

          {/* Images and Citation */}
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <img 
                  src="/lovable-uploads/f6a7b6bc-df3c-43d0-a471-aab457a0860c.png" 
                  alt="Broadway producers' cut: Hamilton case study showing projected royalty pool post-recoupment"
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
              <div className="text-center">
                <img 
                  src="/lovable-uploads/eb1473a8-9445-4e5c-9b3f-c674715ad8f3.png" 
                  alt="Average weekly overhead costs for a Broadway musical showing operating expenses"
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center italic">
              Breglio, 2016, as cited in Dent, 2024
            </p>
          </div>
        </div>

        {/* Part 2: How Broadway Makes Money */}
        <div className="mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-broadway-primary mb-6 text-center">
            How Broadway Makes (or Loses) Money
          </h3>
          
          {/* Two-column layout for Where money is made and Costs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Where money is made column */}
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-broadway-primary mb-4">Where money is made</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Ticket sales</li>
                  <li>Merchandise</li>
                  <li>Eventually licensing rights to perform the show purchased by schools, community theaters, and professional theaters (almost always after a show closes on broadway)</li>
                  <li>Also if a show starts a U.S. tour or London production</li>
                </ul>
              </CardContent>
            </Card>

            {/* Costs column */}
            <Card className="border-none shadow-md">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold text-broadway-primary mb-4">Costs</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Operating budget (as previously mentioned)</li>
                  <li>Advertising</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-md bg-broadway-accent/10">
            <CardContent className="p-6">
              <p className="text-gray-700 text-center">
                A show is profitable when its weekly gross exceeds its operating budget, and unprofitable when it falls below.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Part 3: What Affects Grosses */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-broadway-primary mb-8 text-center">
            What Might Affect a Show's Grosses?
          </h3>
          
          <EconomicsCarousel />
        </div>
      </div>
    </section>
  );
};

export default Economics;

