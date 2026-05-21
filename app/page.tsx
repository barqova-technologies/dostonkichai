import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Ambience from "@/components/Ambience";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative overflow-x-hidden bg-cream">
      <Nav />
      <Hero />
      <About />
      <Menu />
      <Ambience />
      <Location />
      <Footer />
    </main>
  );
}
