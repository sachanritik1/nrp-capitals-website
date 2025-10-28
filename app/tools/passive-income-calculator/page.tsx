import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PassiveIncomeCalculator from '@/components/calculators/passive-income-calculator';

const PassiveIncomeCalculatorPage = () => {
  return (
    <div id="passive-income-calculator">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6">
          <Link href="/tools">
            <Button
              variant="ghost"
              className="text-primary-foreground hover:bg-primary-foreground/10 mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tools
            </Button>
          </Link>
          <h1 className="heading-xl">Passive Income Calculator</h1>
          <p className="text-primary-foreground/90 max-w-3xl text-xl">
            Calculate how long your retirement corpus will last with systematic
            withdrawal plan (SWP) and plan your passive income with
            inflation-adjusted projections
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-6xl">
          <PassiveIncomeCalculator />
        </div>
      </section>

      {/* Disclaimer */}
      <section
        className="py-8"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <div className="disclaimer mx-auto max-w-4xl text-center">
            <strong>Important:</strong> All calculations are illustrative only
            and not indicative of actual returns. Actual retirement needs may
            vary. Please consult a financial professional for personalized
            planning.
          </div>
        </div>
      </section>
    </div>
  );
};

export default PassiveIncomeCalculatorPage;
