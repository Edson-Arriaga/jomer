'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, splitText } from 'animejs';

export default function AnimatedHeading({children}: {children: React.ReactNode}) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = titleRef.current;
    if (!heading) return;

    let animation: ReturnType<typeof animate> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const { chars } = splitText(heading, { chars: true });

        animation = animate(chars, {
          opacity: [0, 1],
          translateX: ['40px', '0'],
          translateY: ['20px', '0'],
          delay: stagger(20, { start: 0 }),
          duration: 1000,
          ease: 'inOutQuad',
        });

        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(heading);

    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, []);

  return (
    <h2 ref={titleRef} className="text-5xl tracking-wider lg:text-6xl uppercase">
      {children}
    </h2>
  );
}