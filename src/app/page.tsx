'use client'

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
      
    </main>
  );
}