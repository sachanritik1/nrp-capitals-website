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
  generateSIPJourney,
  generateLumpSumJourney,
} from '@/lib/finance-utils';

interface GoalChartProps {
  monthlySIP: number;
  currentSavings: number;
  annualRate: number;
  years: number;
}

const GoalChart = ({
  monthlySIP,
  currentSavings,
  annualRate,
  years,
}: GoalChartProps) => {
  const chartData = useMemo(() => {
    // Get SIP journey
    const sipJourney = generateSIPJourney({
      monthlyInvestment: monthlySIP,
      annualRate,
      years,
    });

    // Get lump sum journey if there are current savings
    let lumpSumJourney: Array<{ period: number; amount: number }> = [];
    if (currentSavings > 0) {
      lumpSumJourney = generateLumpSumJourney({
        principal: currentSavings,
        annualRate,
        years,
      });
    }

    // Combine both journeys
    const step = Math.ceil(sipJourney.length / 60);
    return sipJourney
      .filter(
        (_, index) => index % step === 0 || index === sipJourney.length - 1,
      )
      .map((item) => {
        const lumpSumValue =
          currentSavings > 0 ? lumpSumJourney[item.period]?.amount || 0 : 0;
        const totalInvested = item.totalInvested + currentSavings;
        const totalValue = item.futureValue + lumpSumValue;
        return {
          period: item.period,
          year: (item.period / 12).toFixed(1),
          invested: totalInvested,
          value: totalValue,
        };
      });
  }, [monthlySIP, currentSavings, annualRate, years]);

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
      <h3 className="mb-4 text-lg font-semibold">Goal Achievement Journey</h3>
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient
                id="colorGoalInvested"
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
              <linearGradient id="colorGoalValue" x1="0" y1="0" x2="0" y2="1">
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
              fill="url(#colorGoalInvested)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--color-value)"
              fill="url(#colorGoalValue)"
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

export default GoalChart;
