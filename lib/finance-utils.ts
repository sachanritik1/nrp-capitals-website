/**
 * Financial Utility Functions
 * Pure functional utilities for Time Value of Money calculations
 * Used across SIP, SWP, and other financial calculators
 */

// ==================== TYPE DEFINITIONS ====================

export interface CompoundingParams {
  principal: number;
  rate: number; // Annual rate in percentage
  time: number; // Time in years
  frequency?: number; // Compounding frequency per year (default: 12 for monthly)
}

export interface SIPParams {
  monthlyInvestment: number;
  annualRate: number; // in percentage
  years: number;
}

export interface SWPParams {
  principal: number;
  monthlyWithdrawal: number;
  annualRate: number; // in percentage
  years: number;
}

export interface LumpSumParams {
  principal: number;
  annualRate: number;
  years: number;
  compoundingFrequency?: number;
}

export interface EMIParams {
  principal: number;
  annualRate: number;
  years: number;
}

export interface CashFlow {
  period: number;
  amount: number;
}

// ==================== CORE UTILITY FUNCTIONS ====================

/**
 * Converts annual rate to periodic rate
 * @param annualRate - Annual rate in percentage
 * @param frequency - Number of periods per year
 * @returns Periodic rate as decimal
 */
export const getPeriodicRate = (
  annualRate: number,
  frequency: number = 12,
): number => annualRate / (100 * frequency);

/**
 * Converts years to total periods
 * @param years - Number of years
 * @param frequency - Periods per year
 * @returns Total number of periods
 */
export const getTotalPeriods = (
  years: number,
  frequency: number = 12,
): number => years * frequency;

/**
 * Calculates compound interest factor
 * Formula: (1 + r)^n
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Compound interest factor
 */
export const compoundFactor = (rate: number, periods: number): number =>
  Math.pow(1 + rate, periods);

/**
 * Calculates present value factor
 * Formula: 1 / (1 + r)^n
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Present value factor
 */
export const presentValueFactor = (rate: number, periods: number): number =>
  1 / compoundFactor(rate, periods);

/**
 * Calculates future value of a single lump sum
 * Formula: PV * (1 + r)^n
 * @param principal - Initial investment
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Future value
 */
export const futureValueLumpSum = (
  principal: number,
  rate: number,
  periods: number,
): number => principal * compoundFactor(rate, periods);

/**
 * Calculates present value of a single future amount
 * Formula: FV / (1 + r)^n
 * @param futureValue - Future amount
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Present value
 */
export const presentValueLumpSum = (
  futureValue: number,
  rate: number,
  periods: number,
): number => futureValue * presentValueFactor(rate, periods);

/**
 * Calculates future value of an annuity (regular payments)
 * Formula: PMT * [((1 + r)^n - 1) / r]
 * @param payment - Regular payment amount
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Future value of annuity
 */
export const futureValueAnnuity = (
  payment: number,
  rate: number,
  periods: number,
): number => {
  if (rate === 0) return payment * periods;
  return payment * ((compoundFactor(rate, periods) - 1) / rate);
};

/**
 * Calculates present value of an annuity
 * Formula: PMT * [(1 - (1 + r)^-n) / r]
 * @param payment - Regular payment amount
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Present value of annuity
 */
export const presentValueAnnuity = (
  payment: number,
  rate: number,
  periods: number,
): number => {
  if (rate === 0) return payment * periods;
  return payment * ((1 - presentValueFactor(rate, periods)) / rate);
};

/**
 * Calculates the payment amount for an annuity given present value
 * Formula: PV * [r / (1 - (1 + r)^-n)]
 * Used for loan EMI calculations
 * @param presentValue - Loan amount or present value
 * @param rate - Periodic rate as decimal
 * @param periods - Number of periods
 * @returns Payment amount
 */
