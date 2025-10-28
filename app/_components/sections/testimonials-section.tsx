'use client';

import {
  Carousel,
  TestimonialCard,
} from '@/components/blocks/retro-testimonial';
import type { iTestimonial } from '@/components/blocks/retro-testimonial';

const TestimonialsSection = () => {
  const testimonials: iTestimonial[] = [
    {
      name: "Francisco D'Souza",
      designation:
        'Co-founder & Vice Chairman at Cognizant Technology Solutions, Managing Partner and Co-Founder at RECOGNIZE',
      description: `Working with Rishabh has been amazing. Rishabh has been a friend of mine for several years, and my family and I have benefited from his counsel over that time. First and foremost, I want to express my gratitude to Rishabh for his help, financial advise, good counsel, and, most importantly, friendship, because he is the type of person who builds friendship first over business relationships, which I believe is very rare. I value him as a friend, financial advisor, and a great entrepreneur.`,
      profileImage:
        'https://nrpcapitals.com/wp-content/uploads/2021/06/francisco.png',
    },
    {
      name: 'Abidali Neemuchwala',
      designation:
        'Former CEO and Managing Director - Wipro, Venture Capitalist, Former VP - TCS, Global Head - TCS BPS, Investor and Board Member',
      description: `It's been a pleasure working with Rishabh. His profound financial knowledge and expertise are simply extraordinary. Not only did he provide me with good guidance, but what sets him apart is his thought leadership on tax matters and extraordinary network and strong relationships. Rishabh's extensive knowledge of finance and strong relationships enable him to serve clients with incredible efficacy and efficiency, particularly when it comes to catering to the demands of NRIs like myself. I treasure our close relationship and value Rishabh's invaluable expertise. I highly recommend Rishabh as a reliable source of tax and financial advice. I've seen first-hand the enormous value he brings to the table and strongly endorse him as a trustworthy counsel.`,
      profileImage:
        'https://nrpcapitals.com/wp-content/uploads/2023/07/abdiali.jpeg',
    },
  ];

  const testimonialCards = testimonials.map((testimonial, index) => (
    <TestimonialCard
      key={index}
      testimonial={testimonial}
      index={index}
      layout={false}
    />
  ));

  return (
    <section className="section-padding bg-background">
      <div className="section-container">
        <div className="slide-up mb-16 text-center">
          <h2 className="heading-lg text-primary mb-4">What Our Clients Say</h2>
          <p className="text-accent mx-auto max-w-2xl text-xl font-semibold">
            Real Stories from Discerning Families
          </p>
        </div>

        <Carousel items={testimonialCards} initialScroll={0} />
      </div>
    </section>
  );
};

export default TestimonialsSection;
