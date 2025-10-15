'use client';

import { useState } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { calculatePassiveIncome } from '@/lib/finance-utils';
import PassiveIncomeChart from './PassiveIncomeChart';

const PassiveIncomeCalculator = () => {
  const [inflationRate, setInflationRate] = useState(6);
  const [returnPostTax, setReturnPostTax] = useState(8);
  const [totalFundsToday, setTotalFundsToday] = useState(10000000);
  const [expectedROI, setExpectedROI] = useState(10);
  const [currentAge, setCurrentAge] = useState(35);
  const [currentYear, setCurrentYear] = useState(2025);
  const [yearsTillRetirement, setYearsTillRetirement] = useState(25);
  const [monthlySWPToday, setMonthlySWPToday] = useState(50000);

  const results = calculatePassiveIncome({
    currentCorpus: totalFundsToday,
    growthRate: expectedROI,
    yearsToRetirement: yearsTillRetirement,
    withdrawalReturnRate: returnPostTax,
    inflationRate: inflationRate,
    initialMonthlyWithdrawal: monthlySWPToday,
    currentAge: currentAge,
    currentYear: currentYear,
  });

  const exportToCSV = () => {
    const data = [
      ['Passive Income Calculator Results'],
      [''],
      ['Input Parameters'],
      ['Inflation Rate', `${inflationRate}%`],
      ['Return (Post Tax)', `${returnPostTax}%`],
      ['Total Funds (Today)', `₹${totalFundsToday.toLocaleString('en-IN')}`],
      ['Expected ROI (Future)', `${expectedROI}%`],
      ['Current Age', `${currentAge} years`],
      ['Current Year', `${currentYear}`],
      ['Years Till Retirement', `${yearsTillRetirement} years`],
      ['Monthly SWP (Today)', `₹${monthlySWPToday.toLocaleString('en-IN')}`],
      [''],
      ['Results'],
      [
        'Future Value of Funds',
        `₹${results.futureValueOfCorpus.toLocaleString('en-IN')}`,
      ],
      [
        'Monthly SWP (at Retirement)',
        `₹${results.monthlySWPAtRetirement.toLocaleString('en-IN')}`,
      ],
      ['Retirement Age', `${results.retirementAge} years`],
      ['Retirement Year', `${results.retirementYear}`],
      ['Corpus Will Last Till Age', `${results.depletionAge} years`],
      ['Corpus Duration', `${results.yearsCorpusWillLast} years`],
      [
        'Real Return Rate (Post-tax, Post-inflation)',
        `${results.realReturnRate}%`,
      ],
      [''],
      ['Disclaimer: Illustrative only, not indicative of actual returns'],
    ];

    const csv = data.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nrp-calculator-passive-income-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="calculator bg-card border-border rounded-2xl border p-8">
      <div className="grid gap-12 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-6">
          <div>
            <Label className="mb-4 block">Inflation Rate (% p.a.)</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                data-field="inflationRate"
                className="flex-1"
                step="0.5"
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
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1%</span>
              <span>15%</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Return Post Tax (% p.a.)</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={returnPostTax}
                onChange={(e) => setReturnPostTax(Number(e.target.value))}
                data-field="returnPostTax"
                className="flex-1"
                step="0.5"
              />
              <span className="text-muted-foreground text-sm">%</span>
            </div>
            <Slider
              value={[returnPostTax]}
              onValueChange={([value]) => setReturnPostTax(value)}
              min={1}
              max={20}
              step={0.5}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1%</span>
              <span>20%</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Total Funds (Today)</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={totalFundsToday}
                onChange={(e) => setTotalFundsToday(Number(e.target.value))}
                data-field="totalFundsToday"
                className="flex-1"
              />
            </div>
            <Slider
              value={[totalFundsToday]}
              onValueChange={([value]) => setTotalFundsToday(value)}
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
            <Label className="mb-4 block">Expected ROI (Future) (% p.a.)</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={expectedROI}
                onChange={(e) => setExpectedROI(Number(e.target.value))}
                data-field="expectedROI"
                className="flex-1"
                step="0.5"
              />
              <span className="text-muted-foreground text-sm">%</span>
            </div>
            <Slider
              value={[expectedROI]}
              onValueChange={([value]) => setExpectedROI(value)}
              min={1}
              max={20}
              step={0.5}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1%</span>
              <span>20%</span>
            </div>
          </div>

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
              max={70}
              step={1}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>18</span>
              <span>70</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Current Year</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={currentYear}
                onChange={(e) => setCurrentYear(Number(e.target.value))}
                data-field="currentYear"
                className="flex-1"
              />
            </div>
            <Slider
              value={[currentYear]}
              onValueChange={([value]) => setCurrentYear(value)}
              min={2020}
              max={2050}
              step={1}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>2020</span>
              <span>2050</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Years Till Retirement</Label>
            <div className="mb-4 flex items-center gap-4">
              <Input
                type="number"
                value={yearsTillRetirement}
                onChange={(e) => setYearsTillRetirement(Number(e.target.value))}
                data-field="yearsTillRetirement"
                className="flex-1"
              />
              <span className="text-muted-foreground text-sm">years</span>
            </div>
            <Slider
              value={[yearsTillRetirement]}
              onValueChange={([value]) => setYearsTillRetirement(value)}
              min={1}
              max={50}
              step={1}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>1</span>
              <span>50</span>
            </div>
          </div>

          <div>
            <Label className="mb-4 block">Monthly SWP (Today)</Label>
            <div className="mb-4 flex items-center gap-4">
              <span className="text-muted-foreground text-sm">₹</span>
              <Input
                type="number"
                value={monthlySWPToday}
                onChange={(e) => setMonthlySWPToday(Number(e.target.value))}
                data-field="monthlySWPToday"
                className="flex-1"
              />
            </div>
            <Slider
              value={[monthlySWPToday]}
              onValueChange={([value]) => setMonthlySWPToday(value)}
              min={5000}
              max={500000}
              step={5000}
              className="mt-2"
            />
            <div className="text-muted-foreground mt-2 flex justify-between text-xs">
              <span>₹5K</span>
              <span>₹5L</span>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6" data-result>
          <div className="bg-accent/5 border-accent/20 rounded-xl border p-6">
            <h3 className="text-primary mb-6 font-serif text-2xl font-semibold">
              Your Passive Income Plan
            </h3>

            <div className="space-y-4">
              <div className="bg-background rounded-lg p-4">
                <p className="text-muted-foreground mb-2 text-sm">
                  Future Value of Funds
                </p>
                <p className="text-accent text-3xl font-bold">
                  ₹{results.futureValueOfCorpus.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="bg-background rounded-lg p-4">
                <p className="text-muted-foreground mb-2 text-sm">
                  Monthly SWP at Retirement
                </p>
                <p className="text-primary text-3xl font-bold">
                  ₹{results.monthlySWPAtRetirement.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-sm">
                  Corpus Will Last Till Age
                </span>
                <span className="text-primary font-semibold">
                  {results.depletionAge} years
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-sm">
                  Corpus Duration
                </span>
                <span className="text-primary font-semibold">
                  {results.yearsCorpusWillLast} years
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-sm">
                  Retirement Age
                </span>
                <span className="text-primary font-semibold">
                  {results.retirementAge} years
                </span>
              </div>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-sm">
                  Retirement Year
                </span>
                <span className="text-primary font-semibold">
                  {results.retirementYear}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-sm">
                  Real Return Rate
                </span>
                <span className="text-primary font-semibold">
                  {results.realReturnRate}%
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

      {/* Passive Income Chart */}
      <PassiveIncomeChart
        futureCorpus={results.futureValueOfCorpus}
        annualSWP={results.annualSWPAtRetirement}
        returnRate={returnPostTax}
        inflationRate={inflationRate}
        retirementAge={results.retirementAge}
        maxYears={Math.min(results.yearsCorpusWillLast + 5, 50)}
      />
    </div>
  );
};

export default PassiveIncomeCalculator;
