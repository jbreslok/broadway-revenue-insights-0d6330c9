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

  const calculatePrediction = () => {
    if (!capacity || !ticketPrice || !month) {
      alert('Please fill in all fields');
      return;
    }
    if (!regressionData) {
      alert('Regression data is not loaded yet. Please try again.');
      return;
    }

    const capacityNum = parseFloat(capacity) / 100;
    const priceNum = parseFloat(ticketPrice);
    const monthNum = parseInt(month);

    if (capacityNum < 0 || capacityNum > 1.1) { alert('Capacity must be between 0 and 110%'); return; }
    if (priceNum <= 0) { alert('Ticket price must be greater than 0'); return; }
    if (monthNum < 1 || monthNum > 12) { alert('Month must be between 1 and 12'); return; }

    try {
      const coefficients = {
        const: -739400,
        pct_capacity: 1143000,
        avg_ticket_price: 10050,
        month_of_year: 1314.84,
      };
      const predictedGross =
        coefficients.const +
        capacityNum * coefficients.pct_capacity +
        priceNum * coefficients.avg_ticket_price +
        monthNum * coefficients.month_of_year;

      setPrediction(Math.max(0, predictedGross));
      setModelStats({ r2: 0.918, coefficients, observations: regressionData.y.length });
    } catch (err) {
      console.error('Prediction error:', err);
      alert('Error calculating prediction. Please try again.');
    }
  };

  const resetForm = () => {
    setCapacity(''); setTicketPrice(''); setMonth('');
    setPrediction(null); setModelStats(null);
  };

  if (error) {
    return (
      <section id="simulator" className="py-20 px-6 bg-background">
        <div className="container mx-auto">
          <h2 className="section-heading">Simulator</h2>
          <div className="max-w-2xl mx-auto mt-10">
            <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
              <CardContent className="p-8 text-center">
                <p className="text-destructive">Failed to load regression data. Please try again later.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="simulator" className="py-20 md:py-28 px-6 bg-background">
      <div className="container mx-auto max-w-5xl">
        <p className="editorial-kicker text-center mb-4">Chapter IV</p>
        <h2 className="section-heading">Simulator</h2>
        <p className="section-subheading">A model-driven forecast of weekly gross revenue</p>

        <div className="max-w-3xl mx-auto mt-12">
          <Card className="border border-accent/40 rounded-sm bg-card shadow-none">
            <CardContent className="p-8">
              <h3 className="font-serif text-2xl md:text-3xl text-primary mb-8 text-center italic">
                Weekly Gross Prediction Model
              </h3>

              {isLoading ? (
                <div className="text-center py-8 italic font-light text-foreground/60">
                  Loading regression model…
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="capacity" className="uppercase tracking-[0.15em] text-[10px] font-bold text-primary">
                        Percent Capacity (%)
                      </Label>
                      <Input
                        id="capacity" type="number" min="0" max="110" step="0.1" placeholder="85"
                        value={capacity} onChange={(e) => setCapacity(e.target.value)}
                        className="text-center bg-background border-accent/50 rounded-sm focus-visible:ring-primary"
                      />
                      <p className="text-xs text-foreground/60 italic">Typical range: 57% – 106%</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ticketPrice" className="uppercase tracking-[0.15em] text-[10px] font-bold text-primary">
                        Average Ticket Price ($)
                      </Label>
                      <Input
                        id="ticketPrice" type="number" min="0" step="0.01" placeholder="120"
                        value={ticketPrice} onChange={(e) => setTicketPrice(e.target.value)}
                        className="text-center bg-background border-accent/50 rounded-sm focus-visible:ring-primary"
                      />
                      <p className="text-xs text-foreground/60 italic">Typical range: $32 – $375</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="month" className="uppercase tracking-[0.15em] text-[10px] font-bold text-primary">
                        Month of Year (1–12)
                      </Label>
                      <Input
                        id="month" type="number" min="1" max="12" placeholder="12"
                        value={month} onChange={(e) => setMonth(e.target.value)}
                        className="text-center bg-background border-accent/50 rounded-sm focus-visible:ring-primary"
                      />
                      <p className="text-xs text-foreground/60 italic">1 = Jan, 12 = Dec</p>
                    </div>
                  </div>

                  <div className="flex justify-center gap-4">
                    <Button
                      onClick={calculatePrediction}
                      disabled={isLoading}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm uppercase tracking-[0.2em] text-xs px-8 py-5"
                    >
                      Calculate
                    </Button>
                    <Button
                      onClick={resetForm}
                      variant="outline"
                      className="border-accent text-foreground hover:bg-accent/10 rounded-sm uppercase tracking-[0.2em] text-xs px-8 py-5"
                    >
                      Reset
                    </Button>
                  </div>

                  {prediction !== null && (
                    <div className="mt-8 p-6 bg-accent/10 border-l-4 border-accent">
                      <p className="editorial-kicker mb-2">Predicted Weekly Gross</p>
                      <p className="font-serif text-4xl md:text-5xl text-primary">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency', currency: 'USD', maximumFractionDigits: 0,
                        }).format(prediction)}
                      </p>

                      {modelStats && (
                        <div className="mt-4 text-sm text-foreground/75 space-y-1">
                          <p>Model R²: <span className="font-medium text-foreground">{modelStats.r2?.toFixed(4) || 'N/A'}</span></p>
                          <p className="text-xs italic">
                            Trained on {modelStats.observations} Broadway show observations via multiple linear regression.
                          </p>
                          <p className="text-xs font-mono mt-2 text-foreground/60">
                            Weekly Gross = {modelStats.coefficients.const.toLocaleString()} +
                            ({modelStats.coefficients.pct_capacity.toLocaleString()} × Capacity) +
                            ({modelStats.coefficients.avg_ticket_price.toLocaleString()} × Price) +
                            ({modelStats.coefficients.month_of_year.toFixed(2)} × Month)
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-6 p-5 border-t border-accent/30 pt-6">
                    <h5 className="editorial-kicker mb-3">About This Model</h5>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      This multiple linear regression model predicts weekly gross revenue based on three key factors:
                      theater capacity utilization, average ticket price, and seasonality. The model is trained on real
                      Broadway show performance data and achieves an R² of 0.918, meaning it explains 91.8% of the
                      variance in weekly gross revenue.
                    </p>
                    {regressionData && (
                      <div className="mt-3 text-xs text-foreground/55 italic space-y-0.5">
                        <p>Training data: {regressionData.y.length} observations</p>
                        <p>Features: {regressionData.columns.filter(col => col !== 'const').join(', ')}</p>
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
