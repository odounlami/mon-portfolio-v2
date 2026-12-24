"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Link from "next/link";
import { EMPTY_CONSTELLATION, generateConstellation, starFallDistance } from "@/libs/hero-constellation";

gsap.registerPlugin(SplitText);

const roles = ["Développeur Full-Stack", "Architecte logiciel", "Designer UX/UI"];
export default function IntroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);
  const nameRef = useRef<HTMLButtonElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);
  const [constellation, setConstellation] = useState(EMPTY_CONSTELLATION);
  useEffect(() => {
    const hero = heroRef.current;
    const lines = linesRef.current;
    const starLayer = starsRef.current;
    const name = nameRef.current;
    const copy = copyRef.current;
    const ctas = ctasRef.current;
    if (!hero || !lines || !starLayer || !name || !copy || !ctas) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let idleTimer: ReturnType<typeof setTimeout> | undefined;
      let visible = false;
      let connected = false;
      let lastScrollY = window.scrollY;
      const split = new SplitText(name, { type: "chars", aria: "none" });
      gsap.timeline({ defaults: { ease: "power2.out" } })
        .fromTo(split.chars, { opacity: .45, y: 13 }, {opacity:1,y:0,duration:.55,stagger:.024,clearProps:"opacity,transform"})
        .fromTo(copy, {opacity:.65,y:9}, {opacity:1,y:0,duration:.45,clearProps:"opacity,transform"}, "-=.25")
        .fromTo(ctas, {opacity:.65,y:9}, {opacity:1,y:0,duration:.45,clearProps:"opacity,transform"}, "-=.25");

      const layers = [lines, starLayer];
      gsap.set(layers, { opacity: 0 });
      const disconnect = (immediate = false, falling = false) => {
        if (idleTimer) clearTimeout(idleTimer);
        if (immediate) {
          gsap.killTweensOf(layers);
          gsap.set(layers, {opacity:0});
          gsap.set(starLayer,{y:0});
        } else if (connected && falling) {
          // Unlink first, then a single short gravity-like exit contained inside the hero.
          gsap.to(lines,{opacity:0,duration:.16,overwrite:true});
          gsap.to(starLayer,{y:starFallDistance(hero.getBoundingClientRect().width),opacity:0,duration:.55,ease:"power2.out",overwrite:true});
        } else if (connected) {
          gsap.to(layers, {opacity:0,duration:.25,overwrite:true});
        }
        connected = false;
      };
      const schedule = (immediate = false, falling = false) => {
        disconnect(immediate, falling);
        if (!visible || document.hidden) return;
        idleTimer = setTimeout(() => {
          const bounds = hero.getBoundingClientRect();
          const protectedElements = Array.from(hero.querySelectorAll<HTMLElement>("[data-star-safe]"));
          const rects = protectedElements.map(el => el.getBoundingClientRect());
          const padding = bounds.width < 768 ? 20 : 30;
          const protectedRect = {
            left: Math.min(...rects.map(rect => rect.left)) - bounds.left - padding,
            top: Math.min(...rects.map(rect => rect.top)) - bounds.top - padding,
            right: Math.max(...rects.map(rect => rect.right)) - bounds.left + padding,
            bottom: Math.max(...rects.map(rect => rect.bottom)) - bounds.top + padding,
          };
          setConstellation(generateConstellation(bounds.width,bounds.height,protectedRect));
          gsap.set(starLayer,{y:0});
          connected = true;
          gsap.to(layers, {opacity:1,duration:.8,ease:"sine.inOut",overwrite:true});
        }, 3000);
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= .35;
        schedule(!visible);
      }, {threshold:.35});
      observer.observe(hero);
      const onActivity = (event: PointerEvent) => {
        // A touch drag should reach the scroll-away animation, not the pointer fade.
        if (event.pointerType !== "touch") schedule();
      };
      const onScroll = () => {
        const y = window.scrollY;
        const falling = y > lastScrollY;
        lastScrollY = y;
        schedule(false, falling);
      };
      const onVisibility = () => schedule(document.hidden);
      const onResize = () => schedule(true);
      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(hero);
      hero.addEventListener("pointermove", onActivity, {passive:true});
      hero.addEventListener("pointerdown", onActivity, {passive:true});
      window.addEventListener("scroll", onScroll, {passive:true});
      window.addEventListener("resize", onResize, {passive:true});
      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        if (idleTimer) clearTimeout(idleTimer);
        gsap.killTweensOf(layers);
        observer.disconnect();
        resizeObserver.disconnect();
        hero.removeEventListener("pointermove", onActivity);
        hero.removeEventListener("pointerdown", onActivity);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVisibility);
        split.revert();
      };
    });

    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const handlers = Array.from(ctas.querySelectorAll<HTMLAnchorElement>("a[data-magnetic]")).map(button => {
        const move = (event: PointerEvent) => {
          const rect = button.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width/2)*.28;
          const y = (event.clientY - rect.top - rect.height/2)*.28;
          gsap.to(button,{x,y,duration:.3,ease:"power2.out",overwrite:true});
        };
        const leave = () => gsap.to(button,{x:0,y:0,duration:.5,ease:"elastic.out(1,0.4)",overwrite:true});
        button.addEventListener("pointermove",move);
        button.addEventListener("pointerleave",leave);
        button.addEventListener("blur",leave);
        return {button,move,leave};
      });
      return () => handlers.forEach(({button,move,leave}) => {
        button.removeEventListener("pointermove",move);
        button.removeEventListener("pointerleave",leave);
        button.removeEventListener("blur",leave);
        gsap.killTweensOf(button);
        gsap.set(button,{clearProps:"transform"});
      });
    });
    const stars = burstRef.current;
    return () => {
      mm.revert();
      if (stars) {
        gsap.killTweensOf(stars.querySelectorAll(".hero-star, .hero-burst"));
        stars.querySelectorAll(".hero-burst").forEach(node => node.remove());
      }
    };
  }, []);

  function pulseStars() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = burstRef.current;
    const name = nameRef.current;
    if (!container || !name) return;
    const bounds = container.getBoundingClientRect();
    const nameBounds = name.getBoundingClientRect();
    const x = nameBounds.left + nameBounds.width/2 - bounds.left;
    const y = nameBounds.top + nameBounds.height/2 - bounds.top;
    // A short burst from the lettering, as in the original hero.
    container.querySelectorAll(".hero-burst").forEach(node => { gsap.killTweensOf(node); node.remove(); });
    Array.from({length:10}, (_,i) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg","svg");
      node.setAttribute("viewBox","0 0 24 24");
      node.setAttribute("fill","#38BDF8");
      node.setAttribute("class","hero-burst");
      node.style.cssText = `position:absolute;left:${x-7}px;top:${y-7}px;width:14px;height:14px;`;
      const path = document.createElementNS("http://www.w3.org/2000/svg","path");
      path.setAttribute("d","M12 2l3 6h6l-4 4 1 6-5-3-5 3 1-6-4-4h6z");
      node.appendChild(path);
      container.appendChild(node);
      const angle = i * Math.PI * 2 / 10;
      gsap.to(node, {x:Math.cos(angle)*110,y:Math.sin(angle)*95,rotation:160,opacity:0,duration:.8,ease:"power2.out",onComplete:()=>node.remove()});
      return node;
    });
  }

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
    <section ref={heroRef} className="original-hero relative isolate w-full min-h-svh flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155]" aria-labelledby="hero-title">
      <div className="hero-pattern absolute inset-0 pointer-events-none select-none" aria-hidden="true"/>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{background:"radial-gradient(ellipse 70% 50% at 50% 50%, rgba(56,189,248,0.06) 0%, transparent 70%)"}}/>
      <svg ref={linesRef} className="hero-connections absolute inset-0 z-10 w-full h-full pointer-events-none" aria-hidden="true" data-testid="hero-connections" viewBox={`0 0 ${constellation.width} ${constellation.height}`} preserveAspectRatio="none">
        {constellation.links.map(([a,b]) => {
          const start = constellation.stars[a], end = constellation.stars[b];
          const distance = Math.hypot(start.x-end.x,start.y-end.y);
          return <line key={`${a}-${b}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#38bdf8" strokeOpacity={.15+.4*(1-distance/180)} strokeWidth="1" vectorEffect="non-scaling-stroke"/>;
        })}
      </svg>
      <div ref={starsRef} className="hero-star-layer absolute inset-0 z-10 pointer-events-none" aria-hidden="true" data-testid="hero-stars">
        {constellation.stars.map(({x,y,size,rotation},index)=>(
          <svg key={index} className="hero-star" style={{left:x,top:y,width:size,height:size,transform:`translate(-50%, -50%) rotate(${rotation}deg)`}} viewBox="0 0 24 24" fill="#38BDF8">
            <path d="M12 2l3 6h6l-4 4 1 6-5-3-5 3 1-6-4-4h6z"/>
          </svg>
        ))}
      </div>
      <div ref={burstRef} className="absolute inset-0 z-10 pointer-events-none" aria-hidden="true"/>
      <div className="original-hero-copy relative z-20 flex flex-col items-center text-center w-full px-5 sm:px-8 md:px-16 py-20 sm:py-28 md:py-32">
        <h1 id="hero-title" className="w-full font-black tracking-tight leading-none mb-4 sm:mb-6">
          <span data-star-safe className="table mx-auto text-slate-400 text-xs sm:text-sm font-light tracking-[0.3em] uppercase mb-3 sm:mb-4">Je suis</span>
          <button data-star-safe ref={nameRef} aria-label="ODOUNLAMI OSCAR" type="button" onClick={pulseStars} className="hero-name text-sky-400 cursor-pointer select-none leading-[1.05] tracking-tight font-black">ODOUNLAMI OSCAR</button>
        </h1>
        <div className="min-h-7 sm:min-h-8 mb-6 sm:mb-8 flex items-center justify-center">
          <p data-star-safe className="text-sky-300 text-xs sm:text-sm lg:text-base font-semibold tracking-[0.20em] sm:tracking-[0.25em] uppercase">{roles[role]}</p>
        </div>
        <div data-star-safe className="flex items-center gap-3 mb-6 sm:mb-8 w-full max-w-xs sm:max-w-md md:max-w-xl" aria-hidden="true">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-sky-400/40"/>
          <div className="w-1 h-1 rounded-full bg-sky-400/60"/><div className="w-1.5 h-1.5 rounded-full bg-sky-400"/><div className="w-1 h-1 rounded-full bg-sky-400/60"/>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-sky-400/40"/>
        </div>
        <p data-star-safe ref={copyRef} className="text-slate-400 text-sm sm:text-base md:text-lg 2xl:text-xl leading-relaxed tracking-wide mb-6 sm:mb-10 mx-auto max-w-xs sm:max-w-md md:max-w-xl 2xl:max-w-3xl">
          Développeur spécialisé en <span className="text-slate-200 font-medium">architecture logicielle</span>, je conçois des systèmes web et mobile <span className="text-slate-200 font-medium">robustes, évolutifs</span> et orientés métier. Je travaille actuellement chez <span className="text-slate-200 font-medium">KPS Groupe</span>.
        </p>
        <div ref={ctasRef} className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full">
          <Link data-star-safe data-magnetic href="/#contact" onClick={scrollTo("contact")} className="inline-flex min-h-11 justify-center items-center font-semibold tracking-wide rounded-xl transition-colors duration-300 bg-sky-400 hover:bg-sky-300 hover:shadow-[0_0_28px_rgba(56,189,248,0.4)] text-slate-900 text-sm sm:text-base px-5 sm:px-8 py-3">Me contacter</Link>
          <Link data-star-safe data-magnetic href="/#projets" onClick={scrollTo("projets")} className="inline-flex min-h-11 justify-center items-center font-semibold tracking-wide rounded-xl border-2 border-sky-400 text-sky-400 hover:bg-sky-400/10 hover:shadow-[0_0_24px_rgba(56,189,248,0.18)] transition-colors duration-300 text-sm sm:text-base px-5 sm:px-8 py-3">Mes projets</Link>
        </div>
        <a data-star-safe href="/cv-oscar-odounlami.pdf" download className="mt-4 inline-flex min-h-11 items-center text-sm text-slate-300 hover:text-sky-400 transition-colors underline underline-offset-4">Télécharger mon CV</a>
        <div data-star-safe className="mt-6 sm:mt-12 flex flex-col items-center gap-2" aria-hidden="true">
          <div className="w-px h-10 sm:h-14 bg-gradient-to-b from-sky-400/50 to-transparent"/><div className="w-1.5 h-1.5 rounded-full bg-sky-400/50"/>
        </div>
      </div>
    </section>
  );
}

