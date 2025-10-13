import { Stethoscope, Briefcase, Users, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

const WhoWeServe = () => {
  const personas = [
    {
      icon: Stethoscope,
      title: 'Doctors & Medical Professionals',
      description:
        'Navigate irregular income, manage practice finances, and plan for a secure retirement while focusing on patient care.',
      challenges: [
        'Balancing practice investments and personal wealth',
        'Managing irregular cash flows',
        'Planning for expensive education and retirement',
      ],
      approach:
        'Tailored solutions for medical professionals including tax-efficient structures and professional risk coverage.',
    },
    {
      icon: Briefcase,
      title: 'Business Families',
      description:
        'Separate business and personal finances, plan succession, and create lasting legacies for future generations.',
      challenges: [
        'Separating business and personal wealth',
        'Multi-generational wealth transfer',
        'Business succession planning',
      ],
      approach:
        'Comprehensive family office services with focus on wealth preservation and seamless generational transitions.',
    },
    {
      icon: Users,
      title: 'Salaried Professionals',
      description:
        'Build wealth systematically, achieve life goals, and create financial independence through disciplined planning.',
      challenges: [
        'Balancing current lifestyle with future goals',
        'Managing EPF, gratuity, and other benefits',
        'Building adequate retirement corpus',
      ],
      approach:
        'Systematic wealth creation through SIPs, goal-based planning, and comprehensive insurance coverage.',
    },
    {
      icon: Globe,
      title: 'Non-Resident Indians (NRIs)',
      description:
        'Manage cross-border finances, invest in India effectively, and maintain financial ties while living abroad.',
      challenges: [
        'Managing investments across geographies',
        'Currency and regulatory complexities',
        'Repatriation and tax planning',
      ],
      approach:
        'Specialized NRI services including NRE/NRO account guidance, compliant investment solutions, and repatriation support.',
    },
  ];

  return (
    <div id="who-we-serve">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6 text-center">
          <h1 className="heading-xl">Who We Serve</h1>
          <p className="text-primary-foreground/90 mx-auto max-w-3xl text-xl">
            Specialized financial distribution services tailored to your unique
            professional and personal circumstances
          </p>
        </div>
      </section>

      {/* Personas */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="space-y-16">
            {personas.map((persona, index) => (
              <div
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                <div className="flex-1">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="bg-accent/10 flex h-16 w-16 items-center justify-center rounded-2xl">
                      <persona.icon className="text-accent h-8 w-8" />
                    </div>
                    <h2 className="heading-sm text-primary">{persona.title}</h2>
                  </div>

                  <p className="text-muted-foreground mb-6 text-lg">
                    {persona.description}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-primary mb-3 font-semibold">
                      Common Challenges:
                    </h3>
                    <ul className="space-y-2">
                      {persona.challenges.map((challenge, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-accent mt-1">•</span>
                          <span className="text-muted-foreground">
                            {challenge}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-accent/10 border-accent mb-6 rounded-r-lg border-l-4 p-4">
                    <p className="text-primary text-sm font-medium">
                      Our Approach:
                    </p>
                    <p className="text-muted-foreground mt-1 text-sm">
                      {persona.approach}
                    </p>
                  </div>

                  <Button
                    asChild
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Link href="/contact">Schedule a Consultation</Link>
                  </Button>
                </div>

                <div className="flex-1">
                  <div className="aspect-square overflow-hidden rounded-2xl shadow-lg">
                    <Image
                      src={`https://images.unsplash.com/photo-${
                        index === 0
                          ? '1584820927498-cfe5bde351f8'
                          : index === 1
                            ? '1552664730-d307ca884978'
                            : index === 2
                              ? '1522071820081-009f0129c71c'
                              : '1488646953014-85cb44e71e5e'
                      }?w=800&h=800&fit=crop`}
                      alt={persona.title}
                      className="h-full w-full object-cover"
                      width={800}
                      height={800}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Quiz Section */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl text-center">
          <h2 className="heading-md text-primary mb-6">
            Not Sure Where You Fit?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Every client is unique. Schedule a complimentary consultation to
            discuss your specific needs and goals.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/contact">Talk to Our Team</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default WhoWeServe;
