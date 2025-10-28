'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ImageProps } from 'next/image';
import { ArrowLeft, ArrowRight, Quote, X } from 'lucide-react';

import { cn } from '@/lib/utils';

// ===== Types and Interfaces =====
export interface iTestimonial {
  name: string;
  designation: string;
  description: string;
  profileImage: string;
}

interface iCarouselProps {
  items: React.ReactElement<{
    testimonial: iTestimonial;
    index: number;
    layout?: boolean;
    onCardClose: () => void;
  }>[];
  initialScroll?: number;
}

// ===== Custom Hooks =====
const useOutsideClick = (
  ref: React.RefObject<HTMLDivElement | null>,
  onOutsideClick: () => void,
) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      onOutsideClick();
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [ref, onOutsideClick]);
};

// ===== Components =====
const Carousel = ({ items, initialScroll = 0 }: iCarouselProps) => {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  const checkScrollability = React.useCallback(() => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  }, []);

  const handleScrollLeft = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.blur();

    if (carouselRef.current) {
      const currentScrollY = window.scrollY;
      carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });

      // Prevent page scroll
      requestAnimationFrame(() => {
        window.scrollTo(0, currentScrollY);
      });
    }
  };

  const handleScrollRight = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.blur();

    if (carouselRef.current) {
      const currentScrollY = window.scrollY;
      carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });

      // Prevent page scroll
      requestAnimationFrame(() => {
        window.scrollTo(0, currentScrollY);
      });
    }
  };

  const handleCardClose = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = isMobile() ? 230 : 384;
      const gap = isMobile() ? 4 : 8;
      const scrollPosition = (cardWidth + gap) * (index + 1);
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: 'smooth',
      });
    }
  };

  const isMobile = () => {
    return window && window.innerWidth < 768;
  };

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
  }, [initialScroll, checkScrollability]);

  return (
    <div className="relative mt-10 w-full">
      <div
        className="flex w-full overflow-x-scroll overscroll-x-auto scroll-smooth py-5 [scrollbar-width:none]"
        ref={carouselRef}
        onScroll={checkScrollability}
      >
        <div
          className={cn(
            'from-background/80 absolute right-0 z-[1000] h-auto w-[5%] overflow-hidden bg-gradient-to-l to-transparent',
          )}
        />
        <div
          className={cn(
            'mx-auto max-w-5xl',
            'flex flex-row justify-start gap-4 pl-3',
          )}
        >
          {items.map((item, index) => (
            <motion.div
              key={`card-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  delay: 0.2 * index,
                  ease: 'easeOut',
                },
              }}
              className="rounded-3xl last:pr-[5%] md:last:pr-[33%]"
            >
              {React.cloneElement(item, {
                onCardClose: () => handleCardClose(index),
              })}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          tabIndex={-1}
          className="bg-primary hover:bg-primary/80 relative z-40 flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 disabled:opacity-50"
          onClick={handleScrollLeft}
          onMouseDown={(e) => e.preventDefault()}
          disabled={!canScrollLeft}
        >
          <ArrowLeft className="text-primary-foreground h-6 w-6" />
        </button>
        <button
          type="button"
          tabIndex={-1}
          className="bg-primary hover:bg-primary/80 relative z-40 flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 disabled:opacity-50"
          onClick={handleScrollRight}
          onMouseDown={(e) => e.preventDefault()}
          disabled={!canScrollRight}
        >
          <ArrowRight className="text-primary-foreground h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

const TestimonialCard = ({
  testimonial,
  index,
  layout = false,
  onCardClose = () => {},
}: {
  testimonial: iTestimonial;
  index: number;
  layout?: boolean;
  onCardClose?: () => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleExpand = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    return setIsExpanded(true);
  };
  const handleCollapse = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      setIsExpanded(false);
      onCardClose();
    },
    [onCardClose],
  );

  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCollapse();
      }
    };

    // When expanding, lock scroll and remember current Y
    if (isExpanded) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      document.body.dataset.scrollY = scrollY.toString();
    } else {
      // Only restore scroll if we previously locked it
      if (document.body.style.position === 'fixed') {
        const scrollY = parseInt(document.body.dataset.scrollY || '0', 10);
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        delete document.body.dataset.scrollY;
        window.scrollTo({ top: scrollY, behavior: 'auto' });
      }
    }

    window.addEventListener('keydown', handleEscapeKey);
    return () => {
      window.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isExpanded, handleCollapse]);

  useOutsideClick(containerRef, handleCollapse);

  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-50 h-screen overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-background/60 fixed inset-0 h-full w-full backdrop-blur-lg"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              ref={containerRef}
              layoutId={layout ? `card-${testimonial.name}` : undefined}
              className="bg-card border-border relative z-[60] mx-auto my-6 max-h-[85vh] w-[95%] max-w-5xl overflow-y-auto rounded-3xl border p-4 md:my-10 md:max-h-[80vh] md:p-10"
            >
              <button
                type="button"
                className="bg-primary hover:bg-primary/90 sticky top-4 right-0 ml-auto flex h-8 w-8 items-center justify-center rounded-full"
                onClick={(e) => handleCollapse(e)}
              >
                <X className="text-primary-foreground absolute h-6 w-6" />
              </button>
              <div className="mt-4 grid grid-cols-1 items-start gap-6 md:mt-2 md:grid-cols-5 md:gap-10">
                <div className="order-2 md:order-1 md:col-span-3">
                  <motion.p
                    layoutId={
                      layout ? `category-${testimonial.name}` : undefined
                    }
                    className="font-tiemposHeadline text-muted-foreground px-0 text-lg font-thin underline underline-offset-8 md:px-0"
                  >
                    {testimonial.designation}
                  </motion.p>
                  <motion.p
                    layoutId={layout ? `title-${testimonial.name}` : undefined}
                    className="font-tiemposHeadline text-primary mt-4 px-0 text-2xl font-normal italic md:px-0 md:text-4xl"
                  >
                    {testimonial.name}
                  </motion.p>
                  <div className="font-tiemposHeadline text-foreground px-0 py-6 text-lg leading-snug font-thin tracking-wide lowercase md:px-0 md:text-xl">
                    <Quote className="text-muted-foreground mb-2 h-6 w-6" />
                    {testimonial.description}
                  </div>
                </div>
                <motion.div
                  layoutId={layout ? `image-${testimonial.name}` : undefined}
                  className="order-1 flex items-start justify-center md:order-2 md:col-span-2 md:justify-end"
                >
                  <ProfileImage
                    src={testimonial.profileImage}
                    alt={testimonial.name}
                    size="lg"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        layoutId={layout ? `card-${testimonial.name}` : undefined}
        onClick={(e) => handleExpand(e as React.MouseEvent)}
        className=""
        whileHover={{
          rotateX: 2,
          rotateY: 2,
          rotate: 3,
          scale: 1.02,
          transition: { duration: 0.3, ease: 'easeOut' },
        }}
      >
        <div
          className={`${index % 2 === 0 ? 'rotate-0' : '-rotate-0'} bg-card border-border relative z-10 flex h-[500px] w-80 flex-col items-center justify-center overflow-hidden rounded-3xl border shadow-md md:h-[550px] md:w-96`}
        >
          <motion.div
            layoutId={layout ? `image-${testimonial.name}` : undefined}
          >
            <ProfileImage
              src={testimonial.profileImage}
              alt={testimonial.name}
              size="sm"
            />
          </motion.div>
          <motion.p
            layoutId={layout ? `title-${testimonial.name}` : undefined}
            className="font-tiemposHeadline text-foreground mt-4 px-3 text-center text-2xl font-normal [text-wrap:balance] lowercase md:text-2xl"
          >
            {testimonial.description.length > 100
              ? `${testimonial.description.slice(0, 100)}...`
              : testimonial.description}
          </motion.p>
          <motion.p
            layoutId={layout ? `category-${testimonial.name}` : undefined}
            className="font-tiemposHeadline text-primary mt-5 text-center text-xl font-thin lowercase italic md:text-2xl"
          >
            {testimonial.name}.
          </motion.p>
          <motion.p
            layoutId={layout ? `category-${testimonial.name}` : undefined}
            className="font-tiemposHeadline text-muted-foreground mt-1 text-center text-base font-thin lowercase italic underline decoration-1 underline-offset-8 md:text-base"
          >
            {testimonial.designation.length > 25
              ? `${testimonial.designation.slice(0, 25)}...`
              : testimonial.designation}
          </motion.p>
        </div>
      </motion.button>
    </>
  );
};

type ProfileImageProps = ImageProps & { size?: 'sm' | 'lg' };

const ProfileImage = ({
  src,
  alt,
  size = 'sm',
  ...rest
}: ProfileImageProps) => {
  const [isLoading, setLoading] = useState(true);

  const sizeClass =
    size === 'lg'
      ? 'h-[140px] w-[140px] md:h-[220px] md:w-[220px]'
      : 'h-[90px] w-[90px] md:h-[150px] md:w-[150px]';
  const imgWH = size === 'lg' ? 250 : 150;

  return (
    <div
      className={cn(
        'border-border relative aspect-[1/1] flex-none overflow-hidden rounded-full border-[3px] border-solid opacity-80',
        sizeClass,
      )}
    >
      <Image
        className={cn(
          'absolute inset-0 top-0 z-50 object-cover transition duration-300',
          isLoading ? 'blur-sm' : 'blur-0',
        )}
        onLoad={() => setLoading(false)}
        src={src}
        width={imgWH}
        height={imgWH}
        loading="lazy"
        decoding="async"
        blurDataURL={typeof src === 'string' ? src : undefined}
        alt={alt || 'Profile image'}
        {...rest}
      />
    </div>
  );
};

// Export the components
export { Carousel, TestimonialCard, ProfileImage };
