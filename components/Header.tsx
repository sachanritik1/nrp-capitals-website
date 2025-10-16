'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';
import { usePathname } from 'next/navigation';
import { UrlObject } from 'url';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      id="site-header"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 shadow-md backdrop-blur-md'
          : 'bg-background'
      }`}
    >
      <div className="section-container">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-primary flex h-12 w-12 items-center justify-center rounded-lg">
              <span className="text-accent text-2xl font-bold">N</span>
            </div>
            <div className="flex flex-col">
              <span className="text-primary font-serif text-xl font-bold">
                NRP Capitals
              </span>
              <span className="text-muted-foreground text-xs">
                AMFI Registered MFD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-1 lg:flex">
            {navLinks.map((link) =>
              link.hasSubmenu ? (
                <NavigationMenu key={link.name}>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger
                        className={`${
                          isActive(link.path)
                            ? 'text-accent'
                            : 'text-foreground'
                        }`}
                      >
                        {link.name}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="bg-popover grid w-64 gap-3 p-4">
                          {offeringsSubmenu.map((item) => (
                            <li key={item.name}>
                              <a
                                href={item.path}
                                className="hover:bg-accent/10 hover:text-accent focus:bg-accent/10 block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none"
                              >
                                <div className="text-sm leading-none font-medium">
                                  {item.name}
                                </div>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              ) : (
                <Link
                  key={link.name}
                  href={link.path as unknown as UrlObject}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-accent bg-accent/10'
                      : 'text-foreground hover:text-accent hover:bg-accent/5'
                  }`}
                >
                  {link.name}
                </Link>
              ),
            )}
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 ml-4"
            >
              <Link href="/login">Client Login</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="hover:bg-accent/10 btn-mobile-toggle rounded-lg p-2 transition-colors lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav
            id="mobile-nav"
            className="border-border animate-slide-in border-t py-6 lg:hidden"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path as unknown as UrlObject}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-accent bg-accent/10'
                      : 'text-foreground hover:bg-accent/5'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild className="bg-accent text-accent-foreground mt-4">
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  Client Login
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
