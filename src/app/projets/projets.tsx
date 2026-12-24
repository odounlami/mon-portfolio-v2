"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Project, PROJECTS } from "@/libs/projects-data";
import { PROJECT_PAGE_SIZE, nextProjectLimit } from "@/libs/project-pagination";




// =========================
// PROJECT CARD
// =========================

function ProjectCard({ project }: { project: Project }) {
  const linkBtnClass =
    "inline-flex min-h-[44px] min-w-[44px] flex-1 sm:flex-none items-center justify-center px-4 py-3 sm:py-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-[0.98]";

  return (
    <article data-reveal data-project-card
      className="relative group bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-slate-700/50 hover:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />

        {/* Overlay sombre fixe */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent pointer-events-none" />

        {/* Overlay liens — desktop / focus (hover) */}
        <div className="project-hover-actions absolute inset-0 hidden lg:flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBtnClass} bg-purple-600 hover:bg-purple-700 text-white`}
              aria-label={`Voir ${project.title} en live`}
            >
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBtnClass} bg-slate-700 hover:bg-slate-600 text-white`}
              aria-label={`Code source de ${project.title}`}
            >
              Code
            </a>
          )}
        </div>
      </div>

      {/* Liens tactiles — mobile (toujours visibles, pas de hover) */}
      <div className="lg:hidden flex flex-wrap gap-2 p-3 sm:p-4 bg-slate-900/90 border-t border-slate-700/60">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBtnClass} bg-purple-600 hover:bg-purple-700 text-white`}
            aria-label={`Voir ${project.title} en live`}
          >
            Live
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBtnClass} bg-slate-700 hover:bg-slate-600 text-white`}
            aria-label={`Code source de ${project.title}`}
          >
            Code
          </a>
        )}
        <Link
          href={`/projets/${project.id}`}
          className={`${linkBtnClass} bg-purple-600/80 hover:bg-purple-600 text-white border border-purple-500/40`}
          aria-label={`Voir les détails de ${project.title}`}
        >
          Détails
        </Link>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6 space-y-4">
        <h3 tabIndex={-1} className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-slate-300 text-sm xl:text-base leading-relaxed">{project.description}</p>
        {project.loadingNotice && (
          <p className="text-amber-200/90 text-xs leading-relaxed" role="note">
            ⓘ Le serveur peut prendre 1 à 1 min 30 à démarrer au premier accès (hébergement gratuit).
          </p>
        )}

        {/* Techs + Détails button */}
        <div className="flex flex-col xl:flex-row xl:items-center gap-3">
          {/* Techs (max 3) */}
          <div className="flex items-center gap-2 flex-wrap flex-1 min-w-0">
            {project.tech.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-purple-500/10 text-purple-300 text-xs font-medium rounded-full border border-purple-500/20 whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="px-3 py-1.5 bg-purple-500/10 text-purple-300 text-xs font-medium rounded-full border border-purple-500/20 whitespace-nowrap">
                +{project.tech.length - 3}
              </span>
            )}
          </div>

          {/* Détails — desktop / tablette */}
          <Link
            href={`/projets/${project.id}`}
            className="hidden lg:inline-flex flex-shrink-0 min-h-[44px] items-center justify-center px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-800 whitespace-nowrap"
            aria-label={`Voir les détails de ${project.title}`}
          >
            Détails
          </Link>
        </div>
      </div>
    </article>
  );
}

// =========================
// MAIN SECTION
// =========================

export default function MesProjets() {
  const [visibleCount,setVisibleCount] = useState(PROJECT_PAGE_SIZE);
  const gridRef = useRef<HTMLDivElement>(null);
  const focusIndex = useRef<number | null>(null);
  const hasMore = visibleCount < PROJECTS.length;
  const visibleProjects = PROJECTS.slice(0,visibleCount);
  function showMore() {
    focusIndex.current=visibleCount;
    setVisibleCount(count=>nextProjectLimit(count,PROJECTS.length));
  }
  useEffect(()=>{
    if (focusIndex.current===null) return;
    const card = gridRef.current?.querySelectorAll<HTMLElement>("[data-project-card]")[focusIndex.current];
    card?.querySelector("h3")?.focus({preventScroll:true});
    focusIndex.current=null;
  },[visibleCount]);
  return (
    <section className="relative min-h-screen scroll-mt-20 md:scroll-mt-24 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[94rem] mx-auto">
        {/* Header */}
        <header data-reveal className="text-center mb-10 sm:mb-14 md:mb-16 px-1">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 sm:mb-4">
            Mes{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Projets
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Découvrez une sélection de mes réalisations récentes
          </p>
        </header>

        {/* Projects Grid */}
        <div ref={gridRef} id="project-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {hasMore && <div className="mt-10 sm:mt-12 flex justify-center">
          <button type="button" aria-controls="project-grid" onClick={showMore} className="inline-flex min-h-12 items-center justify-center px-7 py-3 rounded-lg border border-purple-500/60 bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900">Voir plus</button>
        </div>}
        <p className="sr-only" aria-live="polite">{visibleProjects.length} projets affichés sur {PROJECTS.length}</p>
      </div>
    </section>
  );
}
