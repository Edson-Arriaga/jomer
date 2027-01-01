"use client"

import AnimatedHeading from "@/components/animations/AnimatedHeading";
import { useScreenSize } from "@/hooks/useScreenSize";

export default function page() {
  const { width } = useScreenSize();
  
  return (
    <main>
      <div className="flex justify-center my-10 ">
        <AnimatedHeading>Nosotros</AnimatedHeading>
      </div>
      <section className="grid grid-cols-1 lg:grid-cols-2 mt-5 lg:mt-0 h-screen inset-shadow-sm/20">
          <div className="flex flex-col justify-center items-center p-10 py-16 sm:p-20 text-xl text-center gap-10 relative">
              <h2 className="text-5xl after:w-32 after:bg-black font-black after:h-[0.1rem] after:block after: after:mx-auto">PIEZAS</h2>
              <p className="text-lg">Cada pieza está elaborada artesanalmente con oro auténtico, disponible en tonos amarillo, rosa, blanco o tricolor, y en versiones de hasta 18k. La calidad de nuestro oro asegura una durabilidad premium, preservando la elegancia y el valor de cada joya a lo largo del tiempo.</p>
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
              <p className="text-lg">En 2020, una chispa dio vida a este proyecto con el deseo de romper límites y enfrentar el mundo con una visión de éxito. Cada persona brilla a su manera, lo que nos llevó a enfocarnos y a diseñar piezas que irradien libertad, autenticidad y abundancia.</p>
          </div>
      </section>
    </main>
  )
}
