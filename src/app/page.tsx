"use client";

import { useState } from "react";
import {
  Hero,
  BentoGrid,
  ProjectCard,
  ProjectModal,
  PageTransition,
  SkillsSection,
  ContactCard,
  LanguageSwitcher
} from "@/components";
import { useI18n } from "@/i18n";

// Project data with images
const projectData = {
  clothing: {
    images: [
      "/projects/marque-alt8k/HomePage.png",
      "/projects/marque-alt8k/affiche.png",
      "/projects/marque-alt8k/Fichier 9.svg",
      "/projects/marque-alt8k/Fichier 10.svg",
    ],
  },
  architecture: {
    images: [
      "/projects/batiment-3d/9a600420-d40a-451a-8d06-8aed49a6f3b2_rw_1920.png",
      "/projects/batiment-3d/d7826fa9-9991-4e38-890e-f983022abbb8_rw_1200.png",
      "/projects/batiment-3d/e7810a56-0735-4861-9c24-b8af339aadfc_rw_1200.png",
    ],
  },
  photography: {
    images: [
      "/projects/couverture-photo/433A9078.JPG",
      "/projects/couverture-photo/433A9411.JPG",
      "/projects/couverture-photo/433A9534.JPG",
      "/projects/couverture-photo/433A9674.JPG",
    ],
  },
  ticketApp: {
    images: [
      "/projects/design-app/25a00736-3ef1-40f4-9f26-d912c3061d27_rw_600.png",
      "/projects/design-app/5785a534-d33e-4ae5-a6b6-2819a551e436_rw_600.png",
      "/projects/design-app/c132746e-1779-4dcb-abc6-5e96a89e6ede_rw_600.png",
      "/projects/design-app/f16d593f-147a-4795-b170-9d2d7fac097d_rw_600.png",
    ],
  },
  magazine: {
    images: [
      "/projects/magazine-italie/014da2e2-7e7e-4d5d-9ad9-2d05b7c36531_rw_1920.png",
      "/projects/magazine-italie/1244cde9-4255-4862-9602-b6d1d4b78491_rw_1920.png",
      "/projects/magazine-italie/159aa1be-d300-4123-b9ae-384c6d718917_rw_1920.png",
      "/projects/magazine-italie/58b7abeb-4c21-4acd-bb99-a5c4168711d8_rw_1920.png",
    ],
  },
};

type ProjectKey = keyof typeof projectData;

interface SelectedProject {
  key: ProjectKey;
  title: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  images: string[];
}

export default function Home() {
  const { t } = useI18n();
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);

  const openProject = (key: ProjectKey, title: string, description: string, detailedDescription: string, tags: string[]) => {
    setSelectedProject({
      key,
      title,
      description,
      detailedDescription,
      tags,
      images: projectData[key].images,
    });
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#09090b]">
        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Hero Section */}
        <Hero />

        {/* Bento Grid Section */}
        <BentoGrid>
          {/* Card A - Large Featured Project (Wide) - Clothing Brand */}
          <ProjectCard
            title={t.projects.clothing.title}
            description={t.projects.clothing.description}
            tags={[t.tags.marketing, t.tags.uiux, t.tags.prototyping]}
            variant="large"
            images={projectData.clothing.images}
            onClick={() => openProject(
              "clothing",
              t.projects.clothing.title,
              t.projects.clothing.description,
              t.projects.clothing.detailedDescription,
              [t.tags.marketing, t.tags.uiux, t.tags.prototyping]
            )}
          />

          {/* Card B - Tall Project (Vertical) - Mobile App Design */}
          <ProjectCard
            title={t.projects.ticketApp.title}
            description={t.projects.ticketApp.description}
            tags={[t.tags.uiux, t.tags.mobileDesign]}
            variant="tall"
            images={projectData.ticketApp.images}
            onClick={() => openProject(
              "ticketApp",
              t.projects.ticketApp.title,
              t.projects.ticketApp.description,
              t.projects.ticketApp.detailedDescription,
              [t.tags.uiux, t.tags.mobileDesign]
            )}
          />

          {/* Card C - Medium Project - Photography */}
          <ProjectCard
            title={t.projects.photography.title}
            description={t.projects.photography.description}
            tags={[t.tags.photography, t.tags.creativeDirection]}
            variant="medium"
            images={projectData.photography.images}
            onClick={() => openProject(
              "photography",
              t.projects.photography.title,
              t.projects.photography.description,
              t.projects.photography.detailedDescription,
              [t.tags.photography, t.tags.creativeDirection]
            )}
          />

          {/* Card D - Medium Project - Architecture 3D */}
          <ProjectCard
            title={t.projects.architecture.title}
            description={t.projects.architecture.description}
            tags={[t.tags.blender, t.tags.rendering, t.tags.architecture]}
            variant="medium"
            images={projectData.architecture.images}
            onClick={() => openProject(
              "architecture",
              t.projects.architecture.title,
              t.projects.architecture.description,
              t.projects.architecture.detailedDescription,
              [t.tags.blender, t.tags.rendering, t.tags.architecture]
            )}
          />

          {/* Card E - Medium Project - Magazine Italie */}
          <ProjectCard
            title={t.projects.magazine.title}
            description={t.projects.magazine.description}
            tags={[t.tags.graphicDesign, t.tags.editorial, t.tags.photography]}
            variant="medium"
            images={projectData.magazine.images}
            onClick={() => openProject(
              "magazine",
              t.projects.magazine.title,
              t.projects.magazine.description,
              t.projects.magazine.detailedDescription,
              [t.tags.graphicDesign, t.tags.editorial, t.tags.photography]
            )}
          />

          {/* Skills Section */}
          <SkillsSection />

          {/* Contact Card */}
          <ContactCard />
        </BentoGrid>

        {/* Project Modal */}
        {selectedProject && (
          <ProjectModal
            isOpen={!!selectedProject}
            onClose={closeProject}
            title={selectedProject.title}
            description={selectedProject.description}
            detailedDescription={selectedProject.detailedDescription}
            images={selectedProject.images}
            tags={selectedProject.tags}
          />
        )}
      </main>
    </PageTransition>
  );
}
