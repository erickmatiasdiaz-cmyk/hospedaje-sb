import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Rooms from "@/components/Rooms";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import LocalSEO from "@/components/LocalSEO";

export default function Home() {
  return (
    <main>
      <LocalSEO />

      <Navbar />

      <Hero />

      <Services />

      <Rooms />

      <Gallery />

      <Location />

      <CTA />

      <Footer />

      <WhatsappFloat />

    </main>
  );
}