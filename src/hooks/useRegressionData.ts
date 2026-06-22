
import { useQuery } from '@tanstack/react-query';

export interface RegressionData {
  X: number[][];
  y: number[];
  columns: string[];
}

const fetchRegressionData = async (): Promise<RegressionData> => {
  const response = await fetch('https://s3.us-east-1.amazonaws.com/pub.mbreslow.net/regression_data.json');
  if (!response.ok) {
    throw new Error('Failed to fetch regression data');
  }
  return response.json();
};

export const useRegressionData = () => {
  return useQuery({
    queryKey: ['regressionData'],
    queryFn: fetchRegressionData,
  });
};
