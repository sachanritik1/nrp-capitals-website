const AdvantageSection = () => {
  const advantages = [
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
  ];

  return (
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
            {advantages.map((advantage, index) => (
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
  );
};

export default AdvantageSection;
