import { ArrowRight, TrendingUp, BarChart3, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import LeadForm from '@/components/LeadForm';
import Link from 'next/link';
import Image from 'next/image';
import { TypewriterEffectSmooth } from '@/components/ui/typewriter-effect';
import { Spotlight } from '@/components/ui/spotlight-new';

const Home = () => {
  return (
    <div id="home">
      {/* Hero Section */}
      <section className="gradient-navy text-primary-foreground relative flex min-h-[85vh] items-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        {/* Hero Image Background - Right Side */}
        <div className="absolute inset-0 right-0 lg:left-1/2">
          <div className="from-accent/20 via-primary-foreground/5 to-accent/10 absolute inset-0 bg-gradient-to-br opacity-40"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="space-y-6 text-center opacity-20">
              <div className="animate-pulse text-[20rem]">💰</div>
            </div>
          </div>
          {/* Uncomment and replace with actual image */}
          {/* <Image 
            src="/hero-image.png" 
            alt="NRP Capitals - Financial Planning" 
            fill 
            className="object-cover opacity-30"
            priority
          /> */}
        </div>

        <div className="section-container section-padding relative z-10 w-full">
          <div className="max-w-4xl">
            {/* Content */}
            <div className="fade-in space-y-8">
              <h1 className="text-primary-foreground">
                <TypewriterEffectSmooth
                  words={[
                    { text: 'Give' },
                    { text: 'Every' },
                    { text: 'Rupee' },
                    { text: 'a' },
                    { text: 'Purpose.', className: 'text-accent' },
                  ]}
                  cursorClassName="bg-accent"
                />
              </h1>
              <p className="text-primary-foreground/90 max-w-2xl text-xl leading-relaxed md:text-2xl">
                Because money works best when it knows where it&apos;s going: we
                help you{' '}
                <span className="text-accent font-semibold">Protect</span> what
                you <span className="text-accent font-semibold">Save</span>,{' '}
                <span className="text-accent font-semibold">Grow</span> what you{' '}
                <span className="text-accent font-semibold">invest</span>, and{' '}
                <span className="text-accent font-semibold">Provide</span> for
                your <span className="text-accent font-semibold">Goals</span>.
              </p>
              <p className="text-primary-foreground/80 max-w-2xl text-base leading-relaxed">
                Ready to begin your wealth journey? Connect with our team to see
                how disciplined execution can bring clarity to your goals.
              </p>
              <div className="flex flex-col gap-4 pt-4 sm:flex-row">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      id="cta-schedule"
                      size="lg"
                      className="btn-hero px-10 py-6 text-lg"
                      aria-label="Book an appointment with NRP Capitals"
                    >
                      📊 Book an Appointment{' '}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent
                    className="sm:max-w-[600px]"
                    id="modal-schedule"
                  >
                    <DialogHeader>
                      <DialogTitle className="font-serif text-2xl">
                        Let&apos;s Connect Over What Truly Matters: Your Goals
                      </DialogTitle>
                    </DialogHeader>
                    <LeadForm source="Home Hero" />
                  </DialogContent>
                </Dialog>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary hover:bg-primary-foreground hover:text-primary border-2 px-10 py-6 text-lg"
                  aria-label="Calculate your goal path"
                >
                  <Link href="#framework">🗂️ Calculate Your Goal Path</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars - Monk Cards - Overlapping Hero and Next Section */}
      <div className="relative z-20 -mt-10 mb-20 md:-mt-16 md:mb-24">
        <div className="section-container">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {/* Prosper */}
            <div className="feature-card group text-center transition-all hover:scale-105">
              <div className="relative mx-auto mb-6 h-32 w-32">
                <Image
                  src="/prosper-monk.png"
                  alt="Prosper - Effective planning leads to a better future"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
                Prosper
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Effective planning leads to a better future.{' '}
                <span className="text-accent font-semibold">PLAN</span> well.
              </p>
            </div>

            {/* Protect */}
            <div className="feature-card group text-center transition-all hover:scale-105">
              <div className="relative mx-auto mb-6 h-32 w-32">
                <Image
                  src="/protect-monk.png"
                  alt="Protect - Your goals need protection"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
                Protect
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Your goals need{' '}
                <span className="text-accent font-semibold">PROTECTION</span> in
                your absence.
              </p>
            </div>

            {/* Play */}
            <div className="feature-card group text-center transition-all hover:scale-105">
              <div className="relative mx-auto mb-6 h-32 w-32">
                <Image
                  src="/play-monk.png"
                  alt="Play - Plan and Protect so you can Play"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
                Play
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                <span className="text-accent font-semibold">PLAN</span> and{' '}
                <span className="text-accent font-semibold">PROTECT</span> so
                that you can{' '}
                <span className="text-accent font-semibold">PLAY</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* The Challenge & The Solution */}
      <section className="section-padding bg-background relative overflow-hidden">
        <Spotlight
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(43, 63%, 52%, 0.15) 0, hsla(213, 72%, 15%, 0.08) 50%, hsla(43, 63%, 52%, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(43, 63%, 52%, 0.1) 0, hsla(213, 72%, 15%, 0.05) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(213, 72%, 15%, 0.08) 0, hsla(43, 63%, 52%, 0.04) 80%, transparent 100%)"
          translateY={-250}
          width={600}
          height={1400}
          duration={8}
          xOffset={150}
        />
        <div className="section-container">
          <div className="slide-up mb-16 text-center">
            <h2 className="heading-lg text-primary mb-4">
              Bringing Order to Your Financial Life
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              As your wealth grows, so does the complexity of managing it.
              Multiple accounts, conflicting advice, and endless paperwork can
              obscure your long-term vision.
            </p>
            <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-lg font-semibold">
              Managing money shouldn&apos;t be this complicated.
            </p>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            <div className="prose prose-lg max-w-none text-center">
              <h3 className="text-primary mb-6 font-serif text-2xl font-semibold">
                About NRP Capitals
              </h3>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                At NRP Capitals, we don&apos;t just distribute investments:{' '}
                <span className="text-primary font-semibold">
                  We organize your money.
                </span>
              </p>
              <p className="text-muted-foreground mb-4 text-lg leading-relaxed">
                We believe every rupee has a job: to protect your foundation,
                grow with discipline, and provide when life&apos;s goals arrive.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We&apos;re a SEBI‑ and AMFI‑registered Mutual Fund Distributor,
                facilitating transactions across major AMCs through NSE NMF II &
                BSE Star MF platforms. Our focus is transparency, compliance,
                and long‑term partnership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The NRP Framework */}
      <section className="section-padding bg-background" id="framework">
        <div className="section-container">
          <div className="slide-up mb-16 text-center">
            <h2 className="heading-lg text-primary mb-4">
              A Disciplined Approach to Wealth
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              The NRP Framework
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BarChart3,
                title: 'B | G | R Framework',
                subtitle: 'Base - Growth - Risk Capital',
                description:
                  'A simple, visual way to understand where your rupees belong — safety, growth, or opportunity.',
              },
              {
                icon: TrendingUp,
                title: 'B2A Framework',
                subtitle: 'Balance to Action',
                description:
                  'Turn your balance sheet into a living plan. Move from "what you have" to "what\'s next."',
              },
              {
                icon: Globe,
                title: 'PLAY Tool',
                subtitle: 'Plan, Liquidity & Returns',
                description:
                  'Your personal view of returns, liquidity, and progress. Helps you see where your rupees are working.',
              },
            ].map((framework, index) => (
              <div
                key={index}
                className="feature-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-accent/10 mb-6 flex h-14 w-14 items-center justify-center rounded-xl">
                  <framework.icon className="text-accent h-7 w-7" />
                </div>
                <h3 className="text-primary mb-2 font-serif text-2xl font-semibold">
                  {framework.title}
                </h3>
                <p className="text-accent mb-3 text-sm font-medium">
                  {framework.subtitle}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {framework.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="feature-card mx-auto max-w-3xl text-center">
              <div className="bg-accent/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl">
                <BarChart3 className="text-accent h-8 w-8" />
              </div>
              <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
                NRP 360° Dashboard
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Bridge the gap between your goals and your current portfolio:
                Our 360° Execution Framework covers your entire financial life:
                not just investments. As your execution partner, we work with
                your family to bring total clarity, discipline, and readiness at
                every step.
              </p>
              <p className="text-muted-foreground text-sm italic">
                (All frameworks are educational enablers, not tailored advice.)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Offerings */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <div className="slide-up mb-16 text-center">
            <h2 className="heading-lg text-primary mb-4">Our Offerings</h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              Financial Product Distribution Services
            </p>
          </div>

          <div className="mx-auto max-w-6xl space-y-12">
            {/* Mutual Fund Distribution */}
            <div className="feature-card">
              <div className="mb-6 flex items-start gap-4">
                <span className="text-accent text-4xl">🏦</span>
                <div>
                  <h3 className="text-primary mb-4 font-serif text-2xl font-semibold">
                    Mutual Fund Distribution Services
                  </h3>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    A full spectrum of investment options through top AMCs,
                    designed to balance safety, growth, and liquidity — all
                    executed with transparency and discipline.
                  </p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    title: 'Equity Funds',
                    subtitle: 'Large, Mid, Small Cap',
                    description: 'For long-term wealth creation.',
                  },
                  {
                    title: 'Hybrid & Asset Allocation Funds',
                    description: 'For diversification and balanced growth.',
                  },
                  {
                    title: 'Debt & Fixed Income Funds',
                    description: 'For predictable income and stability.',
                  },
                  {
                    title: 'ELSS & Tax-Saving Funds',
                    description: 'For efficient tax management.',
                  },
                  {
                    title: 'International & Global Funds',
                    description: 'Access to global opportunities.',
                  },
                  {
                    title: 'Gold & Silver FoFs / ETFs',
                    description:
                      'For protection against inflation and currency risk.',
                  },
                ].map((fund, index) => (
                  <div key={index} className="bg-background/50 rounded-lg p-4">
                    <h4 className="text-primary mb-2 font-semibold">
                      {fund.title}
                    </h4>
                    {fund.subtitle && (
                      <p className="text-accent mb-1 text-sm">
                        {fund.subtitle}
                      </p>
                    )}
                    <p className="text-muted-foreground text-sm">
                      {fund.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* SIF */}
              <div className="bg-accent/5 border-accent/20 mt-6 rounded-lg border p-6">
                <h4 className="text-primary mb-2 text-lg font-semibold">
                  Specialised Investment Fund (SIF)
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Unlock sophisticated investment strategies with SIFs, the new
                  SEBI-approved bridge between mutual funds and PMS.
                </p>
              </div>
            </div>

            {/* Alternative & Portfolio Management */}
            <div className="feature-card">
              <div className="mb-6 flex items-start gap-4">
                <span className="text-accent text-4xl">💼</span>
                <div>
                  <h3 className="text-primary mb-2 font-serif text-2xl font-semibold">
                    Alternative & Portfolio Management Solutions
                  </h3>
                  <p className="text-muted-foreground text-sm italic">
                    (Available for eligible investors as per SEBI regulations)
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: 'AIF (Alternative Investment Funds)',
                    description:
                      'Curated fund opportunities across private equity, real estate, and structured credit.',
                  },
                  {
                    title: 'PMS (Portfolio Management Services)',
                    description:
                      'Professionally managed portfolios tailored for wealth creation beyond traditional funds.',
                  },
                  {
                    title: 'Unlisted & Private Market Opportunities',
                    subtitle: 'for eligible investors',
                    description:
                      'Early access to high-growth themes and businesses.',
                  },
                ].map((solution, index) => (
                  <div key={index} className="bg-background/50 rounded-lg p-5">
                    <h4 className="text-primary mb-2 font-semibold">
                      {solution.title}
                    </h4>
                    {solution.subtitle && (
                      <p className="text-accent mb-1 text-sm italic">
                        ({solution.subtitle})
                      </p>
                    )}
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                ))}
              </div>
              <div className="bg-background/70 border-muted mt-6 rounded-lg border p-4">
                <p className="text-muted-foreground text-xs leading-relaxed">
                  All investments facilitated through empanelled and
                  SEBI-registered product providers; NRP Capitals acts purely as
                  a distributor/execution partner.
                </p>
              </div>
            </div>

            {/* Insurance & Protection */}
            <div className="feature-card">
              <div className="mb-6 flex items-start gap-4">
                <span className="text-accent text-4xl">💰</span>
                <div>
                  <h3 className="text-primary mb-4 font-serif text-2xl font-semibold">
                    Insurance & Protection
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    True financial planning starts with protection. We
                    facilitate policies that ensure your family&apos;s financial
                    security before investing for growth.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                {/* Life Insurance */}
                <div className="bg-background/50 rounded-lg p-5">
                  <h4 className="text-primary mb-3 text-lg font-semibold">
                    Life Insurance
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <span className="font-medium">
                      Term Life & Long-term Protection Plans
                    </span>{' '}
                    – to secure your family&apos;s income and goals.
                  </p>
                </div>

                {/* Health Insurance */}
                <div className="bg-background/50 rounded-lg p-5">
                  <h4 className="text-primary mb-3 text-lg font-semibold">
                    Health & Critical Illness Insurance
                  </h4>
                  <div className="space-y-2">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      <span className="font-medium">
                        Comprehensive Health, Top-up & Global Cover Plans
                      </span>{' '}
                      – to safeguard against medical inflation and unexpected
                      costs.
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      <span className="font-medium">
                        Critical Illness / Accident Riders
                      </span>{' '}
                      – for additional financial protection.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-background/70 border-muted mt-6 rounded-lg border p-4">
                <p className="text-muted-foreground text-xs leading-relaxed">
                  All policies executed through IRDAI-licensed insurers and
                  partners; NRP Capitals acts as a registered distributor and
                  not an advisor.
                </p>
              </div>
            </div>

            {/* Complementary Support Services */}
            <div className="feature-card">
              <div className="mb-6 flex items-start gap-4">
                <span className="text-accent text-4xl">🌐</span>
                <div>
                  <h3 className="text-primary mb-2 font-serif text-2xl font-semibold">
                    Complementary Support Services
                  </h3>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: 'Portfolio Consolidation Dashboard',
                    description:
                      'Track all your investments, across AMCs and categories, in one place.',
                  },
                  {
                    title: 'Nominee Review & Family Documentation Audit',
                    description:
                      'Ensure every account is updated and every asset has a rightful nominee.',
                  },
                  {
                    title: 'Family Office Lite',
                    description:
                      'Structured wealth tracking, philanthropy planning, and transition support for families moving toward HNI-level portfolios.',
                  },
                  {
                    title: 'NRP 360° Execution',
                    description:
                      'Comprehensive readiness framework covering Wills, nominations, documentation, and legacy transfer.',
                  },
                ].map((service, index) => (
                  <div key={index} className="bg-background/50 rounded-lg p-5">
                    <h4 className="text-primary mb-2 font-semibold">
                      {service.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The NRP Advantage */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="slide-up mb-16 text-center">
            <h2 className="heading-lg text-primary mb-4">The NRP Advantage</h2>
            <p className="text-accent mx-auto max-w-2xl text-xl font-semibold">
              Why Discerning Families Choose NRP
            </p>
          </div>

          <div className="mx-auto max-w-5xl">
            <div className="grid gap-8 md:grid-cols-2">
              {[
                {
                  commitment: 'Compliance-First Execution',
                  outcome: 'Confidence and peace of mind.',
                  description:
                    'Every action is transparent, regulated, and executed on trusted platforms like NSE NMF II & BSE Star MF.',
                },
                {
                  commitment: 'A Framework-Driven Approach',
                  outcome: 'Clarity and purpose.',
                  description:
                    'Every rupee is tagged to a specific purpose, eliminating guesswork and emotional decision-making.',
                },
                {
                  commitment: 'The Personal CFO Mindset',
                  outcome: 'A holistic, organized financial life.',
                  description:
                    'We act as your dedicated execution partner, helping you organize your finances, not just invest them.',
                },
                {
                  commitment: 'Unbiased Execution',
                  outcome: 'Empowerment and control.',
                  description:
                    'As distributors, not advisors, our focus is on facilitating your strategy with precision and integrity.',
                },
              ].map((advantage, index) => (
                <div
                  key={index}
                  className="feature-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-4">
                    <h3 className="text-primary mb-2 font-serif text-xl font-semibold">
                      {advantage.commitment}
                    </h3>
                    <p className="text-accent text-sm font-semibold">
                      {advantage.outcome}
                    </p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Your Next Step - CTA Section */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <div className="slide-up mx-auto max-w-4xl text-center">
            <div className="mb-8">
              <h2 className="heading-lg text-primary mb-6">
                Ready to see what your money could be doing?
              </h2>
              <p className="text-muted-foreground mx-auto max-w-2xl text-xl leading-relaxed">
                Let&apos;s align your rupees to the goals that matter most.
              </p>
            </div>

            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="group text-lg">
                    <span className="mr-2">📈</span>
                    Start Your Framework Journey
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Start Your Framework Journey</DialogTitle>
                  </DialogHeader>
                  <LeadForm source="framework_journey_cta" />
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline" className="group text-lg">
                    <span className="mr-2">📩</span>
                    Request the &quot;Every Rupee Has a Job&quot; Kit
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Request Your Kit</DialogTitle>
                  </DialogHeader>
                  <LeadForm source="every_rupee_kit_cta" />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Remaining sections continue... */}
    </div>
  );
};

export default Home;
