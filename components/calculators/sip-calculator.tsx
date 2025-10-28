'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { calculateSIP } from '@/lib/finance-utils';
import { useCurrencyFormatter } from '@/hooks/use-currency-formatter';
import InvestmentChart from './investment-chart';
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

const SIPCalculator = () => {
  const {
    formatCurrency,
    formatNumber,
    getCurrencySymbol,
    adjustValue,
    formatSliderLabel,
  } = useCurrencyFormatter();

  // Currency-aware validation schema
  const sipCalculatorSchema = z.object({
    monthlyInvestment: z
      .number()
      .min(adjustValue(500), `Minimum investment is ${formatSliderLabel(500)}`)
      .max(
        adjustValue(100000),
        `Maximum investment is ${formatSliderLabel(100000)}`,
      ),
    expectedReturn: z
      .number()
      .min(1, 'Minimum return rate is 1%')
      .max(30, 'Maximum return rate is 30%'),
    timePeriod: z
      .number()
      .min(1, 'Minimum time period is 1 year')
      .max(40, 'Maximum time period is 40 years'),
  });

  // Initialize form with TanStack Form
  const form = useForm({
    defaultValues: {
      monthlyInvestment: adjustValue(5000),
      expectedReturn: 12,
      timePeriod: 10,
    },
  });

  return (
    <form.Subscribe
      selector={(state) => ({
        monthlyInvestment: state.values.monthlyInvestment,
        expectedReturn: state.values.expectedReturn,
        timePeriod: state.values.timePeriod,
      })}
    >
      {({ monthlyInvestment, expectedReturn, timePeriod }) => {
        const results = calculateSIP({
          monthlyInvestment,
          annualRate: expectedReturn,
          years: timePeriod,
        });

        return (
          <div className="calculator bg-card border-border rounded-2xl border p-8">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Inputs */}
              <div className="space-y-8">
                <form.Field
                  name="monthlyInvestment"
                  validators={{
                    onChange: sipCalculatorSchema.shape.monthlyInvestment,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Monthly Investment</Label>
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
                          data-field="monthlyInvestment"
                          className="flex-1"
                        />
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={adjustValue(500)}
                        max={adjustValue(100000)}
                        step={adjustValue(500)}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>{formatSliderLabel(500)}</span>
                        <span>{formatSliderLabel(100000)}</span>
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
                  name="expectedReturn"
                  validators={{
                    onChange: sipCalculatorSchema.shape.expectedReturn,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Expected Return Rate (% p.a.)
                      </Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="expectedReturn"
                          className="flex-1"
                        />
                        <span className="text-muted-foreground text-sm">%</span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={1}
                        max={30}
                        step={0.5}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>1%</span>
                        <span>30%</span>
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
                  name="timePeriod"
                  validators={{
                    onChange: sipCalculatorSchema.shape.timePeriod,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Time Period (Years)</Label>
                      <div className="mb-4 flex items-center gap-4">
                        <Input
                          type="number"
                          value={field.state.value}
                          onChange={(e) =>
                            field.handleChange(Number(e.target.value))
                          }
                          data-field="timePeriod"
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
                        max={40}
                        step={1}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>1 year</span>
                        <span>40 years</span>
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
                    Your Investment Summary
                  </h3>

                  <div className="space-y-4">
                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Total Investment
                      </span>
                      <span className="text-primary text-xl font-semibold">
                        {formatCurrency(results.totalInvested)}
                      </span>
                    </div>

                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Estimated Returns
                      </span>
                      <span className="text-accent text-xl font-semibold">
                        {formatCurrency(results.returns)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-primary text-lg font-medium">
                        Future Value
                      </span>
                      <span className="text-accent text-3xl font-bold">
                        {formatCurrency(results.futureValue)}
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
                        <span className="text-muted-foreground text-sm">
                          Returns
                        </span>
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

                <div className="disclaimer text-center">
                  Illustrative only — not indicative of actual returns. Read
                  scheme-related documents carefully.
                </div>
              </div>
            </div>

            {/* Investment Chart */}
            <InvestmentChart
              monthlyInvestment={monthlyInvestment}
              annualRate={expectedReturn}
              years={timePeriod}
            />
          </div>
        );
      }}
    </form.Subscribe>
  );
};

export default SIPCalculator;
