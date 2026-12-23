"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const roles = ["Développeur Full-Stack", "Architecte logiciel", "Designer UX/UI"];
// The original blue, five-point stars, placed away from the centered copy.
const stars = [
  [8,13,15,20], [24,12,10,-14], [43,15,13,42], [63,10,12,4],
  [85,18,17,-16], [94,30,12,22], [6,43,10,12], [91,57,14,-20],
  [9,77,15,35], [23,88,11,4], [42,91,10,16], [69,84,15,-12],
  [84,89,11,25], [95,77,10,38],
];

export default function IntroSection() {
  const [role, setRole] = useState(0);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!media.matches && !document.hidden && window.scrollY < window.innerHeight * .8) {
        setRole(index => (index + 1) % roles.length);
      }
    }, 8500);
    return () => window.clearInterval(timer);
  }, []);

  function scrollTo(id: string) {
    return (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      document.getElementById(id)?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      window.history.replaceState(null,"","/");
    };
  }

  return (
    <section className="original-hero relative isolate w-full min-h-svh flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155]" aria-labelledby="hero-title">
      <div className="hero-pattern absolute inset-0 pointer-events-none select-none" aria-hidden="true"/>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{background:"radial-gradient(ellipse 70% 50% at 50% 50%, rgba(56,189,248,0.06) 0%, transparent 70%)"}}/>
      <div className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true" data-testid="hero-stars" key={pulse}>
        {stars.map(([x,y,size,rotation],index)=>(
          <svg key={index} className={`hero-star ${pulse ? "hero-star-pulse" : ""}`} style={{left:`${x}%`,top:`${y}%`,width:size,height:size,transform:`rotate(${rotation}deg)`}} viewBox="0 0 24 24" fill="#38BDF8">
            <path d="M12 2l3 6h6l-4 4 1 6-5-3-5 3 1-6-4-4h6z"/>
          </svg>
        ))}
      </div>
      <div className="original-hero-copy relative z-20 flex flex-col items-center text-center w-full px-5 sm:px-8 md:px-16 py-28 sm:py-32">
        <h1 id="hero-title" className="w-full font-black tracking-tight leading-none mb-4 sm:mb-6">
          <span className="block text-slate-400 text-xs sm:text-sm font-light tracking-[0.3em] uppercase mb-3 sm:mb-4">Je suis</span>
          <button type="button" onClick={()=>setPulse(p=>p+1)} className="hero-name text-sky-400 cursor-pointer select-none leading-[1.05] tracking-tight font-black">ODOUNLAMI OSCAR</button>
        </h1>
        <div className="min-h-7 sm:min-h-8 mb-6 sm:mb-8 flex items-center justify-center">
          <p className="text-sky-300 text-xs sm:text-sm lg:text-base font-semibold tracking-[0.20em] sm:tracking-[0.25em] uppercase">{roles[role]}</p>
        </div>
        <div className="flex items-center gap-3 mb-6 sm:mb-8 w-full max-w-xs sm:max-w-md md:max-w-xl" aria-hidden="true">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-sky-400/40"/>
          <div className="w-1 h-1 rounded-full bg-sky-400/60"/><div className="w-1.5 h-1.5 rounded-full bg-sky-400"/><div className="w-1 h-1 rounded-full bg-sky-400/60"/>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-sky-400/40"/>
        </div>
        <p className="text-slate-400 text-sm sm:text-base md:text-lg 2xl:text-xl leading-relaxed tracking-wide mb-8 sm:mb-10 mx-auto max-w-xs sm:max-w-md md:max-w-xl 2xl:max-w-3xl">
          Développeur spécialisé en <span className="text-slate-200 font-medium">architecture logicielle</span>, je conçois des systèmes web et mobile <span className="text-slate-200 font-medium">robustes, évolutifs</span> et orientés métier. Je travaille actuellement chez <span className="text-slate-200 font-medium">KPS Groupe</span>.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
          <Link href="/#contact" onClick={scrollTo("contact")} className="inline-flex min-h-11 justify-center items-center font-semibold tracking-wide rounded-xl transition-colors duration-300 bg-sky-400 hover:bg-sky-300 text-slate-900 text-sm sm:text-base px-5 sm:px-8 py-3">Me contacter</Link>
          <Link href="/#projets" onClick={scrollTo("projets")} className="inline-flex min-h-11 justify-center items-center font-semibold tracking-wide rounded-xl border-2 border-sky-400 text-sky-400 hover:bg-sky-400/10 transition-colors duration-300 text-sm sm:text-base px-5 sm:px-8 py-3">Mes projets</Link>
        </div>
        <a href="/cv-oscar-odounlami.pdf" download className="mt-4 inline-flex min-h-11 items-center text-sm text-slate-300 hover:text-sky-400 transition-colors underline underline-offset-4">Télécharger mon CV</a>
        <div className="mt-9 sm:mt-12 flex flex-col items-center gap-2" aria-hidden="true">
          <div className="w-px h-10 sm:h-14 bg-gradient-to-b from-sky-400/50 to-transparent"/><div className="w-1.5 h-1.5 rounded-full bg-sky-400/50"/>
        </div>
      </div>
    </section>
  );
}