export const paymentFromPV = (
  presentValue: number,
  rate: number,
  periods: number,
): number => {
  if (rate === 0) return presentValue / periods;
  return presentValue * (rate / (1 - presentValueFactor(rate, periods)));
};

// ==================== COMPOUNDING JOURNEY FUNCTIONS ====================

/**
 * Generates a complete compounding journey for lump sum investment
 * @param params - Lump sum parameters
 * @returns Array of period-wise balances
 */
export const generateLumpSumJourney = ({
  principal,
  annualRate,
  years,
  compoundingFrequency = 12,
}: LumpSumParams): CashFlow[] => {
  const periodicRate = getPeriodicRate(annualRate, compoundingFrequency);
  const totalPeriods = getTotalPeriods(years, compoundingFrequency);

  return Array.from({ length: totalPeriods + 1 }, (_, period) => ({
    period,
    amount: futureValueLumpSum(principal, periodicRate, period),
  }));
};

/**
 * Generates a complete compounding journey for SIP
 * Tracks investment, returns, and total value over time
 * @param params - SIP parameters
 * @returns Array of detailed period-wise data
 */
export const generateSIPJourney = ({
  monthlyInvestment,
  annualRate,
  years,
}: SIPParams): Array<{
  period: number;
  totalInvested: number;
  futureValue: number;
  returns: number;
}> => {
  const monthlyRate = getPeriodicRate(annualRate);
  const totalMonths = getTotalPeriods(years);

  return Array.from({ length: totalMonths + 1 }, (_, month) => {
    const totalInvested = monthlyInvestment * month;
    const futureValue =
      month === 0
        ? 0
        : futureValueAnnuity(monthlyInvestment, monthlyRate, month);
    const returns = futureValue - totalInvested;

    return {
      period: month,
      totalInvested,
      futureValue,
      returns,
    };
  });
};

/**
 * Generates a complete compounding journey for SWP
 * Tracks withdrawals and remaining balance over time
 * @param params - SWP parameters
 * @returns Array of detailed period-wise data
 */
export const generateSWPJourney = ({
  principal,
  monthlyWithdrawal,
  annualRate,
  years,
}: SWPParams): Array<{
  period: number;
  balance: number;
  totalWithdrawn: number;
  interestEarned: number;
}> => {
  const monthlyRate = getPeriodicRate(annualRate);
  const totalMonths = getTotalPeriods(years);

  let balance = principal;
  const journey = [
    {
      period: 0,
      balance: principal,
      totalWithdrawn: 0,
      interestEarned: 0,
    },
  ];

  for (let month = 1; month <= totalMonths; month++) {
    const interestEarned = balance * monthlyRate;
    balance = balance + interestEarned - monthlyWithdrawal;

    // Stop if balance goes negative
    if (balance < 0) {
      balance = 0;
    }

    journey.push({
      period: month,
      balance,
      totalWithdrawn: monthlyWithdrawal * month,
      interestEarned: journey[month - 1].interestEarned + interestEarned,
    });

    if (balance === 0) break;
  }

  return journey;
};

/**
 * Generates EMI amortization schedule
 * @param params - EMI parameters
 * @returns Array of detailed payment schedule
 */
export const generateEMISchedule = ({
  principal,
  annualRate,
  years,
}: EMIParams): Array<{
  period: number;
  emi: number;
  principal: number;
  interest: number;
  balance: number;
  totalInterest: number;
}> => {
  const monthlyRate = getPeriodicRate(annualRate);
  const totalMonths = getTotalPeriods(years);
  const emi = paymentFromPV(principal, monthlyRate, totalMonths);

  let balance = principal;
  let totalInterest = 0;

  const schedule = [
    {
      period: 0,
      emi: 0,
      principal: 0,
      interest: 0,
      balance: principal,
      totalInterest: 0,
    },
  ];

  for (let month = 1; month <= totalMonths; month++) {
    const interest = balance * monthlyRate;
    const principalPaid = emi - interest;
    balance -= principalPaid;
    totalInterest += interest;

    schedule.push({
      period: month,
      emi,
      principal: principalPaid,
      interest,
      balance: Math.max(0, balance),
      totalInterest,
    });
  }

  return schedule;
};

