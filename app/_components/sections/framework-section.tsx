import { BarChart3, Globe } from 'lucide-react';

const FrameworkSection = () => {
  const frameworks = [
    {
      icon: BarChart3,
      title: 'B | G | R Framework',
      subtitle: 'Base - Growth - Risk Capital',
      description:
        'A simple, visual way to understand where your rupees belong — safety, growth, or opportunity.',
    },
    {
      icon: Globe,
      title: 'PLAY Tool',
      subtitle: 'Plan, Liquidity & Returns',
      description:
        'Your personal view of returns, liquidity, and progress. Helps you see where your rupees are working.',
    },
  ];

  return (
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
          {frameworks.map((framework, index) => (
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
              Bridge the gap between your goals and your current portfolio: Our
              360° Execution Framework covers your entire financial life: not
              just investments. As your execution partner, we work with your
              family to bring total clarity, discipline, and readiness at every
              step.
            </p>
            <p className="text-muted-foreground text-sm italic">
              (All frameworks are educational enablers, not tailored advice.)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameworkSection;
