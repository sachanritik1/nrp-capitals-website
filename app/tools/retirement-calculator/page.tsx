import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import RetirementCalculator from '@/components/calculators/RetirementCalculator';

const RetirementCalculatorPage = () => {
  return (
    <div id="retirement-calculator">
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
          <h1 className="heading-xl">Retirement Calculator</h1>
          <p className="text-primary-foreground/90 max-w-3xl text-xl">
            Plan your retirement corpus and calculate the monthly investment
            needed to secure your golden years
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-6xl">
          <RetirementCalculator />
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
            and not indicative of actual returns. Mutual Fund investments are
            subject to market risks. Past performance may or may not be
            sustained in future. Please read all scheme-related documents
            carefully before investing.
          </div>
        </div>
      </section>
    </div>
  );
};

export default RetirementCalculatorPage;
