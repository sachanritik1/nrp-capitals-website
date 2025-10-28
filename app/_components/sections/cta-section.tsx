import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LeadFormDialog } from '@/components/lead-form-dialog';

const CTASection = () => {
  return (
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
            <LeadFormDialog
              source="framework_journey_cta"
              title="Start Your Framework Journey"
            >
              <Button size="lg" className="group text-lg">
                <span className="mr-2">📈</span>
                Start Your Framework Journey
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </LeadFormDialog>

            <LeadFormDialog
              source="every_rupee_kit_cta"
              title='Request the "Every Rupee Has a Job" Kit'
            >
              <Button size="lg" variant="outline" className="group text-lg">
                <span className="mr-2">📩</span>
                Request the &quot;Every Rupee Has a Job&quot; Kit
              </Button>
            </LeadFormDialog>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
