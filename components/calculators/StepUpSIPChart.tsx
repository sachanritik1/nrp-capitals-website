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
import {
  generateStepUpSIPJourney,
  generateStepUpSIPJourneyByAmount,
} from '@/lib/finance-utils';
import { useCurrencyFormatter } from '@/hooks/use-currency-formatter';

interface StepUpSIPChartProps {
  initialInvestment: number;
  annualRate: number;
  years: number;
  stepUpPercentage?: number;
  stepUpAmount?: number;
  stepUpFrequency?: 'monthly' | 'yearly';
}

const StepUpSIPChart = ({
  initialInvestment,
  annualRate,
  years,
  stepUpPercentage,
  stepUpAmount,
  stepUpFrequency = 'yearly',
}: StepUpSIPChartProps) => {
  const { formatCompactNumber } = useCurrencyFormatter();

  const chartData = useMemo(() => {
    // Use the appropriate journey function based on whether percentage or amount is provided
    const journey =
      stepUpPercentage !== undefined
        ? generateStepUpSIPJourney(
            initialInvestment,
            annualRate,
            years,
            stepUpPercentage,
            stepUpFrequency,
          )
        : generateStepUpSIPJourneyByAmount(
            initialInvestment,
            annualRate,
            years,
            stepUpAmount || 0,
            stepUpFrequency,
          );

    return journey.map((point) => ({
      period: point.year,
      year: point.year.toString(),
      invested: point.totalInvested,
      value: point.futureValue,
    }));
  }, [
    initialInvestment,
    annualRate,
    years,
    stepUpPercentage,
    stepUpAmount,
    stepUpFrequency,
  ]);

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
