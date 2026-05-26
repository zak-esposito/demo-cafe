import About from "@/components/sections/About";
import Booking from "@/components/sections/Booking";
import FindUs from "@/components/sections/FindUs";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Menu from "@/components/sections/Menu";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Menu />
      <Booking />
      <FindUs />
      <Footer />
    </>
  );
}