// ==================== CALCULATOR SPECIFIC FUNCTIONS ====================

/**
 * Calculates SIP returns
 * @param params - SIP parameters
 * @returns Object with investment details
 */
export const calculateSIP = ({
  monthlyInvestment,
  annualRate,
  years,
}: SIPParams) => {
  const monthlyRate = getPeriodicRate(annualRate);
  const totalMonths = getTotalPeriods(years);

  const totalInvested = monthlyInvestment * totalMonths;
  const futureValue = futureValueAnnuity(
    monthlyInvestment,
    monthlyRate,
    totalMonths,
  );
  const returns = futureValue - totalInvested;

  return {
    totalInvested,
    futureValue,
    returns,
    absoluteReturn: returns,
    absoluteReturnPercentage: (returns / totalInvested) * 100,
    cagrPercentage: annualRate, // Approximation for SIP
  };
};

/**
 * Calculates Step-Up SIP returns
 * @param initialInvestment - Starting monthly SIP amount
 * @param annualRate - Expected annual return rate
 * @param years - Investment period in years
 * @param stepUpPercentage - Increment percentage
 * @param frequency - Step-up frequency: 'monthly' or 'yearly' (default: 'yearly')
 * @returns Object with investment details
 */
export const calculateStepUpSIP = (
  initialInvestment: number,
  annualRate: number,
  years: number,
  stepUpPercentage: number,
  frequency: 'monthly' | 'yearly' = 'yearly',
) => {
  const monthlyRate = getPeriodicRate(annualRate);
  let totalInvested = 0;
  let futureValue = 0;
  let currentMonthlyInvestment = initialInvestment;

  if (frequency === 'yearly') {
    // Calculate year by year with annual step-up
    for (let year = 0; year < years; year++) {
      // Calculate for this year's monthly investments
      for (let month = 0; month < 12; month++) {
        const monthsRemaining = (years - year) * 12 - month;
        totalInvested += currentMonthlyInvestment;
        futureValue +=
          currentMonthlyInvestment *
          compoundFactor(monthlyRate, monthsRemaining);
      }
      // Increase investment for next year
      currentMonthlyInvestment =
        currentMonthlyInvestment * (1 + stepUpPercentage / 100);
    }
  } else {
    // Monthly step-up
    const totalMonths = years * 12;
    for (let month = 0; month < totalMonths; month++) {
      const monthsRemaining = totalMonths - month;
      totalInvested += currentMonthlyInvestment;
      futureValue +=
        currentMonthlyInvestment * compoundFactor(monthlyRate, monthsRemaining);
      // Increase investment for next month
      currentMonthlyInvestment =
        currentMonthlyInvestment * (1 + stepUpPercentage / 100);
    }
  }

  const returns = futureValue - totalInvested;
  const finalMonthlyInvestment =
    frequency === 'yearly'
      ? currentMonthlyInvestment / (1 + stepUpPercentage / 100)
      : currentMonthlyInvestment / (1 + stepUpPercentage / 100);

  return {
    totalInvested,
    futureValue,
    returns,
    absoluteReturn: returns,
    absoluteReturnPercentage: (returns / totalInvested) * 100,
    finalMonthlyInvestment,
  };
};

/**
 * Generates a complete compounding journey for Step-Up SIP
 * @param initialInvestment - Starting monthly SIP amount
 * @param annualRate - Expected annual return rate
 * @param years - Investment period in years
 * @param stepUpPercentage - Increment percentage
 * @param frequency - Step-up frequency: 'monthly' or 'yearly' (default: 'yearly')
 * @returns Array of year-wise data
 */
