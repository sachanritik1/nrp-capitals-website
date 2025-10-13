import { TrendingUp, PiggyBank, Banknote } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SIPCalculator from '@/components/calculators/SIPCalculator';
import GoalCalculator from '@/components/calculators/GoalCalculator';
import RetirementCalculator from '@/components/calculators/RetirementCalculator';

const Tools = () => {
  return (
    <div id="tools">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6 text-center">
          <h1 className="heading-xl">Financial Tools & Calculators</h1>
          <p className="text-primary-foreground/90 mx-auto max-w-3xl text-xl">
            Plan your financial future with our interactive calculators and
            tools
          </p>
        </div>
      </section>

      {/* Calculators */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-5xl">
          <Tabs defaultValue="sip" className="w-full">
            <TabsList className="mb-12 grid w-full grid-cols-3">
              <TabsTrigger value="sip" className="text-base">
                <TrendingUp className="mr-2 h-4 w-4" />
                SIP Calculator
              </TabsTrigger>
              <TabsTrigger value="goal" className="text-base">
                <PiggyBank className="mr-2 h-4 w-4" />
                Goal Calculator
              </TabsTrigger>
              <TabsTrigger value="retirement" className="text-base">
                <Banknote className="mr-2 h-4 w-4" />
                Retirement Calculator
              </TabsTrigger>
            </TabsList>

            <TabsContent value="sip">
              <SIPCalculator />
            </TabsContent>

            <TabsContent value="goal">
              <GoalCalculator />
            </TabsContent>

            <TabsContent value="retirement">
              <RetirementCalculator />
            </TabsContent>
          </Tabs>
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

export default Tools;
