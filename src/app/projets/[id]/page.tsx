import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { getProjectById, PROJECTS } from "@/libs/projects-data";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() { return PROJECTS.map(project => ({id:String(project.id)})); }
function parseId(value: string) { return /^\d+$/.test(value) ? Number(value) : NaN; }
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const project=getProjectById(parseId((await params).id));
  return project ? {title:project.title,description:project.description,openGraph:{title:project.title,description:project.description,images:[project.image]}} : {title:"Projet introuvable"};
}

export default async function ProjectDetailPage({params}:Props) {
  const project=getProjectById(parseId((await params).id));
  if (!project) notFound();
  return (
    <article className="portfolio-section detail-page">
      <div className="site-container">
        <Link className="text-link detail-back" href="/#projets"><ArrowLeft size={19} aria-hidden="true"/> Retour aux projets</Link>
        <div className="detail-heading">
          <div><p className="eyebrow">{project.role}</p><h1>{project.title}</h1><p className="detail-summary">{project.description}</p></div>
          <div className="button-row">
            {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Voir en ligne <ExternalLink size={18} aria-hidden="true"/></a>}
            {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><GitBranch size={19} aria-hidden="true"/> Code source</a>}
          </div>
        </div>
        <div className="surface detail-image"><Image src={project.image} alt={`Interface de ${project.title}`} fill sizes="(max-width: 1700px) 94vw, 1640px" className="detail-project-image" preload/></div>
        {project.loadingNotice && <p className="notice detail-notice">{project.loadingNotice}</p>}
        {project.id===7 && <p className="notice detail-notice">Le jeu est actuellement en bêta privée. Certaines fonctionnalités nécessitent une admission.</p>}
        <div className="detail-content">
          <section><h2>À propos du projet</h2><p>{project.fullDescription}</p></section>
          <aside className="surface detail-stack"><h2>Technologies</h2><ul className="tag-list">{project.tech.map(tech=><li key={tech} className="tag">{tech.trim()}</li>)}</ul></aside>
          <section><h2>Fonctionnalités principales</h2><ul className="feature-list">{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul></section>
          {project.challenges&&<section><h2>Défis techniques</h2><p>{project.challenges}</p></section>}
        </div>
        {!!project.screenshots?.length&&<section className="detail-gallery"><h2>Captures d’écran</h2><div className="gallery-grid">{project.screenshots.map((src,index)=><div key={src} className="surface gallery-image"><Image src={src} alt={`${project.title}, capture ${index+1}`} fill sizes="(max-width: 760px) 100vw, 50vw" className="detail-project-image"/></div>)}</div></section>}
        <Link className="button button-secondary" href="/#projets"><ArrowLeft size={18} aria-hidden="true"/> Tous les projets</Link>
      </div>
    </article>
  );
}
