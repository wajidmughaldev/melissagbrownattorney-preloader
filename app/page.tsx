"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import Testimonials from "@/components/testimonials"
import Consultation from "@/components/consultation"
import Footer from "@/components/footer"
import LocalPreloader from "../components/LocalPreloader";

export default function Home() {
    const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Show only for the initial load of THIS page
    const onLoad = () => setHidden(true);

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    
    <main className="overflow-hidden">
       <LocalPreloader />

      <Header isScrolled={isScrolled} />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Consultation />
      <Footer />
    </main>
  )
}
