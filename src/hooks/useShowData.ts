
import { useQuery } from '@tanstack/react-query';

export interface WeeklyGross {
  week: string;
  week_ending?: string;
  gross: number;
}

export interface ShowDataAPI {
  id: string;
  name: string;
  type: 'success' | 'failure';
  color: string;
  averageWeeklyGross: number;
  highestGrossingWeek: {
    amount: number;
    date: string;
  };
  lowestGrossingWeek: {
    amount: number;
    date: string;
  };
  averageTicketPrice: number;
  averageCapacity: number;
  weeklyGrosses: WeeklyGross[];
}

const fetchShowData = async (): Promise<ShowDataAPI[]> => {
  const response = await fetch('https://s3.us-east-1.amazonaws.com/pub.mbreslow.net/broadway_show_summary.json');
  if (!response.ok) {
    throw new Error('Failed to fetch show data');
  }
  return response.json();
};

export const useShowData = () => {
  return useQuery({
    queryKey: ['showData'],
    queryFn: fetchShowData,
  });
};
