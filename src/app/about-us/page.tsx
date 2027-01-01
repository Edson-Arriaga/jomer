
"use client"

import AnimatedHeading from "@/components/animations/AnimatedHeading";
import { useScreenSize } from "@/hooks/useScreenSize";

export default function page() {
  const { width } = useScreenSize();
  
  return (
    <main>
      <div className="flex justify-center my-10 ">
        <AnimatedHeading>About us</AnimatedHeading>
      </div>
      <section className="grid grid-cols-1 lg:grid-cols-2 mt-5 lg:mt-0 h-screen inset-shadow-sm/20">
          <div className="flex flex-col justify-center items-center p-10 py-16 sm:p-20 text-xl text-center gap-10 relative">
              <h2 className="text-5xl after:w-32 after:bg-black font-black after:h-[0.1rem] after:block after: after:mx-auto">PIECES</h2>
              <p className="text-lg">Each piece is handcrafted using authentic gold, available in yellow, rose, white, or tri-color finishes, and in purities of up to 18k. The quality of our gold ensures premium durability, preserving the elegance and value of each piece of jewelry over time.</p>
          </div>
          {width > 1024 ? (
              <>
                <div className="flex justify-center">
                    <div className="w-full bg-[url('/images/aboutUs/about-us-1.webp')] bg-fixed bg-cover"/>
                </div>
                <div className="flex justify-center">
                    <div className="w-full bg-[url('/images/aboutUs/about-us-2.webp')] bg-fixed bg-contain"/>
                </div>
              </>
          ) : (
              <div className="w-full h-screen-50 bg-[url('/images/aboutUs/about-us-phone.webp')] bg-fixed bg-cover bg-center"></div>
          )}
          <div className="flex flex-col justify-center items-center p-10 py-16 sm:p-20 text-xl text-center gap-10 relative">
              <h2 className="text-5xl after:w-32 after:bg-black font-black after:h-[0.1rem] after:block after: after:mx-auto">JOMER</h2>
              <p className="text-lg">In 2020, a spark brought this project to life, driven by the desire to push boundaries and face the world with a vision of success. Everyone shines in their own way, which inspired us to focus on creating pieces that radiate freedom, authenticity, and abundance.</p>
          </div>
      </section>
    </main>
  )
}