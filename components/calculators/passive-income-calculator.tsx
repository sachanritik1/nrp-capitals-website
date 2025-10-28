'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { calculatePassiveIncome } from '@/lib/finance-utils';
import { useCurrencyFormatter } from '@/hooks/use-currency-formatter';
import PassiveIncomeChart from './passive-income-chart';
import { useForm } from '@tanstack/react-form';
import { z } from 'zod';

// Helper function to extract error message from validation errors
const getErrorMessage = (errors: unknown[]): string | null => {
  if (!errors || errors.length === 0) return null;
  const error = errors[0];
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'message' in error) {
    return (error as { message: string }).message;
  }
  return null;
};

const PassiveIncomeCalculator = () => {
  const {
    formatCurrency,
    formatNumber,
    getCurrencySymbol,
    adjustValue,
    formatSliderLabel,
  } = useCurrencyFormatter();

  // Currency-aware validation schema
  const passiveIncomeCalculatorSchema = z.object({
    inflationRate: z
      .number()
      .min(1, 'Minimum inflation rate is 1%')
      .max(15, 'Maximum inflation rate is 15%'),
    returnPostTax: z
      .number()
      .min(1, 'Minimum return rate is 1%')
      .max(20, 'Maximum return rate is 20%'),
    totalFundsToday: z
      .number()
      .min(
        adjustValue(100000),
        `Minimum corpus is ${formatSliderLabel(100000)}`,
      )
      .max(
        adjustValue(50000000),
        `Maximum corpus is ${formatSliderLabel(50000000)}`,
      ),
    expectedROI: z
      .number()
      .min(1, 'Minimum ROI is 1%')
      .max(20, 'Maximum ROI is 20%'),
    currentAge: z
      .number()
      .min(18, 'Minimum age is 18 years')
      .max(70, 'Maximum age is 70 years'),
    currentYear: z
      .number()
      .min(2020, 'Minimum year is 2020')
      .max(2050, 'Maximum year is 2050'),
    yearsTillRetirement: z
      .number()
      .min(1, 'Minimum period is 1 year')
      .max(50, 'Maximum period is 50 years'),
    monthlySWPToday: z
      .number()
      .min(adjustValue(5000), `Minimum SWP is ${formatSliderLabel(5000)}`)
      .max(adjustValue(500000), `Maximum SWP is ${formatSliderLabel(500000)}`),
  });

  // Initialize form with TanStack Form
  const form = useForm({
    defaultValues: {
      inflationRate: 6,
      returnPostTax: 8,
      totalFundsToday: adjustValue(10000000),
      expectedROI: 10,
      currentAge: 35,
      currentYear: 2025,
      yearsTillRetirement: 25,
      monthlySWPToday: adjustValue(50000),
    },
  });

  return (
    <form.Subscribe
      selector={(state) => ({
        inflationRate: state.values.inflationRate,
        returnPostTax: state.values.returnPostTax,
        totalFundsToday: state.values.totalFundsToday,
        expectedROI: state.values.expectedROI,
        currentAge: state.values.currentAge,
        currentYear: state.values.currentYear,
        yearsTillRetirement: state.values.yearsTillRetirement,
        monthlySWPToday: state.values.monthlySWPToday,
      })}
    >
      {({
        inflationRate,
        returnPostTax,
        totalFundsToday,
        expectedROI,
        currentAge,
        currentYear,
        yearsTillRetirement,
        monthlySWPToday,
      }) => {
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

        return (
          <div className="calculator bg-card border-border rounded-2xl border p-8">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Inputs */}
              <div className="space-y-6">
                <form.Field
                  name="inflationRate"
                  validators={{
                    onChange: passiveIncomeCalculatorSchema.shape.inflationRate,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Inflation Rate (% p.a.)
                      </Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="inflationRate"
                          className="flex-1"
                          step="0.5"
                        />
                        <span className="text-muted-foreground text-sm">%</span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={1}
                        max={15}
                        step={0.5}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>1%</span>
                        <span>15%</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="returnPostTax"
                  validators={{
                    onChange: passiveIncomeCalculatorSchema.shape.returnPostTax,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Return Post Tax (% p.a.)
                      </Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="returnPostTax"
                          className="flex-1"
                          step="0.5"
                        />
                        <span className="text-muted-foreground text-sm">%</span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={1}
                        max={20}
                        step={0.5}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>1%</span>
                        <span>20%</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="totalFundsToday"
                  validators={{
                    onChange:
                      passiveIncomeCalculatorSchema.shape.totalFundsToday,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Total Funds (Today)</Label>
                      <div className="mb-4 flex items-center gap-4">
                        <span className="text-muted-foreground text-sm">
                          {getCurrencySymbol()}
                        </span>
                        <Input
                          type="text"
                          value={formatNumber(field.state.value)}
                          onChange={(e) => {
                            const numericValue = e.target.value.replace(
                              /[^0-9]/g,
                              '',
                            );
                            field.handleChange(Number(numericValue) || 0);
                          }}
                          data-field="totalFundsToday"
                          className="flex-1"
                        />
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={adjustValue(100000)}
                        max={adjustValue(50000000)}
                        step={adjustValue(100000)}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>{formatSliderLabel(100000)}</span>
                        <span>{formatSliderLabel(50000000)}</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="expectedROI"
                  validators={{
                    onChange: passiveIncomeCalculatorSchema.shape.expectedROI,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Expected ROI (Future) (% p.a.)
                      </Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="expectedROI"
                          className="flex-1"
                          step="0.5"
                        />
                        <span className="text-muted-foreground text-sm">%</span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={1}
                        max={20}
                        step={0.5}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>1%</span>
                        <span>20%</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="currentAge"
                  validators={{
                    onChange: passiveIncomeCalculatorSchema.shape.currentAge,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Current Age</Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="currentAge"
                          className="flex-1"
                        />
                        <span className="text-muted-foreground text-sm">
                          years
                        </span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={18}
                        max={70}
                        step={1}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>18</span>
                        <span>70</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="currentYear"
                  validators={{
                    onChange: passiveIncomeCalculatorSchema.shape.currentYear,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Current Year</Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="currentYear"
                          className="flex-1"
                        />
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={2020}
                        max={2050}
                        step={1}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>2020</span>
                        <span>2050</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="yearsTillRetirement"
                  validators={{
                    onChange:
                      passiveIncomeCalculatorSchema.shape.yearsTillRetirement,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Years Till Retirement
                      </Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="yearsTillRetirement"
                          className="flex-1"
                        />
                        <span className="text-muted-foreground text-sm">
                          years
                        </span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={1}
                        max={50}
                        step={1}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>1</span>
                        <span>50</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field
                  name="monthlySWPToday"
                  validators={{
                    onChange:
                      passiveIncomeCalculatorSchema.shape.monthlySWPToday,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Monthly SWP (Today)</Label>
                      <div className="mb-4 flex items-center gap-4">
                        <span className="text-muted-foreground text-sm">
                          {getCurrencySymbol()}
                        </span>
                        <Input
                          type="text"
                          value={formatNumber(field.state.value)}
                          onChange={(e) => {
                            const numericValue = e.target.value.replace(
                              /[^0-9]/g,
                              '',
                            );
                            field.handleChange(Number(numericValue) || 0);
                          }}
                          data-field="monthlySWPToday"
                          className="flex-1"
                        />
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={adjustValue(5000)}
                        max={adjustValue(500000)}
                        step={adjustValue(5000)}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>{formatSliderLabel(5000)}</span>
                        <span>{formatSliderLabel(500000)}</span>
                      </div>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>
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
                        {formatCurrency(results.futureValueOfCorpus)}
                      </p>
                    </div>

                    <div className="bg-background rounded-lg p-4">
                      <p className="text-muted-foreground mb-2 text-sm">
                        Monthly SWP at Retirement
                      </p>
                      <p className="text-primary text-3xl font-bold">
                        {formatCurrency(results.monthlySWPAtRetirement)}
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

                <div className="disclaimer text-center">
                  Illustrative only — not indicative of actual returns. Actual
                  retirement needs may vary. Consult a financial professional
                  for personalized planning.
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
      }}
    </form.Subscribe>
  );
};

export default PassiveIncomeCalculator;
