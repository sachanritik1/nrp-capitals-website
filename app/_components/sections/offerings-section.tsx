const OfferingsSection = () => {
  const funds = [
    { title: 'Equity Funds', description: 'For long-term wealth creation. *' },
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
      description: 'For protection against inflation and currency risk.',
    },
  ];

  const solutions = [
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
      description: 'Early access to high-growth themes and businesses.',
    },
  ];

  const services = [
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
      title: 'NRP 360° Execution',
      description:
        'Comprehensive readiness framework covering Wills, nominations, documentation, and legacy transfer.',
    },
  ];

  return (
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
              {funds.map((fund, index) => (
                <div key={index} className="bg-background/50 rounded-lg p-4">
                  <h4 className="text-primary mb-2 font-semibold">
                    {fund.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {fund.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="feature-card">
            <div className="mb-6 flex items-start gap-4">
              <span className="text-accent text-4xl">💼</span>
              <div>
                <h3 className="text-primary mb-2 font-serif text-2xl font-semibold">
                  Alternative & Portfolio Management Solutions
                </h3>
              </div>
            </div>
            <div className="space-y-4">
              {solutions.map((solution, index) => (
                <div key={index} className="bg-background/50 rounded-lg p-5">
                  <h4 className="text-primary mb-2 font-semibold">
                    {solution.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {solution.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-background/70 border-muted mt-6 rounded-lg border p-4">
              <p className="text-muted-foreground text-xs leading-relaxed">
                All investments facilitated through empanelled and
                SEBI-registered product providers; NRP Capitals acts purely as a
                distributor/execution partner.
              </p>
            </div>
          </div>

          <div className="feature-card">
            <div className="mb-6 flex items-start gap-4">
              <span className="text-accent text-4xl">💰</span>
              <div>
                <h3 className="text-primary mb-4 font-serif text-2xl font-semibold">
                  Insurance & Protection
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  True financial planning starts with protection. We facilitate
                  policies that ensure your family&apos;s financial security
                  before investing for growth.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-background/50 rounded-lg p-5">
                <h4 className="text-primary mb-3 text-lg font-semibold">
                  Life Insurance
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <span className="font-medium">
                    Term Life & Long-term Protection Plans
                  </span>
                </p>
              </div>

              <div className="bg-background/50 rounded-lg p-5">
                <h4 className="text-primary mb-3 text-lg font-semibold">
                  Health & Critical Illness Insurance
                </h4>
                <div className="space-y-2">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <span className="font-medium">
                      Comprehensive Health, Top-up & Global Cover Plans
                    </span>
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    <span className="font-medium">
                      Critical Illness / Accident Riders
                    </span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-background/70 border-muted mt-6 rounded-lg border p-4">
              <p className="text-muted-foreground text-xs leading-relaxed">
                All policies executed through IRDAI-licensed insurers and
                partners; NRP Capitals acts as a registered distributor and not
                an advisor.
              </p>
            </div>
          </div>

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
              {services.map((service, index) => (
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
  );
};

export default OfferingsSection;
