import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";

export default function IntroSection() {
  return (
    <section id="intro" className="hero" aria-labelledby="hero-title">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <p className="hero-location"><MapPin size={17} aria-hidden="true" /> Cotonou, Bénin</p>
          <h1 id="hero-title">Oscar<br/><span className="accent-text">Odounlami.</span></h1>
          <p className="hero-role">Développeur full-stack <span aria-hidden="true">·</span> Designer UX/UI</p>
          <p className="hero-description">Je conçois et développe des applications web, de l’architecture logicielle à l’interface. Aujourd’hui, je travaille au sein de l’équipe développement de KPS Groupe.</p>
          <div className="button-row hero-actions">
            <a className="button button-primary" href="#projets">Découvrir mes projets <ArrowDown size={19} aria-hidden="true"/></a>
            <a className="button button-secondary" href="/cv-oscar-odounlami.pdf" download>Télécharger mon CV <Download size={19} aria-hidden="true"/></a>
          </div>
          <div className="hero-links">
            <a href="https://github.com/odounlami" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true"/></a>
            <a href="https://www.linkedin.com/in/oscar-odounlami-5a6904348/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true"/></a>
          </div>
        </div>
        <Link href="/projets/7" className="hero-project surface" aria-label="Découvrir IPPON, mon quiz compétitif">
          <div className="hero-project-image">
            <Image src="/assets/images/ippon.jpg" alt="Interface d’accueil d’IPPON, quiz compétitif" fill sizes="(max-width: 900px) 100vw, (max-width: 1700px) 43vw, 740px" preload className="project-image"/>
          </div>
          <div className="hero-project-footer">
            <div><p className="eyebrow">Projet à découvrir</p><strong>IPPON</strong><p>Jeu compétitif en temps réel</p></div>
            <span className="icon-link"><ArrowUpRight size={24} aria-hidden="true"/></span>
          </div>
        </Link>
      </div>
    </section>
  );
}
