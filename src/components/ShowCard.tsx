
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShowDataAPI } from '@/hooks/useShowData';

interface ShowCardProps {
  show: ShowDataAPI;
  onClick: () => void;
  active: boolean;
}

const ShowCard: React.FC<ShowCardProps> = ({ show, onClick, active }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card 
      className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
        active 
          ? 'border-2 border-broadway-accent shadow-md' 
          : 'border border-gray-200'
      }`}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg md:text-xl" style={{ color: show.color }}>
            {show.name}
          </CardTitle>
          <Badge 
            variant={show.type === 'success' ? 'default' : 'destructive'}
            className={`${
              show.type === 'success' 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-broadway-highlight hover:bg-red-700'
            }`}
          >
            {show.type === 'success' ? 'Hit' : 'Miss'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-sm space-y-1.5">
          <p>
            <span className="font-medium">Avg. Weekly:</span> {formatCurrency(show.averageWeeklyGross)}
          </p>
          <p>
            <span className="font-medium">Peak:</span> {formatCurrency(show.highestGrossingWeek.amount)}
          </p>
          <p>
            <span className="font-medium">Avg. Capacity:</span> {(show.averageCapacity * 100).toFixed(1)}%
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ShowCard;
