"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RevealEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.getElementById("main-content");
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", context => {
      const seen = new WeakSet<Element>();
      function scan() {
        root!.querySelectorAll<HTMLElement>("[data-reveal]").forEach(el => {
          if (seen.has(el)) return;
          seen.add(el);
          context.add(() => {
            gsap.fromTo(el, {opacity:.65,y:16}, {
              opacity:1,y:0,duration:.55,ease:"power2.out",immediateRender:false,
              clearProps:"opacity,transform",
              scrollTrigger:{trigger:el,start:"top 92%",once:true},
            });
          });
        });
      }
      scan();
      const observer = new MutationObserver(scan);
      observer.observe(root,{childList:true,subtree:true});
      return () => observer.disconnect();
    });
    return () => mm.revert();
  },[pathname]);
  return null;
}
