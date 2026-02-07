'use client';

import Navbar from '@/components/ui/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Facilities from '@/components/sections/Facilities';
import Plans from '@/components/sections/Plans';
import Schedule from '@/components/sections/Schedule';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Facilities />
      <Plans />
      <Schedule />
      <Contact />
      <Footer />
    </main>
  );
}
