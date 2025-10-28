'use client';

import dynamic from 'next/dynamic';

interface LazySpotlightProps {
  gradientFirst?: string;
  gradientSecond?: string;
  gradientThird?: string;
  translateY?: number;
  width?: number;
  height?: number;
  smallWidth?: number;
  duration?: number;
  xOffset?: number;
}

const Spotlight = dynamic(
  () => import('@/components/ui/spotlight-new').then((mod) => mod.Spotlight),
  {
    ssr: false,
  },
);

export default function LazySpotlight(props: LazySpotlightProps) {
  return <Spotlight {...props} />;
}
