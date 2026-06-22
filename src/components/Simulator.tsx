import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRegressionData } from '@/hooks/useRegressionData';

interface ModelStats {
  r2: number;
  coefficients: {
    const: number;
    pct_capacity: number;
    avg_ticket_price: number;
    month_of_year: number;
  };
  observations: number;
}

const Simulator: React.FC = () => {
  const [capacity, setCapacity] = useState('');
  const [ticketPrice, setTicketPrice] = useState('');
  const [month, setMonth] = useState('');
  const [prediction, setPrediction] = useState<number | null>(null);
  const [modelStats, setModelStats] = useState<ModelStats | null>(null);

  const { data: regressionData, isLoading, error } = useRegressionData();

  // Implement the same regression model as the Python notebook
  // Based on the notebook output, the model coefficients are:
  // const: -739,400
  // pct_capacity: 1,143,000  
  // avg_ticket_price: 10,050
  // month_of_year: 1,314.84
  const calculatePrediction = () => {
    if (!capacity || !ticketPrice || !month) {
      alert('Please fill in all fields');
      return;
    }

    if (!regressionData) {
      alert('Regression data is not loaded yet. Please try again.');
      return;
    }

    const capacityNum = parseFloat(capacity) / 100; // Convert percentage to decimal
    const priceNum = parseFloat(ticketPrice);
    const monthNum = parseInt(month);

    if (capacityNum < 0 || capacityNum > 1.1) {
      alert('Capacity must be between 0 and 110%');
      return;
    }

    if (priceNum <= 0) {
      alert('Ticket price must be greater than 0');
      return;
    }

    if (monthNum < 1 || monthNum > 12) {
      alert('Month must be between 1 and 12');
      return;
    }

    try {
      // Use the regression coefficients from the notebook's statsmodels OLS output
      // weekly_gross = const + (pct_capacity * coef1) + (avg_ticket_price * coef2) + (month_of_year * coef3)
      const coefficients = {
        const: -739400,
        pct_capacity: 1143000,
        avg_ticket_price: 10050,
        month_of_year: 1314.84
      };
      
      const predictedGross = coefficients.const + 
                           (capacityNum * coefficients.pct_capacity) + 
                           (priceNum * coefficients.avg_ticket_price) + 
                           (monthNum * coefficients.month_of_year);
      
      setPrediction(Math.max(0, predictedGross)); // Ensure non-negative prediction
      
      // Set model statistics based on the notebook output
      setModelStats({
        r2: 0.918, // R-squared from the notebook
        coefficients: coefficients,
        observations: regressionData.y.length
      });
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Error calculating prediction. Please try again.');
    }
  };

  const resetForm = () => {
    setCapacity('');
    setTicketPrice('');
    setMonth('');
    setPrediction(null);
    setModelStats(null);
  };

  if (error) {
    return (
      <section id="simulator" className="py-16 px-4 md:px-8 bg-white">
        <div className="container mx-auto">
          <h2 className="section-heading text-center mb-12">Simulator</h2>
          <div className="max-w-2xl mx-auto">
            <Card className="border-none shadow-lg">
              <CardContent className="p-8 text-center">
                <p className="text-red-600">Failed to load regression data. Please try again later.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="simulator" className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto">
        <h2 className="section-heading text-center mb-12">Simulator</h2>
        
        <div className="max-w-2xl mx-auto">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-broadway-primary mb-6 text-center">
                Weekly Gross Prediction Model
              </h3>
              
              {isLoading ? (
                <div className="text-center py-8">
                  <p>Loading regression model...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Input Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="capacity" className="text-sm font-medium">
                        Percent Capacity (%)
                      </Label>
                      <Input
                        id="capacity"
                        type="number"
                        min="0"
                        max="110"
                        step="0.1"
                        placeholder="85"
                        value={capacity}
                        onChange={(e) => setCapacity(e.target.value)}
                        className="text-center"
                      />
                      <p className="text-xs text-gray-500">
                        Typical range: 57% - 106%
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="ticketPrice" className="text-sm font-medium">
                        Average Ticket Price ($)
                      </Label>
                      <Input
                        id="ticketPrice"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="120"
                        value={ticketPrice}
                        onChange={(e) => setTicketPrice(e.target.value)}
                        className="text-center"
                      />
                      <p className="text-xs text-gray-500">
                        Typical range: $32 - $375
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="month" className="text-sm font-medium">
                        Month of Year (1-12)
                      </Label>
                      <Input
                        id="month"
                        type="number"
                        min="1"
                        max="12"
                        placeholder="12"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="text-center"
                      />
                      <p className="text-xs text-gray-500">
                        1=Jan, 12=Dec (Holiday season)
                      </p>
                    </div>
                  </div>

                  {/* Calculate Button */}
                  <div className="flex justify-center space-x-4">
                    <Button 
                      onClick={calculatePrediction}
                      className="bg-broadway-primary hover:bg-broadway-primary/90 text-white px-8 py-2"
                      disabled={isLoading}
                    >
                      Calculate
                    </Button>
                    <Button 
                      onClick={resetForm}
                      variant="outline"
                      className="px-8 py-2"
                    >
                      Reset
                    </Button>
                  </div>

                  {/* Prediction Result */}
                  {prediction !== null && (
                    <div className="mt-8 p-6 bg-broadway-primary/5 rounded-lg border-l-4 border-broadway-primary">
                      <h4 className="text-lg font-bold text-broadway-primary mb-2">
                        Predicted Weekly Gross
                      </h4>
                      <p className="text-3xl font-bold text-gray-800">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                          maximumFractionDigits: 0,
                        }).format(prediction)}
                      </p>
                      
                      {modelStats && (
                        <div className="mt-4 text-sm text-gray-600">
                          <p>Model R²: {modelStats.r2?.toFixed(4) || 'N/A'}</p>
                          <p className="mt-1 text-xs">
                            This prediction uses a multiple linear regression model trained on {modelStats.observations} Broadway show observations.
                          </p>
                          <p className="mt-1 text-xs">
                            Model equation: Weekly Gross = {modelStats.coefficients.const.toLocaleString()} + 
                            ({modelStats.coefficients.pct_capacity.toLocaleString()} × Capacity) + 
                            ({modelStats.coefficients.avg_ticket_price.toLocaleString()} × Price) + 
                            ({modelStats.coefficients.month_of_year.toFixed(2)} × Month)
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Model Information */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h5 className="font-semibold text-gray-800 mb-2">About This Model</h5>
                    <p className="text-sm text-gray-600">
                      This multiple linear regression model predicts weekly gross revenue based on three key factors: 
                      theater capacity utilization, average ticket price, and seasonality (month of year). 
                      The model is trained on real Broadway show performance data and achieves an R² of 0.918, 
                      meaning it explains 91.8% of the variance in weekly gross revenue.
                    </p>
                    {regressionData && (
                      <div className="mt-2 text-xs text-gray-500">
                        <p>Training data: {regressionData.y.length} observations</p>
                        <p>Features: {regressionData.columns.filter(col => col !== 'const').join(', ')}</p>
                        <p>Data source: Broadway show grosses filtered for shows with weekly_gross {'>'}  0 and performances {'+'}  previews {'≥'}  7</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Simulator;
