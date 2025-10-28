import Image from 'next/image';

const ThreePillars = () => {
  return (
    <div className="relative z-20 -mt-10 mb-20 md:-mt-16 md:mb-24">
      <div className="section-container">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {/* Prosper */}
          <div className="feature-card group text-center transition-all hover:scale-105">
            <div className="relative mx-auto mb-6 h-32 w-32">
              <Image
                src="/prosper-monk.png"
                alt="Prosper - Effective planning leads to a better future"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
              Prosper
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Effective planning leads to a better future.{' '}
              <span className="text-accent font-semibold">PLAN</span> well.
            </p>
          </div>

          {/* Protect */}
          <div className="feature-card group text-center transition-all hover:scale-105">
            <div className="relative mx-auto mb-6 h-32 w-32">
              <Image
                src="/protect-monk.png"
                alt="Protect - Your goals need protection"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
              Protect
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Your goals need{' '}
              <span className="text-accent font-semibold">PROTECTION</span> in
              your absence.
            </p>
          </div>

          {/* Play */}
          <div className="feature-card group text-center transition-all hover:scale-105">
            <div className="relative mx-auto mb-6 h-32 w-32">
              <Image
                src="/play-monk.png"
                alt="Play - Plan and Protect so you can Play"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-primary mb-3 font-serif text-2xl font-semibold">
              Play
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              <span className="text-accent font-semibold">PLAN</span> and{' '}
              <span className="text-accent font-semibold">PROTECT</span> so that
              you can <span className="text-accent font-semibold">PLAY</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreePillars;
