'use client'

import AnimatedHeading from "@/components/animations/AnimatedHeading";
import CustomizationForm from "@/components/home/customization/customizationForm";
import DoubleSection from "@/components/home/double-section/DoubleSection";
import Hero from "@/components/home/hero/Hero";
import OurCollections from "@/components/home/our-collections/OurCollections";
import { Suspense } from "react";

export default function page() {
  
  return (
    <main className="bg-white">
      <Suspense fallback="Loading...">
        <Hero />
      </Suspense>

      <OurCollections />

      <DoubleSection/>

      <div className="flex flex-col items-center justify-center mt-12 mb-5">
        <AnimatedHeading>Create your own personalized piece</AnimatedHeading>
        <CustomizationForm/>
      </div>
    </main>
  );
}