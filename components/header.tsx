'use client';
import { useEffect, useRef, useState } from 'react';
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
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import type { Route } from 'next';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = (delay = 120) => {
    if (closeTimerRef.current) return;
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDesktopMenu(null);
      closeTimerRef.current = null;
    }, delay);
  };

  const isActive = (path: string) => pathname === path;

  type NavLink = {
    name: string;
    path: Route;
    hasSubmenu?: boolean;
    submenuId?: string;
  };

  const navLinks: NavLink[] = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    {
      name: 'Offerings',
      path: '/offerings',
      hasSubmenu: true,
      submenuId: 'offerings',
    },
    { name: 'Who We Serve', path: '/who-we-serve' },
    { name: 'Insights', path: '/insights' },
    { name: 'Tools', path: '/tools' },
    { name: 'Contact', path: '/contact' },
  ];

  const submenus: Record<
    string,
    { name: string; pathname: Route; hash?: string }[]
  > = {
    offerings: [
      {
        name: 'Mutual Fund Distribution',
        pathname: '/offerings',
        hash: 'mutual-funds',
      },
      {
        name: 'Family Office Services',
        pathname: '/offerings',
        hash: 'family-office',
      },
      { name: 'CFO Model', pathname: '/offerings', hash: 'cfo-model' },
      {
        name: 'NRP 360° Dashboard',
        pathname: '/offerings',
        hash: 'dashboard',
      },
    ],
  };

  // Focus first link when a desktop submenu opens
  useEffect(() => {
    if (!openDesktopMenu) return;
    // Wait for render
    const id = requestAnimationFrame(() => {
      const panel = document.getElementById('desktop-submenu-panel');
      const firstLink = panel?.querySelector<HTMLAnchorElement>(
        'a[data-submenu-link]',
      );
      firstLink?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [openDesktopMenu]);

  // Close desktop submenu on outside click
  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      if (!headerRef.current) return;
      if (!headerRef.current.contains(e.target as Node)) {
        setOpenDesktopMenu(null);
      }
    }
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, []);

  // Close menus on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenDesktopMenu(null);
        setIsOpen(false);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="fixed inset-x-0 top-5 z-50 mx-auto w-full max-w-7xl">
      <header
        id="site-header"
        className={cn(
          'relative rounded-lg border',
          'bg-background mx-4 shadow',
        )}
        ref={headerRef}
        onMouseLeave={() => {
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
                {link.hasSubmenu && link.submenuId ? (
                  <button
                    type="button"
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-accent underline'
                        : 'text-foreground'
                    } hover:text-accent hover:underline`}
                    onMouseEnter={() => {
                      cancelClose();
                      setOpenDesktopMenu(link.submenuId!);
                    }}
                    onMouseLeave={() => scheduleClose()}
                    onFocus={() => setOpenDesktopMenu(link.submenuId!)}
                    onClick={() =>
                      setOpenDesktopMenu((v) =>
                        v === link.submenuId ? null : link.submenuId!,
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setOpenDesktopMenu((v) =>
                          v === link.submenuId ? null : link.submenuId!,
                        );
                      }
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setOpenDesktopMenu(link.submenuId!);
                      }
                      if (e.key === 'Escape') {
                        setOpenDesktopMenu(null);
                      }
                    }}
                    aria-haspopup="true"
                    aria-expanded={openDesktopMenu === link.submenuId}
                    aria-controls="desktop-submenu-panel"
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    href={link.path}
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

        {/* Desktop submenu (expands header height) */}
        <div className="hidden lg:block">
          <motion.div
            id="desktop-submenu-panel"
            className={cn(
              'overflow-hidden',
              openDesktopMenu && submenus[openDesktopMenu]
                ? 'pointer-events-auto border-t'
                : 'pointer-events-none',
            )}
            initial={false}
            animate={
              openDesktopMenu && submenus[openDesktopMenu]
                ? { height: 'auto', opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 0.22, ease: [0.2, 0.0, 0.2, 1] }}
            onMouseEnter={() => {
              cancelClose();
              if (openDesktopMenu) setOpenDesktopMenu(openDesktopMenu);
            }}
            onMouseLeave={() => scheduleClose()}
            aria-hidden={
              openDesktopMenu && submenus[openDesktopMenu] ? 'false' : 'true'
            }
          >
            <div className="px-1.5 py-4">
              <ul className="grid w-full gap-3 sm:grid-cols-2 md:grid-cols-3">
                {(openDesktopMenu ? (submenus[openDesktopMenu] ?? []) : []).map(
                  (item) => (
                    <li key={item.name}>
                      <Link
                        href={{ pathname: item.pathname, hash: item.hash }}
                        data-submenu-link
                        className="hover:bg-accent/10 hover:text-accent focus:bg-accent/10 block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none"
                        onClick={() => setOpenDesktopMenu(null)}
                        tabIndex={0}
                      >
                        <div className="text-sm leading-none font-medium">
                          {item.name}
                        </div>
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Mobile Navigation - Dropdown from top */}
        {isOpen && (
          <div className="animate-slide-down-menu absolute top-full right-0 left-0 mt-2 lg:hidden">
            <div className="bg-background rounded-lg border shadow">
              <div className="flex flex-col gap-1 p-3">
                {navLinks.map((link) =>
                  link.hasSubmenu && link.submenuId ? (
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
                            {(submenus[link.submenuId] ?? []).map((item) => (
                              <Link
                                key={item.name}
                                href={{
                                  pathname: item.pathname,
                                  hash: item.hash,
                                }}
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
                      href={link.path}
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
