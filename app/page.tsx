"use client"

import { useState } from "react"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ProjectsSection from "@/components/projects-section"
import ScrollStackSection from "@/components/scroll-stack-section"
import FavoriteQuoteSection from "@/components/favorite-quote-section"
import DomeGallerySection from "@/components/dome-gallery-section"
import LetterboxdReviewsSection from "@/components/letterboxd-reviews-section"
import Footer from "@/components/footer"

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  return (
    <main className="min-h-screen bg-film-dark text-film-cream">
      {/* ===== HERO SECTION ===== */}
      <HeroSection />

      {/* ===== ABOUT SECTION ===== */}
      <AboutSection />

      {/* ===== PORTFOLIO / PROJECTS SECTION ===== */}
      <ProjectsSection 
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
      />

      {/* ===== SCROLL STACK SECTION ===== */}
      <ScrollStackSection />

      {/* ===== FAVORITE QUOTE SECTION ===== */}
      <FavoriteQuoteSection />

      {/* ===== DOME GALLERY SECTION ===== */}
      <DomeGallerySection />

      {/* ===== LETTERBOXD REVIEWS SECTION ===== */}
      <LetterboxdReviewsSection />

      {/* ===== FOOTER ===== */}
      <Footer />
    </main>
  )
}