export const generateStepUpSIPJourney = (
  initialInvestment: number,
  annualRate: number,
  years: number,
  stepUpPercentage: number,
  frequency: 'monthly' | 'yearly' = 'yearly',
): Array<{
  year: number;
  monthlyInvestment: number;
  yearlyInvestment: number;
  totalInvested: number;
  futureValue: number;
  returns: number;
}> => {
  const monthlyRate = getPeriodicRate(annualRate);
  let totalInvested = 0;
  let futureValue = 0;
  let currentMonthlyInvestment = initialInvestment;
  const journey = [];

  if (frequency === 'yearly') {
    for (let year = 1; year <= years; year++) {
      const yearlyInvestment = currentMonthlyInvestment * 12;

      // Calculate this year's contribution to future value
      for (let month = 0; month < 12; month++) {
        const monthsRemaining = (years - year + 1) * 12 - month;
        totalInvested += currentMonthlyInvestment;
        futureValue +=
          currentMonthlyInvestment *
          compoundFactor(monthlyRate, monthsRemaining);
      }

      journey.push({
        year,
        monthlyInvestment: currentMonthlyInvestment,
        yearlyInvestment,
        totalInvested,
        futureValue,
        returns: futureValue - totalInvested,
      });

      // Step up for next year
      currentMonthlyInvestment =
        currentMonthlyInvestment * (1 + stepUpPercentage / 100);
    }
  } else {
    // Monthly step-up: aggregate by year for display
    const totalMonths = years * 12;
    let monthlyInvestmentAtYearStart = initialInvestment;

    for (let year = 1; year <= years; year++) {
      let yearlyInvestment = 0;

      for (let month = 0; month < 12; month++) {
        const absoluteMonth = (year - 1) * 12 + month;
        if (absoluteMonth >= totalMonths) break;

        const monthsRemaining = totalMonths - absoluteMonth;
        totalInvested += currentMonthlyInvestment;
        yearlyInvestment += currentMonthlyInvestment;
        futureValue +=
          currentMonthlyInvestment *
          compoundFactor(monthlyRate, monthsRemaining);

        // Step up each month
        currentMonthlyInvestment =
          currentMonthlyInvestment * (1 + stepUpPercentage / 100);
      }

      journey.push({
        year,
        monthlyInvestment: monthlyInvestmentAtYearStart,
        yearlyInvestment,
        totalInvested,
        futureValue,
        returns: futureValue - totalInvested,
      });

      monthlyInvestmentAtYearStart = currentMonthlyInvestment;
    }
  }

  return journey;
};

/**
 * Calculates SWP sustainability
 * @param params - SWP parameters
 * @returns Object with withdrawal details
 */
export const calculateSWP = ({
  principal,
  monthlyWithdrawal,
  annualRate,
  years,
}: SWPParams) => {
  const journey = generateSWPJourney({
    principal,
    monthlyWithdrawal,
    annualRate,
    years,
  });
  const finalPeriod = journey[journey.length - 1];
  const totalMonths = getTotalPeriods(years);

  return {
    initialInvestment: principal,
    monthlyWithdrawal,
    totalWithdrawn: finalPeriod.totalWithdrawn,
    finalBalance: finalPeriod.balance,
    totalInterestEarned: finalPeriod.interestEarned,
    monthsUntilDepletion:
      finalPeriod.balance > 0 ? totalMonths : finalPeriod.period,
    isSustainable: finalPeriod.balance > 0,
  };
};

/**
 * Calculates lump sum investment returns
 * @param params - Lump sum parameters
 * @returns Object with investment details
 */
export const calculateLumpSum = ({
  principal,
  annualRate,
  years,
  compoundingFrequency = 12,
}: LumpSumParams) => {
  const periodicRate = getPeriodicRate(annualRate, compoundingFrequency);
  const totalPeriods = getTotalPeriods(years, compoundingFrequency);

  const futureValue = futureValueLumpSum(principal, periodicRate, totalPeriods);
  const returns = futureValue - principal;

  return {
    principal,
    futureValue,
    returns,
    absoluteReturn: returns,
    absoluteReturnPercentage: (returns / principal) * 100,
    cagrPercentage: annualRate,
  };
};

