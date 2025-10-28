'use client';
import { useState } from 'react';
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
import { cn } from '@/lib/utils';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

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
          'rounded-lg border shadow',
          'bg-background/95 supports-[backdrop-filter]:bg-background/80 mx-4 backdrop-blur-lg',
        )}
      >
        <nav className="mx-auto flex items-center justify-between p-1.5">
          {/* Logo */}
          <Link
            href="/"
            className="hover:bg-accent/10 flex items-center space-x-3 rounded-md px-2 py-1 transition-colors"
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
          <div className="hidden items-center gap-1 lg:flex">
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
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-2">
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

        {/* Mobile Navigation - Dropdown from top */}
        {isOpen && (
          <div className="animate-slide-down-menu absolute top-full right-0 left-0 mt-2 lg:hidden">
            <div className="bg-background rounded-lg border shadow backdrop-blur-md">
              <div className="flex flex-col gap-1 p-3">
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
