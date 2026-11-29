import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { About } from "@/components/sections/About";
import { Catalog } from "@/components/sections/Catalog";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { FAQ } from "@/components/sections/FAQ";

/** Scroll to the section in the URL hash (e.g. /#contact) after first render. */
function useScrollToHashOnLoad() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    // Wait for layout/images to settle, then re-apply once in case content shifted.
    const t1 = window.setTimeout(scroll, 300);
    const t2 = window.setTimeout(scroll, 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);
}

export default function Home() {
  useScrollToHashOnLoad();

  return (
    <main className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Services />
      <Catalog />
      <Gallery />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
