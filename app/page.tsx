import AgeGate from "@/components/AgeGate";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Collage from "@/components/Collage";
import Packages from "@/components/Packages";
import Steps from "@/components/Steps";
import House from "@/components/House";
import Join from "@/components/Join";
import Faq from "@/components/Faq";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AgeGate />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Collage />
        <Packages />
        <Steps />
        <House />
        <Join />
        <Faq />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
