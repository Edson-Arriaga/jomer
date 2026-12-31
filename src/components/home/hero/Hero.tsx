import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/bundle";
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules";
import Link from "next/link";
import AnimatedHeroTitle from "./AnimatedHeroTitle";
import { usePathname } from 'next/navigation';
import { useEffect } from "react";
import { useScreenSize } from "@/hooks/useScreenSize";

export default function Hero() {
    const {width} = useScreenSize()
    const pathname = usePathname();

    useEffect(() => console.log(pathname, [pathname]))

    return (
        <section className="relative overflow-x-clip">
            {/* Logo */}
            {width > 1024 ? (
                <img
                src="/images/logos/vertical-white-logo.webp"
                alt="Jomer Logo"
                className="absolute bottom-10 -right-24 z-10 h-96 object-contain object-right pointer-events-none"
                />
            ) : (
                <img
                src="/images/logos/complete-white-logo.webp"
                alt="Jomer Logo"
                className="absolute bottom-10 right-5 z-40 h-32 object-contain pointer-events-none object-right"
                />
            )}
            {/* Animated Hero Content */}
            <Swiper
                effect={"fade"}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    enabled: true,
                    clickable: true
                }}
                loop={true}
                autoHeight={true}
                modules={[EffectFade, Navigation, Pagination, Autoplay]}
                className="text-white"
                >
                <SwiperSlide>
                    <div className="h-screen-content bg-[url('/images/hero/hero-1.webp')] bg-cover h-hero-lg lg:bg-center flex flex-col items-start justify-center gap-y-10 mx-auto px-5 lg:pl-10">
                    <AnimatedHeroTitle key={pathname}>The Perfection In Each Detail.</AnimatedHeroTitle>
                    <Link
                        href="/catalog"
                        className="border border-white px-5 py-2 hover:scale-105 transition rounded-lg text-2xl lg:text-3xl font-black animate-pulse uppercase"
                    >
                        See Catalogue
                    </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="h-screen-content bg-[url('/images/hero/hero-2.webp')] bg-cover h-hero-lg bg-right lg:bg-center flex flex-col items-start justify-center gap-y-10 mx-auto px-5 lg:pl-10">
                    <h2 className="text-5xl tracking-wider lg:text-6xl">Trying The Impossible.</h2>
                    <Link
                        href="/about-us"
                        className="border border-white px-5 py-2 hover:scale-105 transition rounded-lg text-2xl lg:text-3xl font-black animate-pulse uppercase"
                    >
                        About Us
                    </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="h-screen-content bg-[url('/images/hero/hero-3.webp')] bg-cover h-hero-lg bg-center flex flex-col items-start justify-center gap-y-10 mx-auto px-5 lg:pl-10">
                    <h2 className="text-5xl tracking-wider lg:text-6xl">Style That Transcends.</h2>
                    <Link
                        href="/contact"
                        className="border border-white px-5 py-2 hover:scale-105 transition rounded-lg text-2xl lg:text-3xl font-black animate-pulse uppercase"
                    >
                        Contact us
                    </Link>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    );
}
