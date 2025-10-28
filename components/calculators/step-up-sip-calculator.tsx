'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  calculateStepUpSIP,
  calculateStepUpSIPByAmount,
} from '@/lib/finance-utils';
import { useCurrencyFormatter } from '@/hooks/use-currency-formatter';
import StepUpSIPChart from './step-up-sip-chart';
import { useForm } from '@tanstack/react-form';
import { z } from 'zod';

type StepUpFrequency = 'monthly' | 'yearly';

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

const StepUpSIPCalculator = () => {
  const {
    formatCurrency,
    formatNumber,
    getCurrencySymbol,
    adjustValue,
    formatSliderLabel,
  } = useCurrencyFormatter();

  // Currency-aware validation schema
  const stepUpSIPCalculatorSchema = z.object({
    initialInvestment: z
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
    stepUpType: z.enum(['percentage', 'value']),
    stepUpPercentage: z
      .number()
      .min(1, 'Minimum step-up is 1%')
      .max(30, 'Maximum step-up is 30%'),
    stepUpValue: z
      .number()
      .min(adjustValue(100), `Minimum step-up is ${formatSliderLabel(100)}`)
      .max(
        adjustValue(50000),
        `Maximum step-up is ${formatSliderLabel(50000)}`,
      ),
    stepUpFrequency: z.enum(['monthly', 'yearly']),
  });

  // Initialize form with TanStack Form
  const form = useForm({
    defaultValues: {
      initialInvestment: adjustValue(5000),
      expectedReturn: 12,
      timePeriod: 10,
      stepUpType: 'percentage' as 'percentage' | 'value',
      stepUpPercentage: 10,
      stepUpValue: adjustValue(500),
      stepUpFrequency: 'yearly' as StepUpFrequency,
    },
  });

  return (
    <form.Subscribe
      selector={(state) => ({
        initialInvestment: state.values.initialInvestment,
        expectedReturn: state.values.expectedReturn,
        timePeriod: state.values.timePeriod,
        stepUpType: state.values.stepUpType,
        stepUpPercentage: state.values.stepUpPercentage,
        stepUpValue: state.values.stepUpValue,
        stepUpFrequency: state.values.stepUpFrequency,
      })}
    >
      {({
        initialInvestment,
        expectedReturn,
        timePeriod,
        stepUpType,
        stepUpPercentage,
        stepUpValue,
        stepUpFrequency,
      }) => {
        // Calculate using the appropriate function based on step-up type
        const results =
          stepUpType === 'percentage'
            ? calculateStepUpSIP(
                initialInvestment,
                expectedReturn,
                timePeriod,
                stepUpPercentage,
                stepUpFrequency,
              )
            : calculateStepUpSIPByAmount(
                initialInvestment,
                expectedReturn,
                timePeriod,
                stepUpValue,
                stepUpFrequency,
              );

        return (
          <div className="calculator bg-card border-border rounded-2xl border p-8">
            <div className="grid gap-12 md:grid-cols-2">
              {/* Inputs */}
              <div className="space-y-8">
                <form.Field
                  name="initialInvestment"
                  validators={{
                    onChange: stepUpSIPCalculatorSchema.shape.initialInvestment,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">
                        Initial Monthly Investment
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
                          data-field="initialInvestment"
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
                  name="stepUpFrequency"
                  validators={{
                    onChange: stepUpSIPCalculatorSchema.shape.stepUpFrequency,
                  }}
                >
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Step-Up Frequency</Label>
                      <Select
                        value={field.state.value}
                        onValueChange={(value) =>
                          field.handleChange(value as StepUpFrequency)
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
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                <form.Field name="stepUpType">
                  {(field) => (
                    <div>
                      <Label className="mb-4 block">Step-Up Type</Label>
                      <Select
                        value={field.state.value}
                        onValueChange={(value) =>
                          field.handleChange(value as 'percentage' | 'value')
                        }
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="percentage">
                            Percentage (%)
                          </SelectItem>
                          <SelectItem value="value">
                            Fixed Amount ({getCurrencySymbol()})
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      {field.state.meta.errors.length > 0 && (
                        <p className="mt-2 text-sm text-red-500">
                          {getErrorMessage(field.state.meta.errors)}
                        </p>
                      )}
                    </div>
                  )}
                </form.Field>

                {stepUpType === 'percentage' ? (
                  <form.Field
                    name="stepUpPercentage"
                    validators={{
                      onChange:
                        stepUpSIPCalculatorSchema.shape.stepUpPercentage,
                    }}
                  >
                    {(field) => (
                      <div>
                        <Label className="mb-4 block">
                          Step-Up Percentage (
                          {stepUpFrequency === 'monthly' ? 'Monthly' : 'Yearly'}
                          )
                        </Label>
                        <div className="mb-4 flex items-center gap-4">
                          <Input
                            type="number"
                            value={field.state.value}
                            onChange={(e) =>
                              field.handleChange(Number(e.target.value))
                            }
                            data-field="stepUpPercentage"
                            className="flex-1"
                          />
                          <span className="text-muted-foreground text-sm">
                            %
                          </span>
                        </div>
                        <Slider
                          value={[field.state.value]}
                          onValueChange={([value]) => field.handleChange(value)}
                          min={1}
                          max={30}
                          step={1}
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
                ) : (
                  <form.Field
                    name="stepUpValue"
                    validators={{
                      onChange: stepUpSIPCalculatorSchema.shape.stepUpValue,
                    }}
                  >
                    {(field) => (
                      <div>
                        <Label className="mb-4 block">
                          Step-Up Amount (
                          {stepUpFrequency === 'monthly' ? 'Monthly' : 'Yearly'}
                          )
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
                            data-field="stepUpValue"
                            className="flex-1"
                          />
                        </div>
                        <Slider
                          value={[field.state.value]}
                          onValueChange={([value]) => field.handleChange(value)}
                          min={adjustValue(100)}
                          max={adjustValue(50000)}
                          step={adjustValue(100)}
                          className="mt-2"
                        />
                        <div className="text-muted-foreground mt-2 flex justify-between text-xs">
                          <span>{formatSliderLabel(100)}</span>
                          <span>{formatSliderLabel(50000)}</span>
                        </div>
                        {field.state.meta.errors.length > 0 && (
                          <p className="mt-2 text-sm text-red-500">
                            {getErrorMessage(field.state.meta.errors)}
                          </p>
                        )}
                      </div>
                    )}
                  </form.Field>
                )}

                <form.Field
                  name="expectedReturn"
                  validators={{
                    onChange: stepUpSIPCalculatorSchema.shape.expectedReturn,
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
                    onChange: stepUpSIPCalculatorSchema.shape.timePeriod,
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
                    Your Step-Up SIP Summary
                  </h3>

                  <div className="space-y-4">
                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Initial Monthly SIP
                      </span>
                      <span className="text-primary text-lg font-medium">
                        {formatCurrency(initialInvestment)}
                      </span>
                    </div>

                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Step-Up{' '}
                        {stepUpFrequency === 'monthly'
                          ? '(Monthly)'
                          : '(Yearly)'}
                      </span>
                      <span className="text-primary text-lg font-medium">
                        {stepUpType === 'percentage'
                          ? `${stepUpPercentage}%`
                          : formatCurrency(stepUpValue)}
                      </span>
                    </div>

                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Final Monthly SIP
                      </span>
                      <span className="text-primary text-lg font-medium">
                        {formatCurrency(
                          Math.round(results.finalMonthlyInvestment),
                        )}
                      </span>
                    </div>

                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Total Investment
                      </span>
                      <span className="text-primary text-xl font-semibold">
                        {formatCurrency(Math.round(results.totalInvested))}
                      </span>
                    </div>

                    <div className="border-border flex items-center justify-between border-b pb-4">
                      <span className="text-muted-foreground">
                        Estimated Returns
                      </span>
                      <span className="text-accent text-xl font-semibold">
                        {formatCurrency(Math.round(results.returns))}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-primary text-lg font-medium">
                        Future Value
                      </span>
                      <span className="text-accent text-3xl font-bold">
                        {formatCurrency(Math.round(results.futureValue))}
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
            <StepUpSIPChart
              initialInvestment={initialInvestment}
              annualRate={expectedReturn}
              years={timePeriod}
              stepUpPercentage={
                stepUpType === 'percentage' ? stepUpPercentage : undefined
              }
              stepUpAmount={stepUpType === 'value' ? stepUpValue : undefined}
              stepUpFrequency={stepUpFrequency}
            />
          </div>
        );
      }}
    </form.Subscribe>
  );
};

export default StepUpSIPCalculator;
