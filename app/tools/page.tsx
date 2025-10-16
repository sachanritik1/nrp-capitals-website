import {
  TrendingUp,
  PiggyBank,
  ArrowRight,
  ArrowUpRight,
  Wallet,
  Calculator,
} from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const Tools = () => {
  const tools: Array<{
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    href: string;
  }> = [
    {
      title: 'SIP',
      description: 'Calculate your SIP amount and pension easily',
      icon: TrendingUp,
      href: '/tools/sip-calculator',
    },
    {
      title: 'Step-Up SIP',
      description: 'Calculate SIP with annual increments for better returns',
      icon: ArrowUpRight,
      href: '/tools/stepup-sip-calculator',
    },
    {
      title: 'Future Value',
      description: 'Calculate the future value of your lumpsum investment',
      icon: Calculator,
      href: '/tools/future-value-calculator',
    },
    {
      title: 'Goal',
      description: 'Calculate your NPS amount and pension easily',
      icon: PiggyBank,
      href: '/tools/goal-calculator',
    },

    {
      title: 'Passive Income',
      description:
        'Plan your retirement income with SWP sustainability analysis',
      icon: Wallet,
      href: '/tools/passive-income-calculator',
    },
  ];

  return (
    <div id="tools">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6">
          <h1 className="heading-xl">Financial Planning Tools</h1>
          <p className="text-primary-foreground/90 max-w-3xl text-xl">
            Financial tools to help you manage finances ranging from FD
            calculator to SSY.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <Link key={tool.href} href={tool.href as any} className="group">
                <Card className="hover:border-accent h-full transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="bg-accent/10 mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                      <tool.icon className="text-accent h-6 w-6" />
                    </div>
                    <CardTitle className="flex items-center justify-between">
                      {tool.title}
                      <ArrowRight className="text-muted-foreground h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                    <CardDescription className="text-base">
                      {tool.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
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
