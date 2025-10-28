'use client';

import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LeadForm from '@/components/lead-form';

const Contact = () => {
  return (
    <div id="contact">
      {/* Hero */}
      <section className="gradient-navy text-primary-foreground section-padding">
        <div className="section-container space-y-6 text-center">
          <h1 className="heading-xl">Get in Touch</h1>
          <p className="text-primary-foreground/90 mx-auto max-w-3xl text-xl">
            We&apos;re here to help you with your financial planning journey
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="heading-sm text-primary mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg">
                      <MapPin className="text-accent h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-primary mb-1 font-semibold">
                        Visit Us
                      </h3>
                      <p className="text-muted-foreground">
                        NRP Capitals Head Office
                        <br />
                        123 Financial District, 4th Floor
                        <br />
                        Nariman Point, Mumbai - 400021
                        <br />
                        Maharashtra, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg">
                      <Phone className="text-accent h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-primary mb-1 font-semibold">
                        Call Us
                      </h3>
                      <p className="text-muted-foreground">
                        +91 98765 43210
                        <br />
                        +91 98765 43211 (Toll-free: 1800-XXX-XXXX)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg">
                      <Mail className="text-accent h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-primary mb-1 font-semibold">
                        Email Us
                      </h3>
                      <p className="text-muted-foreground">
                        info@nrpcapitals.com
                        <br />
                        support@nrpcapitals.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg">
                      <Clock className="text-accent h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-primary mb-1 font-semibold">
                        Office Hours
                      </h3>
                      <p className="text-muted-foreground">
                        Monday - Friday: 9:00 AM - 6:00 PM
                        <br />
                        Saturday: 10:00 AM - 2:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg">
                      <MessageCircle className="text-accent h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-primary mb-1 font-semibold">
                        WhatsApp
                      </h3>
                      <p className="text-muted-foreground mb-2">
                        Quick support via WhatsApp
                      </p>
                      <Button
                        asChild
                        variant="outline"
                        className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        <a
                          href="https://wa.me/919876543210?text=Hello%20NRP%20Capitals"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="mr-2 h-4 w-4" />
                          Chat on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="border-border h-80 overflow-hidden rounded-2xl border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.2157831927175!2d72.82315!3d18.92292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c73a0d5cad%3A0xc70a25a7209c733c!2sNariman%20Point%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NRP Capitals Office Location"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="heading-sm text-primary mb-6">
                Send us a Message
              </h2>
              <div className="bg-card border-border rounded-2xl border p-8">
                <LeadForm source="Contact Page" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Meeting CTA */}
      <section
        className="section-padding"
        style={{ backgroundColor: 'hsl(var(--section-bg))' }}
      >
        <div className="section-container max-w-4xl text-center">
          <h2 className="heading-md text-primary mb-4">
            Prefer to Schedule a Meeting?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Book a convenient time slot for a consultation with our experts
          </p>
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => {
              // In a real implementation, this would open Calendly or similar
              window.open('https://calendly.com/nrp-capitals', '_blank');
            }}
          >
            Schedule a Meeting
          </Button>
          <p className="text-muted-foreground mt-4 text-sm">
            Powered by secure calendar integration
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
