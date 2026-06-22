
import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { ShowDataAPI } from '@/hooks/useShowData';

interface ShowChartProps {
  show: ShowDataAPI | null;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    
    return (
      <Card className="bg-white border shadow-md p-2">
        <CardContent className="p-2">
          <p className="text-sm font-medium">
            {data.week_ending ? new Date(data.week_ending).toLocaleDateString() : label}
          </p>
          <p className="text-lg font-bold text-broadway-primary">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(data.gross)}
          </p>
        </CardContent>
      </Card>
    );
  }
  
  return null;
};

const ShowChart: React.FC<ShowChartProps> = ({ show }) => {
  const [hoveredData, setHoveredData] = useState<any>(null);
  
  if (!show) return null;

  // Sort data by week_ending date if available, otherwise by week
  const sortedWeeklyData = [...show.weeklyGrosses].sort((a, b) => {
    if (a.week_ending && b.week_ending) {
      return new Date(a.week_ending).getTime() - new Date(b.week_ending).getTime();
    }
    
    // Fallback to week sorting if week_ending is not available
    const weekA = typeof a.week === 'string' ? parseInt(a.week, 10) : a.week;
    const weekB = typeof b.week === 'string' ? parseInt(b.week, 10) : b.week;
    
    return weekA - weekB;
  });

  const formatYAxis = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(value);
  };

  // Find min and max values for the Y-axis
  const maxGross = Math.max(...sortedWeeklyData.map(item => item.gross));
  const minGross = Math.min(...sortedWeeklyData.map(item => item.gross));
  
  // Calculate Y-axis domain with some padding
  const yDomain = [
    Math.floor(minGross * 0.9),
    Math.ceil(maxGross * 1.1)
  ];

  // Format the x-axis tick to display date instead of week number
  const formatXAxis = (tickItem: string) => {
    const weekData = sortedWeeklyData.find(item => item.week === tickItem);
    if (weekData && weekData.week_ending) {
      const date = new Date(weekData.week_ending);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return tickItem;
  };

  return (
    <div className="chart-container relative animate-fade-in">
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={sortedWeeklyData}
            margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            onMouseMove={(data) => {
              if (data.activePayload) {
                setHoveredData(data.activePayload[0].payload);
              }
            }}
            onMouseLeave={() => setHoveredData(null)}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
            <XAxis 
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tickFormatter={formatXAxis}
              tick={false} // Hide the tick labels
            />
            <YAxis 
              domain={yDomain}
              tickFormatter={formatYAxis}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine 
              y={show.averageWeeklyGross} 
              stroke="#888" 
              strokeDasharray="3 3"
              label={{ 
                value: "Avg", 
                position: "insideBottomRight",
                fontSize: 12,
                fill: "#666"
              }}
            />
            <Line
              type="monotone"
              dataKey="gross"
              stroke={show.color}
              strokeWidth={3}
              dot={false} // Remove dots from the line
              activeDot={{ r: 6, fill: show.color, stroke: "#fff", strokeWidth: 2 }} // Still show active dot on hover
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="stat-card border-l-broadway-primary">
          <div className="text-sm font-medium text-gray-500">Average Weekly</div>
          <div className="text-lg font-bold">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(show.averageWeeklyGross)}
          </div>
        </Card>
        
        <Card className="stat-card border-l-green-600">
          <div className="text-sm font-medium text-gray-500">Highest Week</div>
          <div className="text-lg font-bold">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(show.highestGrossingWeek.amount)}
          </div>
          <div className="text-xs text-gray-500">{show.highestGrossingWeek.date}</div>
        </Card>
        
        <Card className="stat-card border-l-broadway-highlight">
          <div className="text-sm font-medium text-gray-500">Lowest Week</div>
          <div className="text-lg font-bold">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(show.lowestGrossingWeek.amount)}
          </div>
          <div className="text-xs text-gray-500">{show.lowestGrossingWeek.date}</div>
        </Card>
        
        <Card className="stat-card border-l-broadway-accent">
          <div className="text-sm font-medium text-gray-500">Avg. Ticket Price</div>
          <div className="text-lg font-bold">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
              maximumFractionDigits: 0,
            }).format(show.averageTicketPrice)}
          </div>
        </Card>
        
        <Card className="stat-card border-l-blue-500">
          <div className="text-sm font-medium text-gray-500">Avg. Capacity</div>
          <div className="text-lg font-bold flex items-center">
            {(show.averageCapacity * 100).toFixed(1)}%
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ShowChart;
