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
      className={`cursor-pointer rounded-sm bg-card transition-all duration-300 ${
        active
          ? 'border-2 border-accent shadow-[0_2px_0_0_hsl(var(--accent))]'
          : 'border border-accent/30 hover:border-primary/60'
      }`}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start gap-3">
          <CardTitle className="font-serif text-xl md:text-2xl leading-tight text-primary">
            {show.name}
          </CardTitle>
          <Badge
            className={`uppercase tracking-[0.15em] text-[10px] rounded-sm font-medium ${
              show.type === 'success'
                ? 'bg-accent text-accent-foreground hover:bg-accent'
                : 'bg-primary text-primary-foreground hover:bg-primary'
            }`}
          >
            {show.type === 'success' ? 'Hit' : 'Miss'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-sm space-y-1.5 text-foreground/85">
          <p>
            <span className="font-medium text-foreground">Avg. Weekly:</span> {formatCurrency(show.averageWeeklyGross)}
          </p>
          <p>
            <span className="font-medium text-foreground">Peak:</span> {formatCurrency(show.highestGrossingWeek.amount)}
          </p>
          <p>
            <span className="font-medium text-foreground">Avg. Capacity:</span> {(show.averageCapacity * 100).toFixed(1)}%
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ShowCard;
