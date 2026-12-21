"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import type { ProjectItem, ServiceItem } from "@/lib/types";
import EyePreloader from "./EyePreloader";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import WorkTunnelSection from "./WorkTunnelSection";
import ManifestoSection from "./ManifestoSection";
import ServicesSection from "./ServicesSection";
import PricingSection from "./PricingSection";
import ProcessFaqSection from "./ProcessFaqSection";
import LetsCookSection from "./LetsCookSection";
import FooterSection from "./FooterSection";
import ProjectModal from "./ProjectModal";
import ContactDrawer from "./ContactDrawer";

interface VirgisExperienceProps {
  projects: ProjectItem[];
  services: ServiceItem[];
}

export default function VirgisExperience({ projects, services }: VirgisExperienceProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState<string | undefined>(undefined);
  const [contactBudget, setContactBudget] = useState<string | undefined>(undefined);
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth inertial scrolling on desktop only; mobile keeps native touch inertia
  useEffect(() => {
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch) return;

    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Freeze background Lenis scrolling whenever drawer or modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (contactOpen || Boolean(selectedProject)) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [contactOpen, selectedProject]);

  const handleOpenContact = useCallback((service?: string, budget?: string) => {
    setContactService(service);
    setContactBudget(budget);
    setContactOpen(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <main className={`relative min-h-screen w-full bg-[#f6f6f3] ${!introDone ? "overflow-x-hidden" : ""}`}>
      <EyePreloader onComplete={handleIntroComplete} />
      <Navbar onOpenContact={() => handleOpenContact()} />

      <HeroSection />
      <WorkTunnelSection projects={projects} onSelectProject={setSelectedProject} />
      <ManifestoSection />
      <ServicesSection
        services={services}
        onBookService={(serviceTitle) => handleOpenContact(serviceTitle)}
      />
      <PricingSection
        onSelectPlan={(serviceTitle, budgetRange) => handleOpenContact(serviceTitle, budgetRange)}
      />
      <ProcessFaqSection />
      <LetsCookSection onOpenContact={() => handleOpenContact()} />
      <FooterSection
        services={services}
        projects={projects}
        onOpenContact={() => handleOpenContact()}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(proj) => {
          setSelectedProject(null);
          handleOpenContact(
            proj.category.includes("3D") ? "Three.js & WebGL 3D" : "Web Design & UI/UX",
            "$2.5k – $5k"
          );
        }}
      />

      <ContactDrawer
        open={contactOpen}
        initialService={contactService}
        initialBudget={contactBudget}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}
