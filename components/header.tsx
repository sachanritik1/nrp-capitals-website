'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { usePathname } from 'next/navigation';
import { UrlObject } from 'url';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const [hoverHeader, setHoverHeader] = useState(false);

  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Offerings', path: '/offererings', hasSubmenu: true },
    { name: 'Who We Serve', path: '/who-we-serve' },
    { name: 'Insights', path: '/insights' },
    { name: 'Tools', path: '/tools' },
    { name: 'Contact', path: '/contact' },
  ];

  const offeringsSubmenu = [
    { name: 'Mutual Fund Distribution', path: '/offererings#mutual-funds' },
    { name: 'Family Office Services', path: '/offererings#family-office' },
    { name: 'CFO Model', path: '/offererings#cfo-model' },
    { name: 'NRP 360° Dashboard', path: '/offererings#dashboard' },
  ];

  return (
    <div className="sticky top-5 z-50 mx-auto w-full max-w-7xl">
      <header
        id="site-header"
        className={cn(
          'relative rounded-lg border',
          'bg-background mx-4',
          hoverHeader || !!openDesktopMenu
            ? 'rounded-t-lg border-b-0 shadow'
            : 'shadow',
        )}
        onMouseEnter={() => setHoverHeader(true)}
        onMouseLeave={() => {
          setHoverHeader(false);
          setOpenDesktopMenu(null);
        }}
      >
        <nav className="mx-auto flex items-center justify-between p-1.5">
          {/* Logo */}
          <Link
            href="/"
            className="hover:bg-accent/10 flex items-center space-x-3 rounded-md px-2 py-1 transition-colors"
            onMouseEnter={() => setOpenDesktopMenu(null)}
            onFocus={() => setOpenDesktopMenu(null)}
          >
            <div className="bg-primary flex h-10 w-10 items-center justify-center rounded-lg">
              <span className="text-accent text-xl font-bold">N</span>
            </div>
            <div className="flex flex-col">
              <span className="text-primary font-serif text-lg font-bold">
                NRP Capitals
              </span>
              <span className="text-muted-foreground text-xs">
                AMFI Registered MFD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex lg:flex-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                {link.hasSubmenu ? (
                  <button
                    type="button"
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-accent underline'
                        : 'text-foreground'
                    } hover:text-accent hover:underline`}
                    onMouseEnter={() => setOpenDesktopMenu('offerings')}
                    onFocus={() => setOpenDesktopMenu('offerings')}
                    onClick={() =>
                      setOpenDesktopMenu((v) =>
                        v === 'offerings' ? null : 'offerings',
                      )
                    }
                    aria-haspopup="true"
                    aria-expanded={openDesktopMenu === 'offerings'}
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    href={link.path as unknown as UrlObject}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-accent bg-accent/10'
                        : 'text-foreground hover:text-accent hover:bg-accent/5 hover:underline'
                    }`}
                    onMouseEnter={() => setOpenDesktopMenu(null)}
                    onFocus={() => setOpenDesktopMenu(null)}
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Right side buttons */}
          <div
            className="flex items-center gap-2"
            onMouseEnter={() => setOpenDesktopMenu(null)}
            onFocus={() => setOpenDesktopMenu(null)}
          >
            <Button
              asChild
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 hidden lg:inline-flex"
            >
              <Link href="/login">Client Login</Link>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              size="icon"
              variant="outline"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden"
              aria-expanded={isOpen}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </nav>

        {/* Desktop full-width submenu (absolute overlay, no layout shift) */}
        <div className="absolute top-full right-0 left-0 z-10 -mt-2 hidden lg:block">
          <div
            className={cn(
              'overflow-hidden transition-[max-height] duration-300',
              'bg-background rounded-t-none',
              openDesktopMenu === 'offerings'
                ? 'pointer-events-auto rounded-b-lg border-b shadow'
                : 'pointer-events-none',
            )}
            style={{ maxHeight: openDesktopMenu === 'offerings' ? 320 : 0 }}
            onMouseEnter={() => setOpenDesktopMenu('offerings')}
            aria-hidden={openDesktopMenu === 'offerings' ? 'false' : 'true'}
          >
            <div className="px-1.5 py-4">
              <ul className="grid w-full gap-3 sm:grid-cols-2 md:grid-cols-3">
                {offeringsSubmenu.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.path as unknown as UrlObject}
                      className="hover:bg-accent/10 hover:text-accent focus:bg-accent/10 block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none"
                      onClick={() => setOpenDesktopMenu(null)}
                    >
                      <div className="text-sm leading-none font-medium">
                        {item.name}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile Navigation - Dropdown from top */}
        {isOpen && (
          <div className="animate-slide-down-menu absolute top-full right-0 left-0 mt-2 lg:hidden">
            <div className="bg-background rounded-lg border shadow">
              <div className="flex flex-col gap-1 p-3">
                {navLinks.map((link) =>
                  link.hasSubmenu ? (
                    <Accordion
                      type="single"
                      collapsible
                      className="w-full"
                      key={link.name}
                    >
                      <AccordionItem value={link.name}>
                        <AccordionTrigger className="w-full rounded-lg px-4 py-3 text-left text-sm font-medium">
                          {link.name}
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="flex flex-col">
                            {offeringsSubmenu.map((item) => (
                              <Link
                                key={item.name}
                                href={item.path as unknown as UrlObject}
                                className="text-foreground hover:bg-accent/5 hover:text-accent w-full rounded-lg px-4 py-3 text-sm transition-colors"
                                onClick={() => setIsOpen(false)}
                              >
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  ) : (
                    <Link
                      key={link.name}
                      href={link.path as unknown as UrlObject}
                      className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                        isActive(link.path)
                          ? 'bg-accent/10 text-accent'
                          : 'text-foreground hover:bg-accent/5'
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ),
                )}
                <Button
                  asChild
                  className="bg-accent text-accent-foreground mt-2 w-full"
                >
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    Client Login
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

export default Header;
