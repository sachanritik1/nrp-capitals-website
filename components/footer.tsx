import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-accent flex h-10 w-10 items-center justify-center rounded-lg">
                <span className="text-primary text-xl font-bold">N</span>
              </div>
              <span className="font-serif text-xl font-bold">NRP Capitals</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              AMFI-registered Mutual Fund Distributor serving families for over
              two decades.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="text-accent h-4 w-4" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="text-accent h-4 w-4" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-accent transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="text-accent h-4 w-4" />
                <a
                  href="mailto:info@nrpcapitals.com"
                  className="hover:text-accent transition-colors"
                >
                  info@nrpcapitals.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-accent text-sm transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/offererings"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Offerings
                </Link>
              </li>
              <li>
                <Link
                  href="/who-we-serve"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Who We Serve
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                {/* <Link
                  href="/careers"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Careers
                </Link> */}
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                {/* <Link
                  href="/disclaimer"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Disclaimer
                </Link> */}
              </li>
            </ul>
          </div>

          {/* Login & Social */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">
              Client Area
            </h3>
            <ul className="mb-6 space-y-2">
              <li>
                <Link
                  href="/login"
                  className="hover:text-accent text-sm transition-colors"
                >
                  Client Login
                </Link>
              </li>
            </ul>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="bg-primary-foreground/10 hover:bg-accent flex h-10 w-10 items-center justify-center rounded-lg transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="bg-primary-foreground/10 hover:bg-accent flex h-10 w-10 items-center justify-center rounded-lg transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Footer */}
      <div className="border-primary-foreground/20 border-t">
        <div className="section-container py-8">
          <div className="text-primary-foreground/90 space-y-4 text-sm">
            <div className="bg-accent/10 border-accent/30 rounded-lg border p-4">
              <p className="text-accent mb-2 font-semibold">
                Important Disclaimer:
              </p>
              <p className="mb-2">
                <strong>
                  Mutual Fund investments are subject to market risks, read all
                  scheme related documents carefully.
                </strong>
              </p>
              <p>
                NRP Capitals is an AMFI-registered Mutual Fund Distributor (ARN:{' '}
                {COMPANY_INFO.ARN_NUMBER}). We do not provide investment advice
                or portfolio management services. Past performance may or may
                not be sustained in future.
              </p>
            </div>
            <div className="text-primary-foreground/70 flex flex-col items-center justify-between gap-4 text-xs md:flex-row">
              <p>© {currentYear} NRP Capitals. All rights reserved.</p>
              <div className="flex items-center space-x-4">
                <span>ARN: {COMPANY_INFO.ARN_NUMBER}</span>
                <span>|</span>
                <span>SEBI Registered</span>
                <span>|</span>
                <span>AMFI Member</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
