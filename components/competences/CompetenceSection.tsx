/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useCallback, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { skillGroups } from "@/data/skills";

export default function CompetenceSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const initialSkillsCount = 7;
  const carouselRef = useRef<HTMLDivElement>(null);
  const lastIndex = useRef(currentIndex);
  // Reserve the longest collapsed category; arrows stay anchored to the first row.
  const maxSlots = Math.max(...skillGroups.map(group => Math.min(group.skills.length, initialSkillsCount) + Number(group.skills.length > initialSkillsCount)));
  useLayoutEffect(() => {
    if (lastIndex.current === currentIndex) return;
    lastIndex.current = currentIndex;
    const panel = carouselRef.current?.querySelector<HTMLElement>('[data-skill-slide][aria-hidden="false"]');
    if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(panel,{opacity:.86},{opacity:1,duration:.22,ease:"power2.out",clearProps:"opacity"});
    },panel);
    return () => ctx.revert();
  },[currentIndex]);
  const toggleCategoryExpansion = (categoryTitle: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryTitle)) next.delete(categoryTitle);
      else next.add(categoryTitle);
      return next;
    });
  };

  // Couleurs
  const getColorClasses = useCallback((color: string) => {
    const colors: { [key: string]: string } = {
      blue: "bg-blue-500/20 text-blue-400",
      green: "bg-green-500/20 text-green-400",
      red: "bg-red-500/20 text-red-400",
      purple: "bg-purple-500/20 text-purple-400",
      yellow: "bg-yellow-500/20 text-yellow-400",
      orange: "bg-orange-500/20 text-orange-400",
      cyan: "bg-cyan-500/20 text-cyan-400",
      pink: "bg-pink-500/20 text-pink-400",
      indigo: "bg-indigo-500/20 text-indigo-400",
      teal: "bg-teal-500/20 text-teal-400",
      slate: "bg-slate-500/20 text-slate-400",
      gray: "bg-gray-500/20 text-gray-400",
    };
    return colors[color] || colors.blue;
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex((index + skillGroups.length) % skillGroups.length);
    setExpandedCategories(new Set());
  }, []);
  const nextSlide = () => goToSlide(currentIndex + 1);
  const prevSlide = () => goToSlide(currentIndex - 1);

  return (
    <section
      className="w-full min-h-screen flex flex-col justify-start items-center bg-[#0F172A] text-white py-20 lg:pt-28 px-4"
      aria-labelledby="skills-title"
    >
      {/* Titre */}
      <div className="w-full max-w-[76rem] mb-10 sm:mb-16">
        <h2
          id="skills-title"
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-center"
        >
          Mes{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
            Compétences
          </span>
        </h2>
      </div>

      {/* Container */}
      <div className="relative w-full max-w-[76rem] px-0 sm:px-14 lg:px-16" data-testid="skills-carousel">
        {/* Flèches */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1 sm:top-[8rem] sm:-translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors duration-200 z-20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50"
          aria-label="Compétences précédentes"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-0 top-1 sm:top-[8rem] sm:-translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors duration-200 z-20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50"
          aria-label="Compétences suivantes"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Carousel */}
        <div
          className="overflow-hidden"
          role="region"
          aria-label="Carrousel de compétences"
          aria-live="polite"
        >
          <div ref={carouselRef} className="grid">
            {/* Invisible sizing grid keeps navigation fixed across collapsed categories. */}
            <div aria-hidden="true" className="invisible pointer-events-none col-start-1 row-start-1 px-1 sm:px-4">
              <div className="skills-category-title mb-8 text-center text-xl sm:text-3xl font-bold">Langages</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                {Array.from({length:maxSlots},(_,index)=><div key={index} className="min-h-[120px] sm:min-h-[140px]"/>)}
              </div>
            </div>
            {skillGroups.map((group, groupIndex) => {
              const isExpanded = expandedCategories.has(group.title);
              const visibleSkills = isExpanded
                ? group.skills
                : group.skills.slice(0, initialSkillsCount);
              const hasMore = group.skills.length > initialSkillsCount;

              return (
                <div
                  key={group.title}
                  className={`w-full min-w-0 col-start-1 row-start-1 px-1 sm:px-4 slide-${groupIndex} ${groupIndex !== currentIndex ? "invisible pointer-events-none" : ""}`}
                  data-skill-slide
                  aria-hidden={groupIndex !== currentIndex}
                  inert={groupIndex !== currentIndex}
                >
                  <h3 className="skills-category-title text-xl sm:text-3xl font-bold mb-8 text-center text-blue-400 px-10 sm:px-0">
                    {group.title}
                  </h3>

                  <div
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
                    role="list"
                    aria-label={`Compétences ${group.title}`}
                  >
                    {visibleSkills.map((skill) => {
                      const colorClass = getColorClasses(skill.color);
                      return (
                        <div
                          key={skill.name}
                          className="skill-card group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-3 sm:p-4 min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center text-center hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
                          role="listitem"
                        >
                          <div
                            className={`w-10 h-10 mb-3 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${colorClass}`}
                            aria-hidden="true"
                          >
                            {skill.iconType === "image" ? (
                              <img src={skill.icon as string} alt="" className="w-5 h-5 object-contain" />
                            ) : (() => {
                              const IconComponent = skill.icon as React.ComponentType<{ className?: string }>;
                              return <IconComponent className="w-5 h-5" />;
                            })()}
                          </div>
                          <p className="text-sm xl:text-base font-medium text-slate-300 group-hover:text-blue-300 transition-colors">
                            {skill.name}
                          </p>
                        </div>
                      );
                    })}

                    {hasMore && (
                      <button
                        onClick={() => toggleCategoryExpansion(group.title)}
                        className="skill-card group relative bg-gradient-to-br from-slate-800/30 to-slate-900/30 backdrop-blur-sm border-2 border-dashed border-slate-600/50 rounded-xl p-3 sm:p-4 min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center text-center hover:border-blue-500/50 hover:bg-slate-800/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50"
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? "Afficher moins de compétences"
                            : `Afficher ${group.skills.length - initialSkillsCount} compétences supplémentaires`
                        }
                      >
                        <div
                          className="w-10 h-10 mb-3 bg-blue-500/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                          aria-hidden="true"
                        >
                          <span className="text-2xl font-light text-blue-400">
                            {isExpanded ? "×" : "+"}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-blue-300 group-hover:text-blue-200 transition-colors">
                          {isExpanded ? "Moins" : `${group.skills.length - initialSkillsCount} de plus`}
                        </p>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Indicateurs */}
      <div className="mt-12 flex flex-col items-center gap-4" data-testid="skills-indicators">
        <div className="flex items-center gap-2">
          {skillGroups.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className="w-6 h-8 flex items-center justify-center rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
              aria-label={`Aller à ${skillGroups[index].title}`}
              aria-current={index === currentIndex ? "true" : "false"}
            >
              <span aria-hidden="true" className={`h-2 rounded-full transition-colors duration-200 ${index === currentIndex ? "w-6 bg-gradient-to-r from-blue-500 to-purple-500" : "w-2 bg-white/30 group-hover:bg-white/50"}`}/>
            </button>
          ))}
        </div>
        <p className="text-sm text-white/40">
          {currentIndex + 1} / {skillGroups.length}
        </p>
      </div>

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}

