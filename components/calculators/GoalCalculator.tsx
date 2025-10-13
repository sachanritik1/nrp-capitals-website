'use client';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { calculateSIPForGoal, calculateLumpSum } from '@/lib/finance-utils';
import GoalChart from './GoalChart';

const GoalCalculator = () => {
  const [targetAmount, setTargetAmount] = useState(1000000);
  const [timePeriod, setTimePeriod] = useState(10);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [currentSavings, setCurrentSavings] = useState(0);

  const calculateGoal = () => {
    // Future value of current savings
    const futureValueCurrentSavings =
      currentSavings > 0
        ? calculateLumpSum({
            principal: currentSavings,
            annualRate: expectedReturn,
            years: timePeriod,
          }).futureValue
        : 0;

    // Remaining amount needed
    const remainingAmount = targetAmount - futureValueCurrentSavings;

    // Monthly SIP required using the utility function
    const monthlySIP =
      remainingAmount > 0
        ? calculateSIPForGoal(remainingAmount, expectedReturn, timePeriod)
        : 0;

    return {
      monthlySIP: Math.round(monthlySIP),
      totalInvestment: Math.round(
        monthlySIP * timePeriod * 12 + currentSavings,
      ),
      futureValueCurrentSavings: Math.round(futureValueCurrentSavings),
    };
  };

  const results = calculateGoal();

  const exportToCSV = () => {
    const data = [
      ['Goal Calculator Results'],
      ['Target Amount', `₹${targetAmount.toLocaleString('en-IN')}`],
      ['Time Period', `${timePeriod} years`],
      ['Expected Return Rate', `${expectedReturn}%`],
      ['Current Savings', `₹${currentSavings.toLocaleString('en-IN')}`],
      [
        'Monthly SIP Required',
        `₹${results.monthlySIP.toLocaleString('en-IN')}`,
      ],
      [
        'Total Investment Needed',
        `₹${results.totalInvestment.toLocaleString('en-IN')}`,
      ],
      [''],
      ['Disclaimer: Illustrative only, not indicative of actual returns'],
    ];

    const csv = data.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nrp-calculator-goal-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="calculator bg-card border-border rounded-2xl border p-8">
      <div className="grid gap-12 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-8">
          <div>
            <Label className="mb-4 block">Target Goal Amount</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={targetAmount}
                onChange={(e) => setTargetAmount(Number(e.target.value))}
                data-field="targetAmount"
                className="flex-1"
              />
            </div>
            <Slider
              value={[targetAmount]}
              onValueChange={([value]) => setTargetAmount(value)}
              min={100000}
              max={50000000}
              step={100000}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>₹1L</span>
              <span>₹5Cr</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Time to Achieve (Years)</Label>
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
            <Label className="mb-4 block">Current Savings (Optional)</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={currentSavings}
                onChange={(e) => setCurrentSavings(Number(e.target.value))}
                data-field="currentSavings"
                className="flex-1"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6" data-result>
          <div className="bg-accent/5 border-accent/20 rounded-xl border p-6">
            <h3 className="text-primary mb-6 font-serif text-2xl font-semibold">
              To Achieve Your Goal
            </h3>

            <div className="space-y-4">
              <div className="bg-background rounded-lg p-4 text-center">
                <p className="text-muted-foreground mb-2 text-sm">
                  Monthly SIP Required
                </p>
                <p className="text-accent text-4xl font-bold">
                  ₹{results.monthlySIP.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Target Amount</span>
                <span className="text-primary text-xl font-semibold">
                  ₹{targetAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-muted-foreground">Time Period</span>
                <span className="text-primary text-lg font-medium">
                  {timePeriod} years
                </span>
              </div>

              {currentSavings > 0 && (
                <div className="border-border flex items-center justify-between border-b pb-4">
                  <span className="text-muted-foreground">
                    Future Value of Current Savings
                  </span>
                  <span className="text-accent text-lg font-medium">
                    ₹{results.futureValueCurrentSavings.toLocaleString('en-IN')}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-primary text-lg font-medium">
                  Total Investment
                </span>
                <span className="text-primary text-2xl font-bold">
                  ₹{results.totalInvestment.toLocaleString('en-IN')}
                </span>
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
      <GoalChart
        monthlySIP={results.monthlySIP}
        currentSavings={currentSavings}
        annualRate={expectedReturn}
        years={timePeriod}
      />
    </div>
  );
};

export default GoalCalculator;
