'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Users,
  Globe,
  TrendingUp,
  Download,
  Linkedin,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';
import { COMPANY_INFO } from '@/lib/constants';

const About = () => {
  const [selectedLeader, setSelectedLeader] = useState<number | null>(null);

  const leaders = [
    {
      name: 'Rajesh Patel',
      role: 'Founder & CEO',
      bio: 'With over 25 years in financial services, Rajesh founded NRP Capitals with a vision to democratize quality financial planning for Indian families.',
      photo:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
      linkedin: '#',
      milestones: [
        'AMFI certified since 1998',
        'Served 2000+ families',
        'Featured speaker at industry conferences',
      ],
    },
    {
      name: 'Neha Kapoor',
      role: 'Head of Client Relations',
      bio: 'Neha brings 15 years of experience in wealth management and client advisory, specializing in family office services.',
      photo:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
      linkedin: '#',
      milestones: [
        'CFP certified',
        'Ex-senior manager at leading wealth firm',
        'Expert in family office structuring',
      ],
    },
    {
      name: 'Vikram Singh',
      role: 'Chief Investment Strategist',
      bio: 'A CFA charter holder with deep expertise in asset allocation and portfolio construction for high-net-worth clients.',
      photo:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      linkedin: '#',
      milestones: [
        'CFA Charter holder',
        '20+ years in investment research',
        'Published author on wealth management',
      ],
    },
  ];

  const milestones = [
    {
      year: '1998',
      event: 'NRP Capitals founded',
      description: 'Started with a mission to serve middle-class families',
    },
    {
      year: '2005',
      event: 'Crossed 500 clients',
      description: 'Expanded services to include retirement planning',
    },
    {
      year: '2012',
      event: 'Launched Family Office',
      description: 'Introduced comprehensive wealth management services',
    },
    {
      year: '2018',
      event: 'NRP 360° Dashboard',
      description: 'Pioneered digital portfolio tracking platform',
    },
    {
      year: '2024',
      event: '2000+ families served',
      description: 'Celebrating over two decades of trust and growth',
    },
  ];

  return (
    <div id="about">
      {/* Top Banner */}
      <section className="gradient-navy text-primary-foreground section-padding border-accent border-b-4">
        <div className="section-container max-w-4xl space-y-6">
          <h1 className="heading-lg text-center">
            Our purpose: Keep you secure through every life chapter.
          </h1>
          <p className="text-primary-foreground/90 mx-auto max-w-3xl text-center text-xl leading-relaxed">
            NRP Capitals is built on responsibility — to protect capital, to
            clarify choices, and to be there for decades.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-4xl">
          <h2 className="heading-md text-primary mb-12 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              Founded in 1998, NRP Capitals began with a simple yet powerful
              mission: to make quality financial planning accessible to every
              Indian family. Our founders — children of teachers, doctors and
              small business owners — witnessed firsthand how small financial
              shocks created outsized stress in middle-class households. They
              understood that most families needed more than market tips; they
              needed protection, clarity, and a trusted partner for life&apos;s
              financial journey.
            </p>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              What started as a one-person operation serving local families has
              grown into a trusted AMFI-registered Mutual Fund Distributor
              serving over 2,000 families across India and NRIs in 12+
              countries. But growth has never meant compromising our founding
              principle: protection first. Before discussing any investment, we
              ensure clients have adequate emergency funds, appropriate
              insurance coverage, and debt clarity. Only then do we help them
              build wealth systematically.
            </p>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              Over two decades, we&apos;ve evolved our practice to meet changing
              family needs. In the early years, we focused on disciplined mutual
              fund investing through SIPs. As our clients&apos; lives became
              more complex, we developed the BGR Framework (Base-Growth-Risk) to
              help balance stability with growth. For business families and
              high-net-worth clients, we introduced the CFO Model —
              comprehensive financial oversight that goes beyond investment
              distribution.
            </p>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              We don&apos;t just facilitate access to financial products — we
              facilitate life transitions. From helping young professionals
              start their first SIP, to guiding families through retirement
              planning, to assisting with intergenerational wealth transfer, we
              measure success by the peace of mind our clients experience, not
              by quarterly market performance.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Today, NRP Capitals stands as a beacon of stewardship in an
              industry often driven by short-term incentives. Our client-first
              philosophy, backed by rigorous compliance with SEBI and AMFI
              regulations, means we transparently disclose our role as
              distributors. We do not provide investment advice or portfolio
              management services. Instead, we listen, educate, and help you
              make informed decisions that align with your unique life context.
              Your financial future is in safe, capable, and caring hands.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">Core Values</h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
              These principles guide every decision we make and every
              relationship we build
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Shield,
                title: 'Stewardship',
                description:
                  'We treat client money as if it were our own. Every recommendation considers long-term sustainability over short-term gains.',
              },
              {
                icon: Globe,
                title: 'Transparency',
                description:
                  'Fees, process, and limitations — always clear. We disclose our role as distributors and explain what we can and cannot do.',
              },
              {
                icon: TrendingUp,
                title: 'Longevity',
                description:
                  'We design for decades, not quarters. Our client relationships span generations, not market cycles.',
              },
              {
                icon: Users,
                title: 'Empathy',
                description:
                  'Conversations that start with listening. We understand your life context before discussing any financial solution.',
              },
              {
                icon: Award,
                title: 'Compliance',
                description:
                  'Governance & compliance are at our core. We adhere strictly to SEBI and AMFI guidelines in every interaction.',
              },
              {
                icon: TrendingUp,
                title: 'Integrity',
                description:
                  'We never promise returns or make projections. Our commitment is to honest, realistic conversations about your financial journey.',
              },
            ].map((item, index) => (
              <div key={index} className="feature-card">
                <div className="bg-accent/10 mb-4 flex h-14 w-14 items-center justify-center rounded-xl">
                  <item.icon className="text-accent h-7 w-7" />
                </div>
                <h3 className="text-primary mb-3 font-serif text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">How We Work</h2>
            <p className="text-muted-foreground text-lg">
              Our proven 5-step process for building financial security
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                step: 1,
                title: 'Understand Life Goals',
                description:
                  'We start with deep conversations about your life, not just your finances.',
                questions: [
                  'What keeps you up at night?',
                  "What are your family's priorities?",
                  'When do you need liquidity?',
                  'What legacy do you want to leave?',
                ],
              },
              {
                step: 2,
                title: 'Protection & Debt Clarity',
                description:
                  'Before investing, we ensure you have adequate emergency funds and appropriate insurance coverage.',
                questions: [
                  'Emergency fund: 6-12 months expenses',
                  'Life and health insurance adequacy',
                  'Debt management strategy',
                  'Asset protection review',
                ],
              },
              {
                step: 3,
                title: 'Goal-Based Planning',
                description:
                  'Map each goal to specific investment vehicles with realistic timelines and risk profiles.',
                questions: [
                  'SIP planning for long-term goals',
                  'Cashflow mapping for near-term needs',
                  'Tax-efficient structuring',
                  'Risk-appropriate asset allocation',
                ],
              },
              {
                step: 4,
                title: 'Review Cadence',
                description:
                  'Quarterly health checks and annual comprehensive reviews to keep you on track.',
                questions: [
                  'Portfolio performance review',
                  'Life changes assessment',
                  'Goal progress tracking',
                  'Rebalancing recommendations',
                ],
              },
              {
                step: 5,
                title: 'Legacy Transfer & Family Handover',
                description:
                  'Help your family understand and continue your financial plan across generations.',
                questions: [
                  'Estate planning coordination',
                  'Family financial education',
                  'Nomination updates',
                  'Intergenerational transition support',
                ],
              },
            ].map((item, index) => (
              <div key={index} className="feature-card">
                <div className="flex items-start gap-6">
                  <div className="bg-accent text-primary flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full text-2xl font-bold">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-primary mb-2 font-serif text-2xl font-semibold">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {item.description}
                    </p>
                    <ul className="grid gap-2 md:grid-cols-2">
                      {item.questions.map((q, qi) => (
                        <li
                          key={qi}
                          className="text-muted-foreground flex items-start text-sm"
                        >
                          <span className="text-accent mr-2">•</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Compliance */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">
              Governance & Compliance
            </h2>
          </div>

          <div className="feature-card">
            <div className="border-border mb-8 flex flex-wrap justify-center gap-8 border-b pb-8">
              <div className="text-center">
                <div className="bg-accent/10 mx-auto mb-2 flex h-20 w-20 items-center justify-center rounded-full">
                  <Award className="text-accent h-10 w-10" />
                </div>
                <p className="text-primary text-sm font-semibold">
                  AMFI Registered
                </p>
                <p className="text-muted-foreground text-xs">
                  ARN {COMPANY_INFO.ARN_NUMBER}
                </p>
              </div>
              <div className="text-center">
                <div className="bg-accent/10 mx-auto mb-2 flex h-20 w-20 items-center justify-center rounded-full">
                  <Shield className="text-accent h-10 w-10" />
                </div>
                <p className="text-primary text-sm font-semibold">
                  SEBI Compliant
                </p>
                <p className="text-muted-foreground text-xs">Reg. XXXX</p>
              </div>
              <div className="text-center">
                <div className="bg-accent/10 mx-auto mb-2 flex h-20 w-20 items-center justify-center rounded-full">
                  <Award className="text-accent h-10 w-10" />
                </div>
                <p className="text-primary text-sm font-semibold">
                  GST Registered
                </p>
                <p className="text-muted-foreground text-xs">GSTIN XXXX</p>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-4 leading-relaxed">
                NRP Capitals operates under strict regulatory oversight to
                ensure client protection and transparency. As an AMFI-registered
                Mutual Fund Distributor, we adhere to all SEBI guidelines
                governing distribution practices, client communication, and
                disclosure requirements.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                <strong>Our Role:</strong> We are a distributor; we facilitate
                access to mutual fund schemes under AMFI guidelines. We do not
                provide investment advice or portfolio management services. We
                do not guarantee returns or make performance projections. All
                investment decisions rest with you, the client.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong>Your Protection:</strong> All transactions are conducted
                through SEBI-registered platforms. Your investments are held
                directly in your name with fund houses and depositories. We
                maintain comprehensive records and provide transparent reporting
                on all facilitated transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <h2 className="heading-md text-primary mb-12 text-center">
            Meet Our Leadership
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {leaders.map((leader, index) => (
              // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
              <div
                key={index}
                className="feature-card group cursor-pointer"
                onClick={() => setSelectedLeader(index)}
              >
                <div className="mb-6 aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={leader.photo}
                    alt={leader.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    width={100}
                    height={100}
                  />
                </div>
                <h3 className="text-primary mb-1 font-serif text-xl font-semibold">
                  {leader.name}
                </h3>
                <p className="text-accent mb-3 text-sm">{leader.role}</p>
                <p className="text-muted-foreground mb-4 text-sm">
                  {leader.bio}
                </p>
                <a
                  href={leader.linkedin}
                  className="text-accent inline-flex items-center text-sm hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Linkedin className="mr-1 h-4 w-4" /> Connect on LinkedIn
                </a>
              </div>
            ))}
          </div>

          {/* Leader Detail Modal */}
          <Dialog
            open={selectedLeader !== null}
            onOpenChange={() => setSelectedLeader(null)}
          >
            <DialogContent className="sm:max-w-[600px]">
              {selectedLeader !== null && (
                <>
                  <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">
                      {leaders[selectedLeader].name}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="flex gap-6">
                      <Image
                        src={leaders[selectedLeader].photo}
                        alt={leaders[selectedLeader].name}
                        className="h-32 w-32 rounded-xl object-cover"
                        width={100}
                        height={100}
                      />
                      <div>
                        <p className="text-accent mb-2 font-medium">
                          {leaders[selectedLeader].role}
                        </p>
                        <p className="text-muted-foreground">
                          {leaders[selectedLeader].bio}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-primary mb-3 font-semibold">
                        Key Milestones
                      </h4>
                      <ul className="space-y-2">
                        {leaders[selectedLeader].milestones.map(
                          (milestone, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-accent mr-2">•</span>
                              <span className="text-muted-foreground">
                                {milestone}
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl">
          <h2 className="heading-md text-primary mb-12 text-center">
            Our Journey
          </h2>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="group flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="bg-accent text-primary flex h-16 w-16 items-center justify-center rounded-full font-bold">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="bg-border mt-2 h-full w-0.5"></div>
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-primary mb-2 font-serif text-xl font-semibold">
                    {milestone.event}
                  </h3>
                  <p className="text-muted-foreground">
                    {milestone.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="section-padding bg-background" id="impact">
        <div className="section-container max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">Our Impact</h2>
            <p className="text-muted-foreground text-lg">
              Measured in peace of mind, not just numbers
            </p>
          </div>

          <div className="mb-12 grid gap-8 md:grid-cols-3">
            {[
              {
                metric: '2,000+',
                label: 'Families Served',
                description: 'Across India and 12+ countries',
              },
              {
                metric: '20+',
                label: 'Years of Trust',
                description: 'Serving families since 1998',
              },
              {
                metric: '₹500+ Cr',
                label: 'Assets Serviced',
                description: 'Client portfolio value facilitated',
              },
            ].map((item, index) => (
              <div key={index} className="feature-card text-center">
                <div className="text-accent mb-2 text-4xl font-bold md:text-5xl">
                  {item.metric}
                </div>
                <div className="text-primary mb-2 font-semibold">
                  {item.label}
                </div>
                <div className="text-muted-foreground text-sm">
                  {item.description}
                </div>
              </div>
            ))}
          </div>

          <div className="disclaimer mb-8 text-center">
            All figures are illustrative and represent cumulative client assets
            serviced through our distribution platform. Past performance may or
            may not be sustained in future.
          </div>

          <div className="space-y-8">
            <div className="feature-card">
              <h3 className="text-primary mb-3 font-serif text-xl font-semibold">
                Client Story: The Kumar Family
              </h3>
              <p className="text-muted-foreground mb-2">
                <em>
                  &quot;When we first met NRP in 2008, we were young
                  professionals with big dreams but no roadmap. They helped us
                  build an emergency fund first, then guided us through
                  systematic investing. Fifteen years later, we&apos;ve sent our
                  daughter abroad for education and are planning early
                  retirement — all because someone took the time to understand
                  our life, not just our portfolio.&quot;
                </em>
              </p>
              <p className="text-muted-foreground text-sm">
                — Dr. Kumar family, Bangalore
              </p>
              <p className="text-muted-foreground mt-2 text-xs italic">
                Client testimonials are individual experiences. Results vary
                based on personal circumstances, market conditions, and
                investment discipline.
              </p>
            </div>

            <div className="feature-card">
              <h3 className="text-primary mb-3 font-serif text-xl font-semibold">
                Client Story: Priya&apos;s Business
              </h3>
              <p className="text-muted-foreground mb-2">
                <em>
                  &quot;As a business owner, I struggled to separate personal
                  and business finances. NRP&apos;s CFO Model helped me
                  structure cash reserves, plan for taxes, and create a
                  succession roadmap. Now I sleep better knowing my family is
                  protected even if business cycles fluctuate.&quot;
                </em>
              </p>
              <p className="text-muted-foreground text-sm">
                — Priya S., Manufacturing Business Owner, Mumbai
              </p>
              <p className="text-muted-foreground mt-2 text-xs italic">
                Client testimonials are individual experiences. Results vary
                based on personal circumstances, market conditions, and
                investment discipline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Media & Recognition */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">
              Media & Recognition
            </h2>
            <p className="text-muted-foreground text-lg">
              Featured insights and industry recognition
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                outlet: 'Economic Times',
                title: 'Family Office Services for the Middle Class',
                date: '2023',
                link: '#',
              },
              {
                outlet: 'Mint',
                title: 'Protection-First Approach to Wealth Building',
                date: '2022',
                link: '#',
              },
              {
                outlet: 'Business Standard',
                title: 'NRI Investment Planning: Key Considerations',
                date: '2023',
                link: '#',
              },
              {
                outlet: 'Financial Express',
                title: 'BGR Framework for Balanced Portfolios',
                date: '2021',
                link: '#',
              },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="feature-card group hover:border-accent transition-colors"
              >
                <div className="mb-2 flex items-start justify-between">
                  <p className="text-accent text-sm font-semibold">
                    {item.outlet}
                  </p>
                  <p className="text-muted-foreground text-xs">{item.date}</p>
                </div>
                <h3 className="text-primary group-hover:text-accent mb-2 font-serif text-lg font-semibold transition-colors">
                  {item.title}
                </h3>
                <span className="text-muted-foreground group-hover:text-accent text-sm transition-colors">
                  Read article →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Careers & Culture */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">Careers & Culture</h2>
            <p className="text-muted-foreground text-lg">
              Join a team that chooses people over products
            </p>
          </div>

          <div className="feature-card">
            <div className="prose prose-lg mb-6 max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                At NRP Capitals, we believe that serving clients well starts
                with building a team that shares our values. We hire for
                empathy, curiosity, and integrity — not just financial
                credentials. Whether you&apos;re an experienced advisor or
                someone passionate about helping families achieve financial
                security, we&apos;d love to hear from you.
              </p>
            </div>

            <div className="mb-8 grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-primary mb-2 font-semibold">
                  What We Offer
                </h4>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>
                      Continuous learning & AMFI certification support
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Client-first culture with long-term thinking</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Flexible work arrangements</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Transparent compensation & growth paths</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-primary mb-2 font-semibold">Open Roles</h4>
                <ul className="text-muted-foreground space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Client Relationship Manager</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Financial Planning Associate</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Operations Coordinator</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">Meet NRP Capitals</h2>
            <p className="text-muted-foreground text-lg">
              Hear from our team about our mission and values
            </p>
          </div>

          <div className="border-border bg-muted aspect-video overflow-hidden rounded-2xl border shadow-lg">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Meet NRP Capitals"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact CTA Bar */}
      <section className="bg-background border-border border-t py-12">
        <div className="section-container text-center">
          <p className="text-muted-foreground mb-4 text-lg">
            Have questions about our approach or services?
          </p>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">
              Talk to a human <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-navy text-primary-foreground">
        <div className="section-container space-y-6 text-center">
          <h2 className="heading-lg">Download Our Company Profile</h2>
          <p className="text-primary-foreground/90 mx-auto max-w-2xl text-xl">
            Learn more about our services, team, and approach to wealth
            distribution
          </p>
          <Button
            onClick={() => {
              // Simulate download
              window.open(
                'https://api.nrp.example/assets/nrp-profile.pdf',
                '_blank',
              );
            }}
            size="lg"
            className="btn-hero"
            aria-label="Download NRP Capitals company profile PDF"
          >
            <Download className="mr-2 h-5 w-5" /> Download Company Profile (PDF)
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
