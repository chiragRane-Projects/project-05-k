import React from "react";
import SplashScreen from "@/components/common/SplashScreen";
import Navbar from "@/components/common/Navbar";
import Hero from "@/components/landingPage/Hero";
import Marquee from "@/components/landingPage/Marquee";
import BeforeAfterSlider from "@/components/landingPage/BeforeAfterSlider";
import FeaturedWorks from "@/components/landingPage/FeaturedWorks";
import Services from "@/components/landingPage/Services";
import VideoShowcase from "@/components/landingPage/VideoShowcase";
import About from "@/components/landingPage/AboutUs";
import Philosophy from "@/components/landingPage/Philosophy";
import FAQ from "@/components/landingPage/FAQ";
import Contact from "@/components/landingPage/Contact";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <Navbar />
      <Hero />
      <Marquee />
      <BeforeAfterSlider />
      <FeaturedWorks />
      <Services />
      <VideoShowcase />
      <About />
      <Philosophy />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}
