
import { useQuery } from '@tanstack/react-query';

export interface WeeklyGross2012 {
  week: string;
  week_ending?: string;
  gross: number;
}

export interface ShowData2012API {
  name: string;
  averageWeeklyGross: number;
  highestGrossingWeek: {
    week: string;
    amount: number;
  };
  lowestGrossingWeek: {
    week: string;
    amount: number;
  };
  averageTicketPrice: number;
  averageCapacity: number;
  weeklyGrosses: WeeklyGross2012[];
}

const fetchShowData2012 = async (): Promise<ShowData2012API[]> => {
  const response = await fetch('https://s3.us-east-1.amazonaws.com/pub.mbreslow.net/broadway_show_summary_part2.json');
  if (!response.ok) {
    throw new Error('Failed to fetch show data');
  }
  return response.json();
};

export const useShowData2012 = () => {
  return useQuery({
    queryKey: ['showData2012'],
    queryFn: fetchShowData2012,
  });
};
