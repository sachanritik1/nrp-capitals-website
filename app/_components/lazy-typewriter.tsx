'use client';

import dynamic from 'next/dynamic';

interface LazyTypewriterProps {
  words: {
    text: string;
    className?: string;
  }[];
  cursorClassName?: string;
}

const TypewriterEffectSmooth = dynamic(
  () =>
    import('@/components/ui/typewriter-effect').then(
      (mod) => mod.TypewriterEffectSmooth,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-20 animate-pulse bg-transparent text-4xl font-bold lg:text-6xl">
        Give Every Rupee a Purpose.
      </div>
    ),
  },
);

export default function LazyTypewriter({
  words,
  cursorClassName,
}: LazyTypewriterProps) {
  return (
    <TypewriterEffectSmooth words={words} cursorClassName={cursorClassName} />
  );
}
