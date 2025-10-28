import { Spotlight } from '@/components/ui/spotlight-new';

const ChallengeSolution = () => {
  return (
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
              We believe every rupee has a job: to protect your foundation, grow
              with discipline, and provide when life&apos;s goals arrive.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We&apos;re a SEBI‑ and AMFI‑registered Mutual Fund Distributor,
              facilitating transactions across major AMCs through NSE NMF II &
              BSE Star MF platforms. Our focus is transparency, compliance, and
              long‑term partnership.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChallengeSolution;
