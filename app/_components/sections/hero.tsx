import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import LeadForm from '@/components/lead-form';
import Link from 'next/link';
import { TypewriterEffectSmooth } from '@/components/ui/typewriter-effect';

const Hero = () => {
  return (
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
                <DialogContent className="sm:max-w-[600px]" id="modal-schedule">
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
  );
};

export default Hero;
