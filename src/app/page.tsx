import { Contact } from '@/components/home/Contact';
import { Hero } from '@/components/home/Hero';
import { Journey } from '@/components/home/Journey';
import { MoreExperiments } from '@/components/home/MoreExperiments';
import { PatentSpotlight } from '@/components/home/PatentSpotlight';
import { ProofStrip } from '@/components/home/ProofStrip';
import { TechStack } from '@/components/home/TechStack';
import { WhatIDo } from '@/components/home/WhatIDo';
import { WorkSection } from '@/components/home/WorkSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <ProofStrip />
      <WorkSection />
      <PatentSpotlight />
      <WhatIDo />
      <TechStack />
      <MoreExperiments />
      <Journey />
      <Contact />
    </main>
  );
}
