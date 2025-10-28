'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { calculateSIPForGoal, calculateLumpSum } from '@/lib/finance-utils';
import { useCurrencyFormatter } from '@/hooks/use-currency-formatter';
import GoalChart from './goal-chart';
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

const GoalCalculator = () => {
  const {
    formatCurrency,
    formatNumber,
    getCurrencySymbol,
    adjustValue,
    formatSliderLabel,
  } = useCurrencyFormatter();

  // Currency-aware validation schema
  const goalCalculatorSchema = z.object({
    targetAmount: z
      .number()
      .min(
        adjustValue(100000),
        `Minimum target is ${formatSliderLabel(100000)}`,
      )
      .max(
        adjustValue(50000000),
        `Maximum target is ${formatSliderLabel(50000000)}`,
      ),
    timePeriod: z
      .number()
      .min(1, 'Minimum time period is 1 year')
      .max(40, 'Maximum time period is 40 years'),
    expectedReturn: z
      .number()
      .min(1, 'Minimum return rate is 1%')
      .max(30, 'Maximum return rate is 30%'),
    currentSavings: z.number().min(0, 'Current savings cannot be negative'),
    inflationRate: z
      .number()
      .min(0, 'Minimum inflation rate is 0%')
      .max(20, 'Maximum inflation rate is 20%'),
  });

  // Initialize form with TanStack Form
  const form = useForm({
    defaultValues: {
      targetAmount: adjustValue(1000000),
      timePeriod: 10,
      expectedReturn: 12,
      currentSavings: 0,
      inflationRate: 5,
    },
  });

  return (
    <form.Subscribe
      selector={(state) => ({
        targetAmount: state.values.targetAmount,
        timePeriod: state.values.timePeriod,
        expectedReturn: state.values.expectedReturn,
        currentSavings: state.values.currentSavings,
        inflationRate: state.values.inflationRate,
      })}
    >
      {({
        targetAmount,
        timePeriod,
        expectedReturn,
        currentSavings,
        inflationRate,
      }) => {
        const calculateGoal = () => {
          // Adjust target amount for inflation
          const inflationAdjustedTarget =
            targetAmount * Math.pow(1 + inflationRate / 100, timePeriod);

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
          const remainingAmount =
            inflationAdjustedTarget - futureValueCurrentSavings;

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
            inflationAdjustedTarget: Math.round(inflationAdjustedTarget),
          };
        };

        const results = calculateGoal();

        return (
          <div className="calculator bg-card border-border rounded-2xl border p-8">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Inputs */}
              <div className="space-y-8">
                <form.Field
                  name="targetAmount"
                  validators={{
                    onChange: goalCalculatorSchema.shape.targetAmount,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Target Goal Amount</Label>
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
                          data-field="targetAmount"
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
                  name="timePeriod"
                  validators={{
                    onChange: goalCalculatorSchema.shape.timePeriod,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Time to Achieve (Years)
                      </Label>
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

                <form.Field
                  name="expectedReturn"
                  validators={{
                    onChange: goalCalculatorSchema.shape.expectedReturn,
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
                  name="currentSavings"
                  validators={{
                    onChange: goalCalculatorSchema.shape.currentSavings,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Current Savings (Optional)
                      </Label>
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
                          data-field="currentSavings"
                          className="flex-1"
                        />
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
                  name="inflationRate"
                  validators={{
                    onChange: goalCalculatorSchema.shape.inflationRate,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Expected Inflation Rate (% p.a.)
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
                        />
                        <span className="text-muted-foreground text-sm">%</span>
                      </div>
                      <Slider
                        value={[field.state.value]}
                        onValueChange={([value]) => field.handleChange(value)}
                        min={0}
                        max={20}
                        step={0.5}
                        className="mt-2"
                      />
                      <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                        <span>0%</span>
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
                        {formatCurrency(results.monthlySIP)}
                      </p>
                    </div>

                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Target Amount (Today)
                      </span>
                      <span className="text-primary text-xl font-semibold">
                        {formatCurrency(targetAmount)}
                      </span>
                    </div>

                    {inflationRate > 0 && (
                      <div className="border-border flex items-center justify-between border-b pb-4">
                        <span className="text-muted-foreground">
                          Inflation-Adjusted Target
                        </span>
                        <span className="text-accent text-xl font-semibold">
                          {formatCurrency(results.inflationAdjustedTarget)}
                        </span>
                      </div>
                    )}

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
                          {formatCurrency(results.futureValueCurrentSavings)}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-primary text-lg font-medium">
                        Total Investment
                      </span>
                      <span className="text-primary text-2xl font-bold">
                        {formatCurrency(results.totalInvestment)}
                      </span>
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
            <GoalChart
              monthlySIP={results.monthlySIP}
              currentSavings={currentSavings}
              annualRate={expectedReturn}
              years={timePeriod}
            />
          </div>
        );
      }}
    </form.Subscribe>
  );
};

export default GoalCalculator;
