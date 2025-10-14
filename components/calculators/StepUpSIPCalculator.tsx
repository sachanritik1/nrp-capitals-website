'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { calculateStepUpSIP } from '@/lib/finance-utils';
import StepUpSIPChart from './StepUpSIPChart';

type StepUpFrequency = 'monthly' | 'yearly';

const StepUpSIPCalculator = () => {
  const [initialInvestment, setInitialInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);
  const [stepUpPercentage, setStepUpPercentage] = useState(10);
  const [stepUpFrequency, setStepUpFrequency] =
    useState<StepUpFrequency>('yearly');

  const results = calculateStepUpSIP(
    initialInvestment,
    expectedReturn,
    timePeriod,
    stepUpPercentage,
    stepUpFrequency,
  );

  const exportToCSV = () => {
    const data = [
      ['Step-Up SIP Calculator Results'],
      [
        'Initial Monthly Investment',
        `₹${initialInvestment.toLocaleString('en-IN')}`,
      ],
      [
        'Step-Up Percentage',
        `${stepUpPercentage}% (${stepUpFrequency === 'monthly' ? 'Monthly' : 'Yearly'})`,
      ],
      ['Expected Return Rate', `${expectedReturn}%`],
      ['Time Period', `${timePeriod} years`],
      [
        'Final Monthly Investment',
        `₹${Math.round(results.finalMonthlyInvestment).toLocaleString('en-IN')}`,
      ],
      ['Total Investment', `₹${results.totalInvested.toLocaleString('en-IN')}`],
      ['Estimated Returns', `₹${results.returns.toLocaleString('en-IN')}`],
      ['Future Value', `₹${results.futureValue.toLocaleString('en-IN')}`],
      [''],
      ['Disclaimer: Illustrative only, not indicative of actual returns'],
    ];

    const csv = data.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nrp-calculator-stepup-sip-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="calculator bg-card border-border rounded-2xl border p-8">
      <div className="grid gap-12 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-8">
          <div>
            <Label className="mb-4 block">Initial Monthly Investment</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(Number(e.target.value))}
                data-field="initialInvestment"
                className="flex-1"
              />
            </div>
            <Slider
              value={[initialInvestment]}
              onValueChange={([value]) => setInitialInvestment(value)}
              min={500}
              max={100000}
              step={500}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>₹500</span>
              <span>₹1,00,000</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Step-Up Frequency</Label>
            <Select
              value={stepUpFrequency}
              onValueChange={(value) =>
                setStepUpFrequency(value as StepUpFrequency)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="mb-4 block">
              Step-Up Percentage (
              {stepUpFrequency === 'monthly' ? 'Monthly' : 'Yearly'})
            </Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={stepUpPercentage}
                onChange={(e) => setStepUpPercentage(Number(e.target.value))}
                data-field="stepUpPercentage"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">%</span>
            </div>
            <Slider
              value={[stepUpPercentage]}
              onValueChange={([value]) => setStepUpPercentage(value)}
              min={1}
              max={30}
              step={1}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1%</span>
              <span>30%</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Expected Return Rate (% p.a.)</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                data-field="expectedReturn"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">%</span>
            </div>
            <Slider
              value={[expectedReturn]}
              onValueChange={([value]) => setExpectedReturn(value)}
              min={1}
              max={30}
              step={0.5}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1%</span>
              <span>30%</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Time Period (Years)</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={timePeriod}
                onChange={(e) => setTimePeriod(Number(e.target.value))}
                data-field="timePeriod"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">years</span>
            </div>
            <Slider
              value={[timePeriod]}
              onValueChange={([value]) => setTimePeriod(value)}
              min={1}
              max={40}
              step={1}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1 year</span>
              <span>40 years</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6" data-result>
          <div className="bg-accent/5 border-accent/20 rounded-xl border p-6">
            <h3 className="text-primary mb-6 font-serif text-2xl font-semibold">
              Your Step-Up SIP Summary
            </h3>

            <div className="space-y-4">
              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">
                  Initial Monthly SIP
                </span>
                <span className="text-primary text-lg font-medium">
                  ₹{initialInvestment.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Final Monthly SIP</span>
                <span className="text-primary text-lg font-medium">
                  ₹
                  {Math.round(results.finalMonthlyInvestment).toLocaleString(
                    'en-IN',
                  )}
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Total Investment</span>
                <span className="text-primary text-xl font-semibold">
                  ₹{Math.round(results.totalInvested).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Estimated Returns</span>
                <span className="text-accent text-xl font-semibold">
                  ₹{Math.round(results.returns).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-primary text-lg font-medium">
                  Future Value
                </span>
                <span className="text-accent text-3xl font-bold">
                  ₹{Math.round(results.futureValue).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Visual representation */}
            <div className="mt-8">
              <div className="mb-2 flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="bg-primary h-4 w-4 rounded"></div>
                  <span className="text-muted-foreground text-sm">
                    Investment
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-accent h-4 w-4 rounded"></div>
                  <span className="text-muted-foreground text-sm">Returns</span>
                </div>
              </div>
              <div className="flex h-8 overflow-hidden rounded-lg">
                <div
                  className="bg-primary"
                  style={{
                    width: `${(results.totalInvested / results.futureValue) * 100}%`,
                  }}
                />
                <div
                  className="bg-accent"
                  style={{
                    width: `${(results.returns / results.futureValue) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <Button onClick={exportToCSV} className="w-full" variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Results to CSV
          </Button>

          <div className="disclaimer text-center">
            Illustrative only — not indicative of actual returns. Read
            scheme-related documents carefully.
          </div>
        </div>
      </div>

      {/* Investment Chart */}
      <StepUpSIPChart
        initialInvestment={initialInvestment}
        annualRate={expectedReturn}
        years={timePeriod}
        stepUpPercentage={stepUpPercentage}
        stepUpFrequency={stepUpFrequency}
      />
    </div>
  );
};

export default StepUpSIPCalculator;
