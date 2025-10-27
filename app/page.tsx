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
import { TypewriterEffectSmooth } from '@/components/ui/typewriter-effect';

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

      {/* The Challenge & The Solution */}
      <section className="section-padding bg-background">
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

      {/* Social Proof */}
      <section
        className="py-12"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container text-center">
          <p className="text-muted-foreground mx-auto max-w-3xl text-lg">
            <span className="text-primary font-semibold">
              Serving families, professionals, and entrepreneurs across India
              and NRIs in 12+ countries.
            </span>{' '}
            <Link href="/about#impact" className="text-accent hover:underline">
              See our story
            </Link>
          </p>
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

      {/* Remaining sections continue... */}
    </div>
  );
};

export default Home;
