'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

const SIPCalculator = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  const calculateSIP = () => {
    const monthlyRate = expectedReturn / 12 / 100;
    const months = timePeriod * 12;

    const futureValue =
      monthlyInvestment *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate);

    const totalInvestment = monthlyInvestment * months;
    const estimatedReturns = futureValue - totalInvestment;

    return {
      futureValue: Math.round(futureValue),
      totalInvestment: Math.round(totalInvestment),
      estimatedReturns: Math.round(estimatedReturns),
    };
  };

  const results = calculateSIP();

  const exportToCSV = () => {
    const data = [
      ['SIP Calculator Results'],
      ['Monthly Investment', `₹${monthlyInvestment.toLocaleString('en-IN')}`],
      ['Expected Return Rate', `${expectedReturn}%`],
      ['Time Period', `${timePeriod} years`],
      [
        'Total Investment',
        `₹${results.totalInvestment.toLocaleString('en-IN')}`,
      ],
      [
        'Estimated Returns',
        `₹${results.estimatedReturns.toLocaleString('en-IN')}`,
      ],
      ['Future Value', `₹${results.futureValue.toLocaleString('en-IN')}`],
      [''],
      ['Disclaimer: Illustrative only, not indicative of actual returns'],
    ];

    const csv = data.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nrp-calculator-sip-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="calculator bg-card border-border rounded-2xl border p-8">
      <div className="grid gap-12 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-8">
          <div>
            <Label className="mb-4 block">Monthly Investment</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                data-field="monthlyInvestment"
                className="flex-1"
              />
            </div>
            <Slider
              value={[monthlyInvestment]}
              onValueChange={([value]) => setMonthlyInvestment(value)}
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
              Your Investment Summary
            </h3>

            <div className="space-y-4">
              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Total Investment</span>
                <span className="text-primary text-xl font-semibold">
                  ₹{results.totalInvestment.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Estimated Returns</span>
                <span className="text-accent text-xl font-semibold">
                  ₹{results.estimatedReturns.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-primary text-lg font-medium">
                  Future Value
                </span>
                <span className="text-accent text-3xl font-bold">
                  ₹{results.futureValue.toLocaleString('en-IN')}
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
                    width: `${(results.totalInvestment / results.futureValue) * 100}%`,
                  }}
                />
                <div
                  className="bg-accent"
                  style={{
                    width: `${(results.estimatedReturns / results.futureValue) * 100}%`,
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
    </div>
  );
};

export default SIPCalculator;
