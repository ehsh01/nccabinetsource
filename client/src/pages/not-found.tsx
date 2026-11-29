import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page not found | NC Cabinet Source</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <main className="min-h-screen font-sans flex flex-col">
        <Navbar />
        <section className="flex-1 flex items-center justify-center bg-slate-900 pt-36 pb-24 px-4">
          <div className="text-center max-w-xl">
            <p className="text-primary font-semibold uppercase tracking-wide mb-3">404</p>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">Page not found</h1>
            <p className="text-gray-300 text-lg mb-8">
              Sorry, we couldn't find that page. Browse our cabinets or get in touch for a free layout.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-6">Back to home</Button>
              </Link>
              <a href="/#contact">
                <Button variant="outline" className="font-bold px-8 py-6 bg-transparent text-white border-white/40 hover:bg-white/10 hover:text-white">Contact us</Button>
              </a>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
