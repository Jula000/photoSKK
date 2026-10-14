import Navigation from "@/app/components/Navigation";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Portfolio from "@/app/components/Portfolio";
import Services from "@/app/components/Services";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
