
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShowDataAPI } from '@/hooks/useShowData';

interface ShowDetailsCardProps {
  show: ShowDataAPI | null;
}

const ShowDetailsCard: React.FC<ShowDetailsCardProps> = ({ show }) => {
  if (!show) return null;
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className="shadow-md border-t-4" style={{ borderTopColor: show.color }}>
      <CardHeader className="pb-2">
        <CardTitle className="text-xl md:text-2xl" style={{ color: show.color }}>
          {show.name} Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="stat-card border-l-broadway-primary">
            <h4 className="text-sm text-gray-500 uppercase font-medium">Average Weekly Gross</h4>
            <p className="text-2xl font-bold mt-1">
              {formatCurrency(show.averageWeeklyGross)}
            </p>
          </div>
          
          <div className="stat-card border-l-green-600">
            <h4 className="text-sm text-gray-500 uppercase font-medium">Highest Grossing Week</h4>
            <p className="text-lg md:text-xl font-bold mt-1">
              {formatCurrency(show.highestGrossingWeek.amount)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {show.highestGrossingWeek.date}
            </p>
          </div>
          
          <div className="stat-card border-l-broadway-highlight">
            <h4 className="text-sm text-gray-500 uppercase font-medium">Lowest Grossing Week</h4>
            <p className="text-lg md:text-xl font-bold mt-1">
              {formatCurrency(show.lowestGrossingWeek.amount)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {show.lowestGrossingWeek.date}
            </p>
          </div>
          
          <div className="stat-card border-l-broadway-accent">
            <h4 className="text-sm text-gray-500 uppercase font-medium">Average Ticket Price</h4>
            <p className="text-xl font-bold mt-1">
              {formatCurrency(show.averageTicketPrice)}
            </p>
            <div className="flex items-center mt-1">
              <span className="text-xs text-gray-500 mr-2">Avg. Capacity:</span>
              <span className="text-sm font-medium">{(show.averageCapacity * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ShowDetailsCard;