/**
 * Calculates EMI and total loan cost
 * @param params - EMI parameters
 * @returns Object with loan details
 */
export const calculateEMI = ({ principal, annualRate, years }: EMIParams) => {
  const monthlyRate = getPeriodicRate(annualRate);
  const totalMonths = getTotalPeriods(years);

  const emi = paymentFromPV(principal, monthlyRate, totalMonths);
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  return {
    emi,
    principal,
    totalInterest,
    totalPayment,
    interestPercentage: (totalInterest / principal) * 100,
  };
};

// ==================== ADVANCED UTILITY FUNCTIONS ====================

/**
 * Calculates CAGR (Compound Annual Growth Rate)
 * @param initialValue - Starting value
 * @param finalValue - Ending value
 * @param years - Investment period in years
 * @returns CAGR as percentage
 */
export const calculateCAGR = (
  initialValue: number,
  finalValue: number,
  years: number,
): number => {
  return (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100;
};

/**
 * Calculates the amount needed to reach a future goal
 * @param futureGoal - Target amount
 * @param annualRate - Expected annual return rate
 * @param years - Time period
 * @returns Required monthly SIP amount
 */
export const calculateSIPForGoal = (
  futureGoal: number,
  annualRate: number,
  years: number,
): number => {
  const monthlyRate = getPeriodicRate(annualRate);
  const totalMonths = getTotalPeriods(years);

  if (monthlyRate === 0) return futureGoal / totalMonths;

  return (
    futureGoal / ((compoundFactor(monthlyRate, totalMonths) - 1) / monthlyRate)
  );
};

/**
 * Calculates inflation-adjusted future value
 * @param presentValue - Current value
 * @param inflationRate - Annual inflation rate
 * @param years - Time period
 * @returns Inflation-adjusted future value
 */
export const inflationAdjustedValue = (
  presentValue: number,
  inflationRate: number,
  years: number,
): number => {
  return futureValueLumpSum(presentValue, inflationRate / 100, years);
};

/**
 * Calculates real rate of return (adjusted for inflation)
 * @param nominalRate - Nominal rate of return
 * @param inflationRate - Inflation rate
 * @returns Real rate of return
 */
export const realRateOfReturn = (
  nominalRate: number,
  inflationRate: number,
): number => {
  return ((1 + nominalRate / 100) / (1 + inflationRate / 100) - 1) * 100;
};

/**
 * Pipe function for composing multiple calculations
 * @param fns - Array of functions to pipe
 * @returns Composed function
 */
export const pipe =
  <T>(...fns: Array<(arg: T) => T>) =>
  (value: T): T =>
    fns.reduce((acc, fn) => fn(acc), value);

/**
 * Curried version of futureValueLumpSum for partial application
 */
export const curriedFutureValue =
  (principal: number) =>
  (rate: number) =>
  (periods: number): number =>
    futureValueLumpSum(principal, rate, periods);

/**
 * Formats currency for display
 * @param amount - Amount to format
 * @param currency - Currency code (default: INR)
 * @param locale - Locale string (default: en-IN)
 * @returns Formatted currency string
 */
export const formatCurrency = (
  amount: number,
  currency: string = 'INR',
  locale: string = 'en-IN',
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formats percentage for display
 * @param value - Percentage value
 * @param decimals - Number of decimal places
 * @returns Formatted percentage string
 */
export const formatPercentage = (
  value: number,
  decimals: number = 2,
): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Rounds to specified decimal places
 * @param value - Value to round
 * @param decimals - Number of decimal places
 * @returns Rounded value
 */
export const roundTo = (value: number, decimals: number = 2): number => {
  const multiplier = Math.pow(10, decimals);
  return Math.round(value * multiplier) / multiplier;
};
