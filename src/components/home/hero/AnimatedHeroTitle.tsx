import { useLayoutEffect, useRef } from 'react';
import { animate, stagger, splitText } from 'animejs';

export default function AnimatedHeroTitle({children}: {children: React.ReactNode}) {
    const titleRef = useRef<HTMLHeadingElement>(null);

    useLayoutEffect(() => {
        if (!titleRef.current) return;

        const { chars } = splitText(titleRef.current, { chars: true });

        const animation = animate(chars, {
            opacity: [0, 1],
            translateX: ['40px', '0'],
            translateY: ['30px', '0'],
            delay: stagger(20, { start: -700 }),
            duration: 1000,
            ease: 'inOutQuad'  
        });

        return () => {
            animation.cancel();
        };

    }, []);

    return (
        <h2 ref={titleRef} className="text-5xl tracking-wider lg:text-6xl">
            {children}
        </h2>
    );
}
