
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Legend
} from 'recharts';
import { Card, CardContent } from '@/components/ui/card';
import { ShowData2012API } from '@/hooks/useShowData2012';

interface CaseStudyChartProps {
  lionKingShow: ShowData2012API | null;
  spiderManShow: ShowData2012API | null;
  title: string;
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
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-lg font-bold" style={{ color: entry.color }}>
              {entry.name}: {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(entry.value)}
            </p>
          ))}
        </CardContent>
      </Card>
    );
  }
  
  return null;
};

const CaseStudyChart: React.FC<CaseStudyChartProps> = ({ lionKingShow, spiderManShow, title }) => {
  if (!lionKingShow || !spiderManShow) return null;

  // Combine and sort the weekly data
  const combinedData = lionKingShow.weeklyGrosses.map(lionKingWeek => {
    const spiderManWeek = spiderManShow.weeklyGrosses.find(
      spiderWeek => spiderWeek.week === lionKingWeek.week
    );
    
    return {
      week: lionKingWeek.week,
      week_ending: lionKingWeek.week_ending,
      lionKingGross: lionKingWeek.gross,
      spiderManGross: spiderManWeek ? spiderManWeek.gross : null
    };
  }).sort((a, b) => {
    if (a.week_ending && b.week_ending) {
      return new Date(a.week_ending).getTime() - new Date(b.week_ending).getTime();
    }
    
    const weekA = typeof a.week === 'string' ? parseInt(a.week.replace('W', ''), 10) : a.week;
    const weekB = typeof b.week === 'string' ? parseInt(b.week.replace('W', ''), 10) : b.week;
    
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

  const allGrosses = [
    ...lionKingShow.weeklyGrosses.map(item => item.gross),
    ...spiderManShow.weeklyGrosses.map(item => item.gross)
  ];
  const maxGross = Math.max(...allGrosses);
  const minGross = Math.min(...allGrosses);
  
  const yDomain = [
    Math.floor(minGross * 0.9),
    Math.ceil(maxGross * 1.1)
  ];

  return (
    <div className="space-y-6">
      <h4 className="text-xl font-bold text-broadway-primary text-center">{title}</h4>
      
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={combinedData}
            margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
            <XAxis 
              dataKey="week"
              axisLine={false}
              tickLine={false}
              tick={false}
            />
            <YAxis 
              domain={yDomain}
              tickFormatter={formatYAxis}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10 }}
              width={50}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <ReferenceLine 
              y={lionKingShow.averageWeeklyGross} 
              stroke="#2563eb" 
              strokeDasharray="3 3"
              label={{ 
                value: "Lion King Avg", 
                position: "insideBottomRight",
                fontSize: 10,
                fill: "#2563eb"
              }}
            />
            <ReferenceLine 
              y={spiderManShow.averageWeeklyGross} 
              stroke="#dc2626" 
              strokeDasharray="3 3"
              label={{ 
                value: "Spider-Man Avg", 
                position: "insideBottomLeft",
                fontSize: 10,
                fill: "#dc2626"
              }}
            />
            <Line
              type="monotone"
              dataKey="lionKingGross"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#2563eb", stroke: "#fff", strokeWidth: 1 }}
              name="The Lion King"
            />
            <Line
              type="monotone"
              dataKey="spiderManGross"
              stroke="#dc2626"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "#dc2626", stroke: "#fff", strokeWidth: 1 }}
              name="Spider-Man"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Lion King Statistics - Top */}
      <div className="space-y-4">
        <h5 className="text-lg font-bold text-blue-600 text-center">The Lion King - 2012</h5>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <Card className="stat-card border-l-blue-600">
            <div className="text-xs font-medium text-gray-500">Average Weekly</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(lionKingShow.averageWeeklyGross)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-green-600">
            <div className="text-xs font-medium text-gray-500">Highest Week</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(lionKingShow.highestGrossingWeek.amount)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-broadway-highlight">
            <div className="text-xs font-medium text-gray-500">Lowest Week</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(lionKingShow.lowestGrossingWeek.amount)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-broadway-accent">
            <div className="text-xs font-medium text-gray-500">Avg. Ticket Price</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(lionKingShow.averageTicketPrice)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-blue-500">
            <div className="text-xs font-medium text-gray-500">Avg. Capacity</div>
            <div className="text-sm font-bold flex items-center">
              {(lionKingShow.averageCapacity * 100).toFixed(1)}%
            </div>
          </Card>
        </div>
      </div>

      {/* Spider-Man Statistics - Bottom */}
      <div className="space-y-4">
        <h5 className="text-lg font-bold text-red-600 text-center">Spider-Man Turn Off the Dark - 2012</h5>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <Card className="stat-card border-l-red-600">
            <div className="text-xs font-medium text-gray-500">Average Weekly</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(spiderManShow.averageWeeklyGross)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-green-600">
            <div className="text-xs font-medium text-gray-500">Highest Week</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(spiderManShow.highestGrossingWeek.amount)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-broadway-highlight">
            <div className="text-xs font-medium text-gray-500">Lowest Week</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(spiderManShow.lowestGrossingWeek.amount)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-broadway-accent">
            <div className="text-xs font-medium text-gray-500">Avg. Ticket Price</div>
            <div className="text-sm font-bold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(spiderManShow.averageTicketPrice)}
            </div>
          </Card>
          
          <Card className="stat-card border-l-blue-500">
            <div className="text-xs font-medium text-gray-500">Avg. Capacity</div>
            <div className="text-sm font-bold flex items-center">
              {(spiderManShow.averageCapacity * 100).toFixed(1)}%
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyChart;
