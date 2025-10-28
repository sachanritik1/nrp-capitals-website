'use client';

import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { generateSIPJourney } from '@/lib/finance-utils';
import { useCurrencyFormatter } from '@/hooks/use-currency-formatter';

interface InvestmentChartProps {
  monthlyInvestment: number;
  annualRate: number;
  years: number;
}

const InvestmentChart = ({
  monthlyInvestment,
  annualRate,
  years,
}: InvestmentChartProps) => {
  const { formatCompactNumber } = useCurrencyFormatter();

  const chartData = useMemo(() => {
    const journey = generateSIPJourney({
      monthlyInvestment,
      annualRate,
      years,
    });

    // Sample data points for better chart performance (max 60 points)
    const step = Math.ceil(journey.length / 60);
    return journey
      .filter((_, index) => index % step === 0 || index === journey.length - 1)
      .map((item) => ({
        period: item.period,
        year: (item.period / 12).toFixed(1),
        invested: item.totalInvested,
        value: item.futureValue,
      }));
  }, [monthlyInvestment, annualRate, years]);

  const formatChartCurrency = (value: number) => {
    return formatCompactNumber(value);
  };

  const chartConfig = {
    invested: {
      label: 'Amount Invested',
      color: '#3b82f6', // Blue
    },
    value: {
      label: 'Investment Value',
      color: '#10b981', // Green
    },
  };

  return (
    <div className="mt-8">
      <h3 className="mb-4 text-lg font-semibold">
        Investment Growth Over Time
      </h3>
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-invested)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-invested)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-value)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-value)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="year"
              label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
              className="text-xs"
            />
            <YAxis tickFormatter={formatChartCurrency} className="text-xs" />
            <ChartTooltip
              cursor={{ stroke: '#ccc', strokeWidth: 1 }}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => `Year ${value}`}
                  formatter={(value, name) => (
                    <>
                      <span className="text-foreground font-mono font-medium tabular-nums">
                        {formatCompactNumber(Number(value))}
                      </span>
                      <span className="text-muted-foreground ml-1">{name}</span>
                    </>
                  )}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="invested"
              stroke="var(--color-invested)"
              fill="url(#colorInvested)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--color-value)"
              fill="url(#colorValue)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
      <div className="mt-4 flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-sm"
            style={{ backgroundColor: '#3b82f6' }}
          />
          <span className="text-muted-foreground">Amount Invested</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-sm"
            style={{ backgroundColor: '#10b981' }}
          />
          <span className="text-muted-foreground">Investment Value</span>
        </div>
      </div>
    </div>
  );
};

export default InvestmentChart;
