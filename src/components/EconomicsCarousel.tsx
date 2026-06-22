
import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';

const EconomicsCarousel: React.FC = () => {
  const directControlFactors = [
    {
      title: 'Famous Cast Member',
      description: '("stunt casting")'
    },
    {
      title: 'Ticket Pricing',
      description: '(discounts, rush/lottery tickets)'
    },
    {
      title: 'Marketing Campaign',
      description: '(social media, etc.)'
    }
  ];

  const outOfControlFactors = [
    {
      title: 'Reviews and Awards',
      description: '(big newspapers, The Tony Awards)'
    },
    {
      title: 'Word Of Mouth',
      description: '(especially on social media)'
    }
  ];

  const externalFactors = [
    {
      title: 'Time of Year',
      description: '(high amounts of tourism during holiday season and summer)'
    },
    {
      title: 'Pandemic/Recession',
      description: '(world events)'
    },
    {
      title: 'Competing Shows',
      description: ''
    },
    {
      title: 'Theater Size',
      description: ''
    },
    {
      title: 'Audience Demographic Show is Targeting',
      description: ''
    }
  ];

  const CarouselSection = ({ title, factors }: { title: string; factors: { title: string; description: string }[] }) => (
    <div className="mb-12">
      <h4 className="text-2xl font-semibold text-broadway-primary mb-8 text-center">{title}</h4>
      <div className="relative max-w-2xl mx-auto">
        <Carousel className="w-full">
          <CarouselContent>
            {factors.map((factor, index) => (
              <CarouselItem key={index} className="basis-full">
                <div className="p-2">
                  <Card className="h-64 hover:shadow-xl transition-all duration-300 border-2 hover:border-broadway-accent">
                    <CardContent className="flex flex-col items-center justify-center p-8 h-full text-center">
                      <h5 className="text-2xl font-bold text-broadway-text mb-4 leading-tight">{factor.title}</h5>
                      {factor.description && (
                        <p className="text-lg text-gray-600 leading-relaxed">{factor.description}</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </div>
    </div>
  );

  return (
    <div className="space-y-12">
      <CarouselSection title="In the Show's Direct Control:" factors={directControlFactors} />
      <CarouselSection title="Out of the Show's Control:" factors={outOfControlFactors} />
      <CarouselSection title="External Factors and Miscellaneous:" factors={externalFactors} />
    </div>
  );
};

export default EconomicsCarousel;
