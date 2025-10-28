import AdvantageSection from './_components/sections/advantage-section';
import ChallengeSolution from './_components/sections/challenge-solution';
import CTASection from './_components/sections/cta-section';
import FrameworkSection from './_components/sections/framework-section';
import Hero from './_components/sections/hero';
import OfferingsSection from './_components/sections/offerings-section';
import TestimonialsSection from './_components/sections/testimonials-section';
import ThreePillars from './_components/sections/three-pillars';

const Home = () => {
  return (
    <div id="home">
      {/* Hero Section */}
      <Hero />

      {/* Three Pillars - monk cards */}
      <ThreePillars />

      {/* Challenge & Solution  */}
      <ChallengeSolution />

      {/* Framework section  */}
      <FrameworkSection />

      {/* Offerings  */}
      <OfferingsSection />

      {/* Advantage section  */}
      <AdvantageSection />

      {/* Testimonials section  */}
      <TestimonialsSection />

      {/* CTA section  */}
      <CTASection />
    </div>
  );
};

export default Home;
