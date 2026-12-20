"use client";

import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import type { ProjectItem, ServiceItem } from "@/lib/types";
import EyePreloader from "./EyePreloader";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import WorkTunnelSection from "./WorkTunnelSection";
import ManifestoSection from "./ManifestoSection";
import ServicesSection from "./ServicesSection";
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
  const [introDone, setIntroDone] = useState(false);

  // Smooth inertial scrolling via Lenis (matching luxury studio scroll feel)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.92,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleOpenContact = useCallback((service?: string) => {
    setContactService(service);
    setContactOpen(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <main className={`relative min-h-screen w-full bg-[#f0efec] ${!introDone ? "overflow-x-hidden" : ""}`}>
      <EyePreloader onComplete={handleIntroComplete} />
      <Navbar onOpenContact={() => handleOpenContact()} />

      <HeroSection />
      <WorkTunnelSection projects={projects} onSelectProject={setSelectedProject} />
      <ManifestoSection />
      <ServicesSection
        services={services}
        onBookService={(serviceTitle) => handleOpenContact(serviceTitle)}
      />
      <LetsCookSection onOpenContact={() => handleOpenContact()} />
      <FooterSection services={services} onOpenContact={() => handleOpenContact()} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartSimilar={(proj) => {
          setSelectedProject(null);
          handleOpenContact(proj.category.includes("3D") ? "Three.js & WebGL 3D" : "Web Design & UI/UX");
        }}
      />

      <ContactDrawer
        open={contactOpen}
        initialService={contactService}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}
