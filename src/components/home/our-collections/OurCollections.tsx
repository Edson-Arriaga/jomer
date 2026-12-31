import Link from 'next/link';
import CategoryCard from './CategoryCard';
import AnimatedHeading from '@/components/animations/AnimatedHeading';

export default function OurCollections() {
  return (
    <section className="bg-cover bg-center pt-8 lg:pb-10 relative">
      <div className="flex justify-center mb-16 mt-2">
        <AnimatedHeading persistKey='our-collections'>Our Collections</AnimatedHeading>
      </div>

      <div className="grid mb-8 mx-auto gap-10 px-5 grid-cols-2 xs:px-20 sm:px-10 sm:grid-cols-3 md:px-16 lg:px-8 md:grid-cols-3 lg:grid-cols-6 gap-y-30">

        <Link href="catalog?category=chain">
          <CategoryCard
            image="cadenas.webp"
            category="Chains"
            rotate="rotate-12"
          />
        </Link>

        <Link href="catalog?category=cuffBracelet">
          <CategoryCard
            image="cuffBracelets.webp"
            category="Cuff Bracelets"
            rotate="-rotate-6"
          />
        </Link>

        <Link href="catalog?category=earings">
          <CategoryCard
            image="earings.webp"
            category="Earrings"
            rotate="rotate-6"
          />
        </Link>

        <Link href="catalog?category=marriage">
          <CategoryCard
            image="marriage.webp"
            category="Wedding"
            rotate="rotate-12"
          />
        </Link>

        <Link href="catalog?category=pendant">
          <CategoryCard
            image="pendants.webp"
            category="Pendants"
            rotate="-rotate-3"
          />
        </Link>

        <Link href="catalog?category=ring">
          <CategoryCard
            image="rings.webp"
            category="Rings"
            rotate="rotate-6"
          />
        </Link>

      </div>
    </section>
  );
}