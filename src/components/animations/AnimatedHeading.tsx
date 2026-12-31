'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, splitText } from 'animejs';

type AnimatedHeadingProps = {
  children: React.ReactNode;
  persistKey: string;
};

export default function AnimatedHeading({children, persistKey,}: AnimatedHeadingProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = titleRef.current;
    if (!heading) return;

    const key = `animated-heading-${persistKey}`;

    if (localStorage.getItem(key) === 'true') return;

    let animation: ReturnType<typeof animate> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const { chars } = splitText(heading, { chars: true });

        animation = animate(chars, {
          opacity: [0, 1],
          translateX: ['40px', '0'],
          translateY: ['30px', '0'],
          delay: stagger(20, { start: -700 }),
          duration: 1000,
          ease: 'inOutQuad',
        });

        localStorage.setItem(key, 'true');
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(heading);

    return () => {
      observer.disconnect();
      animation?.cancel();
    };
  }, [persistKey]);

  return (
    <h2 ref={titleRef} className="text-5xl tracking-wider lg:text-6xl">
      {children}
    </h2>
  );
}