'use client';

import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { generateSWPJourneyWithInflation } from '@/lib/finance-utils';

interface PassiveIncomeChartProps {
  futureCorpus: number;
  annualSWP: number;
  returnRate: number;
  inflationRate: number;
  retirementAge: number;
  maxYears?: number;
}

const PassiveIncomeChart = ({
  futureCorpus,
  annualSWP,
  returnRate,
  inflationRate,
  retirementAge,
  maxYears = 50,
}: PassiveIncomeChartProps) => {
  const chartData = useMemo(() => {
    const journey = generateSWPJourneyWithInflation({
      initialCorpus: futureCorpus,
      initialAnnualWithdrawal: annualSWP,
      returnRate,
      inflationRate,
      maxYears,
    });

    return journey.map((item) => ({
      year: item.year,
      age: retirementAge + item.year,
      corpus: Math.round(item.corpusAtEnd),
      withdrawn: Math.round(item.totalWithdrawn),
    }));
  }, [
    futureCorpus,
    annualSWP,
    returnRate,
    inflationRate,
    retirementAge,
    maxYears,
  ]);

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value.toFixed(0)}`;
  };

  const chartConfig = {
    corpus: {
      label: 'Remaining Corpus',
      color: '#10b981', // Green
    },
    withdrawn: {
      label: 'Total Withdrawn',
      color: '#3b82f6', // Blue
    },
  };

  return (
    <div className="mt-8">
      <h3 className="mb-4 text-lg font-semibold">Corpus Depletion Over Time</h3>
      <ChartContainer config={chartConfig} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorCorpus" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-corpus)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-corpus)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorWithdrawn" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-withdrawn)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-withdrawn)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="age"
              label={{
                value: 'Age',
                position: 'insideBottom',
                offset: -5,
              }}
              className="text-xs"
            />
            <YAxis tickFormatter={formatCurrency} className="text-xs" />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(label) => `Age ${label}`}
                  formatter={(value) => [
                    formatCurrency(Number(value)),
                    undefined,
                  ]}
                />
              }
            />
            <Area
              type="monotone"
              dataKey="corpus"
              stroke="var(--color-corpus)"
              fill="url(#colorCorpus)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="withdrawn"
              stroke="var(--color-withdrawn)"
              fill="url(#colorWithdrawn)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
      <div className="mt-4 flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-sm"
            style={{ backgroundColor: '#10b981' }}
          />
          <span className="text-muted-foreground">Remaining Corpus</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-sm"
            style={{ backgroundColor: '#3b82f6' }}
          />
          <span className="text-muted-foreground">Total Withdrawn</span>
        </div>
      </div>
    </div>
  );
};

export default PassiveIncomeChart;
