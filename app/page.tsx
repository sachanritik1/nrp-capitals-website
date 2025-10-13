import {
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  BarChart3,
  Globe,
  Calculator,
} from 'lucide-react';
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
import { UrlObject } from 'url';

const Home = () => {
  return (
    <div id="home">
      {/* Hero Section */}
      <section className="gradient-navy text-primary-foreground relative flex min-h-[85vh] items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        <div className="section-container section-padding relative z-10 w-full">
          <div className="fade-in mx-auto max-w-4xl space-y-8 text-center">
            <h1 className="heading-xl text-primary-foreground">
              Protect First. Plan Smart.{' '}
              <span className="text-accent">Prosper Long.</span>
            </h1>
            <p className="text-primary-foreground/90 mx-auto max-w-3xl text-xl leading-relaxed md:text-2xl">
              NRP Capitals helps families, professionals and business owners
              convert life goals into financial clarity — not by promising
              returns, but by protecting what matters.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    id="cta-schedule"
                    size="lg"
                    className="btn-hero px-10 py-6 text-lg"
                    aria-label="Schedule a consultation with NRP Capitals"
                  >
                    Schedule Consultation{' '}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]" id="modal-schedule">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">
                      Schedule a Consultation
                    </DialogTitle>
                  </DialogHeader>
                  <LeadForm source="Home Hero" />
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    id="cta-goal"
                    size="lg"
                    variant="outline"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary border-2 px-10 py-6 text-lg"
                    aria-label="Tell us your financial goal"
                  >
                    Tell Us Your Goal
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle className="font-serif text-2xl">
                      What&apos;s Your Primary Goal?
                    </DialogTitle>
                  </DialogHeader>
                  <LeadForm source="Home Goal Quiz" />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute right-0 bottom-0 left-0">
          <svg
            viewBox="0 0 1440 120"
            className="fill-background h-16 w-full md:h-24"
          >
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Why People Choose NRP */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="slide-up mb-16 text-center">
            <h2 className="heading-lg text-primary mb-4">
              Why People Choose NRP
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              Built on trust, clarity, and long-term partnerships
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {[
              {
                icon: Shield,
                title: 'Protection-first',
                description:
                  'First we secure what matters. Every plan starts with safeguarding your family and financial foundation.',
              },
              {
                icon: TrendingUp,
                title: 'Practical Clarity',
                description:
                  "Plans that are simple, measurable and revisitable. No jargon, no complexity you don't need.",
              },
              {
                icon: Users,
                title: 'Long-term Partnership',
                description:
                  "We're built for relationships — not transactions. Your journey is decades, not quarters.",
              },
            ].map((pillar, index) => (
              <div
                key={index}
                className="feature-card text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-accent/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl">
                  <pillar.icon className="text-accent h-8 w-8" />
                </div>
                <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section
        className="py-12"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container text-center">
          <p className="text-muted-foreground mx-auto max-w-3xl text-lg">
            <span className="text-primary font-semibold">
              Trusted by families, doctors, entrepreneurs across India and NRIs
              in 12+ countries.
            </span>{' '}
            <Link href="/about#impact" className="text-accent hover:underline">
              See client stories
            </Link>
          </p>
        </div>
      </section>

      {/* Feature Tiles */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="slide-up mb-16 text-center">
            <h2 className="heading-lg text-primary mb-4">
              Explore Our Solutions
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              Proven frameworks and tools designed for Indian families
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: BarChart3,
                title: 'NRP 360° Dashboard',
                description:
                  'Comprehensive view of your financial portfolio with real-time insights and tracking',
                link: '/offerings#dashboard',
                cta: 'View Demo',
              },
              {
                icon: TrendingUp,
                title: 'BGR Framework',
                description:
                  'Balance your Base, Growth, and Risk for sustainable long-term wealth creation',
                link: '/offerings#bgr-framework',
                cta: 'How It Works',
              },
              {
                icon: Globe,
                title: 'CFO Model',
                description:
                  'Strategic financial oversight for business owners and high-net-worth families',
                link: '/offerings#cfo-model',
                cta: 'Request Assessment',
              },
            ].map((feature, index) => (
              <Link
                key={index}
                href={feature.link as unknown as UrlObject}
                className="feature-card group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-accent/10 group-hover:bg-accent/20 mb-6 flex h-14 w-14 items-center justify-center rounded-xl transition-colors">
                  <feature.icon className="text-accent h-7 w-7" />
                </div>
                <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {feature.description}
                </p>
                <span className="text-accent inline-flex items-center font-medium transition-all group-hover:gap-2">
                  {feature.cta} <ArrowRight className="ml-1 h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Started - Emotional Story */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="heading-md text-primary mb-4">Why We Started</h2>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              NRP began as a simple promise: to keep families secure when
              markets turned uncertain. Our founders — children of teachers,
              doctors and small business owners — watched how small financial
              shocks created outsized stress. Instead of chasing market highs,
              we wanted to build a practice that starts with protection: your
              emergency cover, debt clarity, and a roadmap that adapts as life
              changes.
            </p>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              We measure success by mornings our clients sleep easier, not by
              quarterly headlines. Every conversation begins with understanding
              your life context — your responsibilities, your dreams, your
              concerns. We don&apos;t push products or promise returns. We help
              you see the path from where you are to where you want to be, step
              by practical step.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Today, NRP serves families across India and abroad. But our
              mission remains unchanged: protect first, plan smart, and build
              partnerships that last decades.
            </p>
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/about">
                Meet the team <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container">
          <h2 className="heading-lg text-primary mb-16 text-center">
            What Our Clients Say
          </h2>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            {[
              {
                quote:
                  "NRP Capitals transformed how we approach our family's financial future. Their holistic planning gave us clarity and confidence.",
                author: 'Dr. Rajesh Kumar',
                role: 'Medical Professional',
                location: 'Mumbai',
              },
              {
                quote:
                  "The CFO Model has been invaluable for our business. It's like having a dedicated financial strategist on our team.",
                author: 'Priya Sharma',
                role: 'Business Owner',
                location: 'Bangalore',
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-card border-border rounded-2xl border p-8 shadow-sm"
              >
                <p className="text-foreground mb-6 text-lg italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div className="border-border border-t pt-4">
                  <p className="text-primary font-semibold">
                    {testimonial.author}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.role}, {testimonial.location}
                  </p>
                </div>
                <div className="disclaimer mt-4">
                  Past performance may or may not be sustained in future.
                  Individual results may vary.
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Tools Snapshot */}
      <section className="section-padding bg-background">
        <div className="section-container max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="heading-lg text-primary mb-4">Plan Your Goals</h2>
            <p className="text-muted-foreground text-xl">
              Use our calculators to understand your financial journey
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="feature-card">
              <div className="mb-4 flex items-center gap-3">
                <Calculator className="text-accent h-8 w-8" />
                <h3 className="text-primary font-serif text-2xl font-semibold">
                  SIP Calculator
                </h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Calculate potential outcomes of systematic investment plans over
                time.
              </p>
              <p className="text-muted-foreground disclaimer mb-4 text-sm italic">
                Illustrative only — not indicative of actual returns. Read
                scheme-related documents carefully.
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link href="/tools#sip">Try SIP Calculator</Link>
              </Button>
            </div>

            <div className="feature-card">
              <div className="mb-4 flex items-center gap-3">
                <Calculator className="text-accent h-8 w-8" />
                <h3 className="text-primary font-serif text-2xl font-semibold">
                  Goal Calculator
                </h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Map your financial goals and understand the investment required
                to achieve them.
              </p>
              <p className="text-muted-foreground disclaimer mb-4 text-sm italic">
                Illustrative only — not indicative of actual returns. Read
                scheme-related documents carefully.
              </p>
              <Button asChild variant="outline" className="w-full">
                <Link href="/tools#goal">Try Goal Calculator</Link>
              </Button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Button asChild size="lg">
              <Link href="/tools">
                View All Tools <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-navy text-primary-foreground">
        <div className="section-container space-y-8 text-center">
          <h2 className="heading-lg">Ready to Start?</h2>
          <p className="text-primary-foreground/90 mx-auto max-w-2xl text-xl">
            Schedule a complimentary consultation with our team today
          </p>

          <LeadForm source="Home CTA" variant="inline" />
        </div>
      </section>
    </div>
  );
};

export default Home;
