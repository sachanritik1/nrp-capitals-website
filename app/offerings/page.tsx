'use client';

import { useState } from 'react';
import { TrendingUp, Users, BarChart3, Globe, Activity } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import LeadForm from '@/components/lead-form';
import Image from 'next/image';

const Offerings = () => {
  const [selectedOffering, setSelectedOffering] = useState<string | null>(null);

  return (
    <div id="offerings">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6 text-center">
          <h1 className="heading-xl">Our Offerings</h1>
          <p className="text-primary-foreground/90 mx-auto max-w-3xl text-xl">
            Comprehensive wealth distribution services tailored to your unique
            financial goals
          </p>
        </div>
      </section>

      {/* Mutual Fund Distribution */}
      <section
        id="mutual-funds"
        className="section-padding bg-background scroll-mt-20"
      >
        <div className="section-container">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="bg-accent/10 flex h-16 w-16 items-center justify-center rounded-2xl">
                <TrendingUp className="text-accent h-8 w-8" />
              </div>
              <div>
                <h2 className="heading-md text-primary">
                  Mutual Fund Distribution
                </h2>
                <p className="text-muted-foreground">
                  AMFI-registered distribution services
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 text-lg">
              As an AMFI-registered Mutual Fund Distributor, we provide access
              to a wide range of mutual fund schemes across categories. We help
              you navigate the investment landscape with proper documentation
              and regulatory compliance.
            </p>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem
                value="equity"
                className="border-border rounded-lg border px-6"
              >
                <AccordionTrigger className="text-lg font-semibold">
                  Equity Funds
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Access to diversified equity mutual funds across market
                  capitalizations and sectors. We assist with documentation and
                  KYC processes as per SEBI guidelines.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="debt"
                className="border-border rounded-lg border px-6"
              >
                <AccordionTrigger className="text-lg font-semibold">
                  Debt Funds
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Distribution of debt mutual funds including liquid,
                  short-term, and long-term debt funds. Suitable for
                  conservative investors seeking stable returns.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="hybrid"
                className="border-border rounded-lg border px-6"
              >
                <AccordionTrigger className="text-lg font-semibold">
                  Hybrid Funds
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Balanced and hybrid fund options that combine equity and debt
                  exposure. We help you understand the asset allocation and risk
                  profile of each scheme.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="sip"
                className="border-border rounded-lg border px-6"
              >
                <AccordionTrigger className="text-lg font-semibold">
                  SIP Services
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Systematic Investment Plan (SIP) facilitation for regular,
                  disciplined investing. We assist with SIP setup,
                  modifications, and tracking.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="international"
                className="border-border rounded-lg border px-6"
              >
                <AccordionTrigger className="text-lg font-semibold">
                  International Funds
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Access to mutual funds investing in international markets for
                  portfolio diversification. Complete support with documentation
                  and compliance requirements.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="disclaimer mt-8">
              Mutual Fund investments are subject to market risks, read all
              scheme related documents carefully. We do not provide investment
              advice or recommendations.
            </div>
          </div>
        </div>
      </section>

      {/* Family Office */}
      <section
        id="family-office"
        className="section-padding scroll-mt-20"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="bg-accent/10 flex h-16 w-16 items-center justify-center rounded-2xl">
                <Users className="text-accent h-8 w-8" />
              </div>
              <div>
                <h2 className="heading-md text-primary">
                  Family Office Services
                </h2>
                <p className="text-muted-foreground">
                  Comprehensive wealth distribution for families
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 text-lg">
              Our Family Office services provide a holistic approach to wealth
              distribution, estate planning coordination, and multi-generational
              financial organization. We act as a trusted partner in managing
              your family&apos;s financial affairs with confidentiality and
              professionalism.
            </p>

            <div className="mb-8 grid gap-6 md:grid-cols-2">
              {[
                'Portfolio consolidation and tracking',
                'Estate planning coordination',
                'Multi-generational wealth transition support',
                'Tax planning facilitation',
                'Risk management overview',
                'Philanthropic planning assistance',
              ].map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="bg-accent mt-2 h-2 w-2 rounded-full"></div>
                  <span className="text-muted-foreground">{service}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => setSelectedOffering('Family Office')}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Request Family Office Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* CFO Model */}
      <section
        id="cfo-model"
        className="section-padding bg-background scroll-mt-20"
      >
        <div className="section-container">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="bg-accent/10 flex h-16 w-16 items-center justify-center rounded-2xl">
                <BarChart3 className="text-accent h-8 w-8" />
              </div>
              <div>
                <h2 className="heading-md text-primary">CFO Model</h2>
                <p className="text-muted-foreground">
                  Strategic financial oversight for business owners
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 text-lg">
              The CFO (Chief Financial Officer) Model provides business owners
              with strategic financial oversight, helping you optimize cash
              flow, plan for business growth, and separate personal and business
              finances effectively.
            </p>

            <div className="bg-card border-border mb-8 rounded-2xl border p-8">
              <h3 className="text-primary mb-4 font-serif text-xl font-semibold">
                What&apos;s Included:
              </h3>
              <ul className="space-y-3">
                {[
                  'Business cash flow analysis and optimization',
                  'Personal vs. business financial separation',
                  'Growth capital planning support',
                  'Risk assessment for business owners',
                  'Succession planning coordination',
                  'Quarterly financial health reviews',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-accent font-bold">✓</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              onClick={() => setSelectedOffering('CFO Model')}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Request CFO Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* NRP 360° Dashboard */}
      <section
        id="dashboard"
        className="section-padding scroll-mt-20"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="bg-accent/10 flex h-16 w-16 items-center justify-center rounded-2xl">
                <Activity className="text-accent h-8 w-8" />
              </div>
              <div>
                <h2 className="heading-md text-primary">NRP 360° Dashboard</h2>
                <p className="text-muted-foreground">
                  Your complete financial overview
                </p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 text-lg">
              The NRP 360° Dashboard provides a comprehensive, real-time view of
              your entire financial portfolio. Track your investments, monitor
              performance, and stay informed about your financial health—all in
              one place.
            </p>

            <div className="border-border bg-muted group relative mb-8 overflow-hidden rounded-2xl border p-4">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop"
                alt="NRP 360° Dashboard Interface"
                className="w-full rounded-lg"
                width={1200}
                height={600}
              />
              <div className="bg-primary/90 absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <div className="text-primary-foreground p-8 text-center">
                  <h4 className="mb-2 font-serif text-2xl font-bold">
                    Interactive Dashboard Features
                  </h4>
                  <p className="text-primary-foreground/80">
                    Real-time portfolio tracking • Performance analytics • Goal
                    monitoring • Asset allocation
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: 'Real-time Updates', icon: '📊' },
                { label: 'Goal Tracking', icon: '🎯' },
                { label: 'Performance Reports', icon: '📈' },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-card border-border rounded-lg border p-6 text-center"
                >
                  <div className="mb-3 text-4xl">{feature.icon}</div>
                  <p className="text-primary font-medium">{feature.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BGR Framework */}
      <section
        id="bgr-framework"
        className="section-padding bg-background scroll-mt-20"
      >
        <div className="section-container">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="bg-accent/10 flex h-16 w-16 items-center justify-center rounded-2xl">
                <Globe className="text-accent h-8 w-8" />
              </div>
              <div>
                <h2 className="heading-md text-primary">BGR Framework</h2>
                <p className="text-muted-foreground">Base • Growth • Risk</p>
              </div>
            </div>

            <p className="text-muted-foreground mb-8 text-lg">
              Our proprietary BGR Framework helps you structure your portfolio
              across three key layers: Base (protection), Growth (wealth
              creation), and Risk (opportunistic). This balanced approach
              ensures financial stability while pursuing growth objectives.
            </p>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: 'Base',
                  description:
                    'Foundation layer focused on capital protection and liquidity',
                  color: 'bg-blue-500',
                },
                {
                  title: 'Growth',
                  description:
                    'Core wealth creation through diversified long-term investments',
                  color: 'bg-green-500',
                },
                {
                  title: 'Risk',
                  description:
                    'Opportunistic layer for higher growth potential',
                  color: 'bg-orange-500',
                },
              ].map((layer, index) => (
                <div key={index} className="feature-card">
                  <div
                    className={`h-12 w-12 ${layer.color} mb-4 rounded-lg`}
                  ></div>
                  <h3 className="text-primary mb-3 font-serif text-xl font-semibold">
                    {layer.title}
                  </h3>
                  <p className="text-muted-foreground">{layer.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request Modal */}
      <Dialog
        open={selectedOffering !== null}
        onOpenChange={() => setSelectedOffering(null)}
      >
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              Request {selectedOffering} Consultation
            </DialogTitle>
          </DialogHeader>
          <LeadForm source={`Offerings - ${selectedOffering}`} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Offerings;
