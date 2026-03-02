
import Image from "next/image";
import Navbar from "@/components/navbar";
import Hero from "@/components/Hero/Hero";
import AboutSection from "@/components/AboutSection";




export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* Grey section below Hero */}
      <AboutSection />
    </>
  );
}
