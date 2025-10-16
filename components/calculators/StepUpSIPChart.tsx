'use client';

import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Bar,
  BarChart,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  generateStepUpSIPJourney,
  generateStepUpSIPJourneyByAmount,
  calculateSIP,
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

  const { chartData, comparisonData } = useMemo(() => {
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

    const chartData = journey.map((point) => ({
      period: point.year,
      year: point.year.toString(),
      invested: point.totalInvested,
      value: point.futureValue,
    }));

    // Calculate normal SIP for comparison
    const normalSIP = calculateSIP({
      monthlyInvestment: initialInvestment,
      annualRate,
      years,
    });

    const stepUpSIP =
      stepUpPercentage !== undefined
        ? {
            futureValue: journey[journey.length - 1].futureValue,
            totalInvested: journey[journey.length - 1].totalInvested,
          }
        : {
            futureValue: journey[journey.length - 1].futureValue,
            totalInvested: journey[journey.length - 1].totalInvested,
          };

    // Create comparison data for bar chart
    const comparisonData = [
      {
        category: 'Normal SIP',
        value: normalSIP.futureValue,
        normalPart: normalSIP.futureValue,
        stepUpBonus: 0,
      },
      {
        category: 'Step-Up SIP',
        value: stepUpSIP.futureValue,
        normalPart: Math.min(normalSIP.futureValue, stepUpSIP.futureValue),
        stepUpBonus: Math.max(0, stepUpSIP.futureValue - normalSIP.futureValue),
      },
    ];

    return { chartData, comparisonData };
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
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Growth Over Time Chart - Left Side (60%) */}
        <div className="lg:w-[60%]">
          <h3 className="mb-4 text-lg font-semibold">
            Investment Growth Over Time
          </h3>
          <ChartContainer config={chartConfig} className="h-[400px] w-full">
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
                  <linearGradient
                    id="colorValueStepUp"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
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
                  label={{
                    value: 'Years',
                    position: 'insideBottom',
                    offset: -5,
                  }}
                  className="text-xs"
                />
                <YAxis
                  tickFormatter={formatChartCurrency}
                  className="text-xs"
                />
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
                          <span className="text-muted-foreground ml-1">
                            {name}
                          </span>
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

        {/* Comparison Bar Chart - Right Side (40%) */}
        <div className="lg:w-[40%]">
          <h3 className="mb-4 text-lg font-semibold">SIP Comparison</h3>
          <ChartContainer
            config={{
              normalPart: {
                label: 'Base Value',
                color: '#3b82f6',
              },
              stepUpBonus: {
                label: 'Step-Up Bonus',
                color: '#10b981',
              },
            }}
            className="h-[400px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="category"
                  type="category"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  className="text-xs"
                />
                <YAxis
                  type="number"
                  tickFormatter={formatChartCurrency}
                  className="text-xs"
                />
                <ChartTooltip
                  cursor={{ fill: 'rgba(0, 0, 0, 0.1)' }}
                  content={
                    <ChartTooltipContent
                      formatter={(value, name) => (
                        <>
                          <span className="text-foreground font-mono font-medium tabular-nums">
                            {formatCompactNumber(Number(value))}
                          </span>
                          <span className="text-muted-foreground ml-1">
                            {name}
                          </span>
                        </>
                      )}
                    />
                  }
                />
                <Bar
                  dataKey="normalPart"
                  stackId="a"
                  fill="#3b82f6"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="stepUpBonus"
                  stackId="a"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: '#3b82f6' }}
              />
              <span className="text-muted-foreground">Base Value</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: '#10b981' }}
              />
              <span className="text-muted-foreground">Step-Up Bonus</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepUpSIPChart;
