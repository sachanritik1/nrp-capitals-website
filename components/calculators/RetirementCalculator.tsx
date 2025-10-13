'use client';
import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import {
  inflationAdjustedValue,
  realRateOfReturn,
  calculateSIPForGoal,
} from '@/lib/finance-utils';
import RetirementChart from './RetirementChart';

const RetirementCalculator = () => {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlyExpenses, setMonthlyExpenses] = useState(50000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [inflationRate, setInflationRate] = useState(6);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);

  const calculateRetirement = () => {
    const yearsToRetirement = retirementAge - currentAge;
    const yearsInRetirement = lifeExpectancy - retirementAge;

    // Future monthly expenses at retirement (adjusted for inflation)
    const futureMonthlyExpenses = inflationAdjustedValue(
      monthlyExpenses,
      inflationRate,
      yearsToRetirement,
    );

    // Annual expenses at retirement
    const annualExpensesAtRetirement = futureMonthlyExpenses * 12;

    // Calculate real return rate
    const realReturn = realRateOfReturn(expectedReturn, inflationRate);

    // Corpus required using simplified calculation
    const corpusRequired =
      (annualExpensesAtRetirement * yearsInRetirement) / (1 + realReturn / 100);

    // Monthly SIP to achieve corpus using utility function
    const monthlySIP = calculateSIPForGoal(
      corpusRequired,
      expectedReturn,
      yearsToRetirement,
    );

    return {
      corpusRequired: Math.round(corpusRequired),
      monthlySIP: Math.round(monthlySIP),
      futureMonthlyExpenses: Math.round(futureMonthlyExpenses),
      yearsToRetirement,
      yearsInRetirement,
    };
  };

  const results = calculateRetirement();

  const exportToCSV = () => {
    const data = [
      ['Retirement Calculator Results'],
      ['Current Age', `${currentAge} years`],
      ['Retirement Age', `${retirementAge} years`],
      ['Life Expectancy', `${lifeExpectancy} years`],
      [
        'Current Monthly Expenses',
        `₹${monthlyExpenses.toLocaleString('en-IN')}`,
      ],
      ['Expected Return Rate', `${expectedReturn}%`],
      ['Inflation Rate', `${inflationRate}%`],
      ['Years to Retirement', `${results.yearsToRetirement} years`],
      [
        'Future Monthly Expenses',
        `₹${results.futureMonthlyExpenses.toLocaleString('en-IN')}`,
      ],
      ['Corpus Required', `₹${results.corpusRequired.toLocaleString('en-IN')}`],
      [
        'Monthly SIP Required',
        `₹${results.monthlySIP.toLocaleString('en-IN')}`,
      ],
      [''],
      ['Disclaimer: Illustrative only, not indicative of actual returns'],
    ];

    const csv = data.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nrp-calculator-retirement-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="calculator bg-card border-border rounded-2xl border p-8">
      <div className="grid gap-12 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-6">
          <div>
            <Label className="mb-4 block">Current Age</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                data-field="currentAge"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">years</span>
            </div>
            <Slider
              value={[currentAge]}
              onValueChange={([value]) => setCurrentAge(value)}
              min={18}
              max={60}
              step={1}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="mb-4 block">Retirement Age</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                data-field="retirementAge"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">years</span>
            </div>
            <Slider
              value={[retirementAge]}
              onValueChange={([value]) => setRetirementAge(value)}
              min={currentAge + 1}
              max={80}
              step={1}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="mb-4 block">Life Expectancy</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={lifeExpectancy}
                onChange={(e) => setLifeExpectancy(Number(e.target.value))}
                data-field="lifeExpectancy"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">years</span>
            </div>
            <Slider
              value={[lifeExpectancy]}
              onValueChange={([value]) => setLifeExpectancy(value)}
              min={retirementAge + 5}
              max={100}
              step={1}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="mb-4 block">Current Monthly Expenses</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={monthlyExpenses}
                onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
                data-field="monthlyExpenses"
                className="flex-1"
              />
            </div>
            <Slider
              value={[monthlyExpenses]}
              onValueChange={([value]) => setMonthlyExpenses(value)}
              min={10000}
              max={500000}
              step={5000}
              className="mt-2"
            />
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
              max={20}
              step={0.5}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="mb-4 block">
              Expected Inflation Rate (% p.a.)
            </Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                data-field="inflationRate"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">%</span>
            </div>
            <Slider
              value={[inflationRate]}
              onValueChange={([value]) => setInflationRate(value)}
              min={1}
              max={15}
              step={0.5}
              className="mt-2"
            />
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6" data-result>
          <div className="bg-accent/5 border-accent/20 rounded-xl border p-6">
            <h3 className="text-primary mb-6 font-serif text-2xl font-semibold">
              Your Retirement Plan
            </h3>

            <div className="space-y-4">
              <div className="bg-background rounded-lg p-4">
                <p className="text-muted-foreground mb-2 text-sm">
                  Corpus Required
                </p>
                <p className="text-accent text-3xl font-bold">
                  ₹{results.corpusRequired.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="bg-background rounded-lg p-4">
                <p className="text-muted-foreground mb-2 text-sm">
                  Monthly SIP Required
                </p>
                <p className="text-primary text-3xl font-bold">
                  ₹{results.monthlySIP.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-sm">
                  Years to Retirement
                </span>
                <span className="text-primary font-semibold">
                  {results.yearsToRetirement} years
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-sm">
                  Years in Retirement
                </span>
                <span className="text-primary font-semibold">
                  {results.yearsInRetirement} years
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Future Monthly Expenses
                </span>
                <span className="text-primary font-semibold">
                  ₹{results.futureMonthlyExpenses.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <Button onClick={exportToCSV} className="w-full" variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Results to CSV
          </Button>

          <div className="disclaimer text-center">
            Illustrative only — not indicative of actual returns. Actual
            retirement needs may vary. Consult a financial professional for
            personalized planning.
          </div>
        </div>
      </div>

      {/* Retirement Chart */}
      <RetirementChart
        monthlySIP={results.monthlySIP}
        annualRate={expectedReturn}
        yearsToRetirement={results.yearsToRetirement}
      />
    </div>
  );
};

export default RetirementCalculator;
