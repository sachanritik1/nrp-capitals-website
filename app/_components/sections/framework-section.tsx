import { BarChart3, Globe, LayoutDashboard } from 'lucide-react';

const FrameworkSection = () => {
  // Ordered as visual "stairs": 1) BRG Framework, 2) NRP 360° Dashboard, 3) PLAY Tool
  const steps = [
    {
      icon: BarChart3,
      title: 'B | G | R Framework',
      subtitle: 'Base - Growth - Risk Capital',
      description:
        'A simple, visual way to understand where your rupees belong — safety, growth, or opportunity.',
    },
    {
      icon: LayoutDashboard,
      title: 'NRP 360° Dashboard',
      subtitle: '360° Execution Framework',
      description:
        'Bridge the gap between your goals and your current portfolio. Our 360° execution brings clarity, discipline, and readiness across your financial life — not just investments.',
    },
    {
      icon: Globe,
      title: 'PLAY Tool',
      subtitle: 'Plan, Liquidity & Returns',
      description:
        'Your personal view of returns, liquidity, and progress — see exactly where your rupees are working.',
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

        {/* Staircase layout from viewer's perspective: first is largest & lowest */}
        <div className="mx-auto max-w-6xl">
          {/* Mobile: simple vertical stack; Desktop: absolute-positioned layered cards */}
          <div className="relative overflow-visible md:h-[40rem] lg:h-[44rem]">
            <div className="space-y-6 md:block md:space-y-0">
              {steps.map((step, index) => {
                // Layered positioning and scaling for a "stairs" effect on md+
                const base =
                  'feature-card transition-transform duration-300 will-change-transform';
                const mdCommon = 'md:absolute md:-translate-x-1/2';
                const byIndex = [
                  // 0: BRG — biggest & at the bottom
                  'md:bottom-0 md:left-1/2 md:max-w-7xl md:scale-100 md:z-30',
                  // 1: NRP Dashboard — medium and a step above
                  'md:bottom-55 md:left-1/2 md:max-w-5xl md:scale-95 md:z-20',
                  // 2: PLAY — smallest and highest
                  'md:bottom-115 md:left-1/2 md:max-w-3xl md:scale-90 md:z-10',
                ][index];

                return (
                  <div
                    key={index}
                    className={`${base} w-full ${mdCommon} ${byIndex}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="bg-accent/10 mb-6 flex h-14 w-14 items-center justify-center rounded-xl">
                      <step.icon className="text-accent h-7 w-7" />
                    </div>
                    <h3 className="text-primary mb-2 font-serif text-2xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="text-accent mb-3 text-sm font-medium">
                      {step.subtitle}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-muted-foreground mx-auto mt-10 max-w-3xl text-center text-sm italic">
          (All frameworks are educational enablers, not tailored advice.)
        </p>
      </div>
    </section>
  );
};

export default FrameworkSection;
