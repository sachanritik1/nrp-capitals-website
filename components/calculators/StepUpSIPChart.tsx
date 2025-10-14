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
import { generateStepUpSIPJourney } from '@/lib/finance-utils';

interface StepUpSIPChartProps {
  initialInvestment: number;
  annualRate: number;
  years: number;
  stepUpPercentage: number;
  stepUpFrequency?: 'monthly' | 'yearly';
}

const StepUpSIPChart = ({
  initialInvestment,
  annualRate,
  years,
  stepUpPercentage,
  stepUpFrequency = 'yearly',
}: StepUpSIPChartProps) => {
  const chartData = useMemo(() => {
    const journey = generateStepUpSIPJourney(
      initialInvestment,
      annualRate,
      years,
      stepUpPercentage,
      stepUpFrequency,
    );

    return journey.map((point) => ({
      period: point.year,
      year: point.year.toString(),
      invested: point.totalInvested,
      value: point.futureValue,
    }));
  }, [initialInvestment, annualRate, years, stepUpPercentage, stepUpFrequency]);

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value.toFixed(0)}`;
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
              <linearGradient
                id="colorInvestedStepUp"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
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
              <linearGradient id="colorValueStepUp" x1="0" y1="0" x2="0" y2="1">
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
            <YAxis tickFormatter={formatCurrency} className="text-xs" />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => `Year ${label}`}
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    undefined,
                  ]}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="invested"
              stroke="var(--color-invested)"
              fill="url(#colorInvestedStepUp)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--color-value)"
              fill="url(#colorValueStepUp)"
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

export default StepUpSIPChart;
