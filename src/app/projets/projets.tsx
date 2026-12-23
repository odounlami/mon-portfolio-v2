import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import { PROJECTS, type Project } from "@/libs/projects-data";

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={featured ? "surface project-card project-featured" : "surface project-card"}>
      <Link href={`/projets/${project.id}`} className="project-preview" aria-label={`Découvrir ${project.title}`}>
        <Image src={project.image} alt={`Capture de l’interface de ${project.title}`} fill className="project-image" sizes={featured ? "(max-width: 760px) 100vw, (max-width: 1700px) 50vw, 820px" : "(max-width: 760px) 100vw, (max-width: 1120px) 50vw, (max-width: 1700px) 33vw, 550px"}/>
      </Link>
      <div className="project-content">
        <h3><Link href={`/projets/${project.id}`}>{project.title}</Link></h3>
        <p className="project-role">{project.role}</p>
        <p>{project.description}</p>
        {project.id === 7 && <p className="notice">Accès soumis à l’admission de la bêta.</p>}
        {project.loadingNotice && <p className="notice">{project.loadingNotice}</p>}
        <ul className="tag-list">{project.tech.slice(0,4).map(tech=><li key={tech} className="tag">{tech.trim()}</li>)}</ul>
        <div className="project-actions">
          <Link href={`/projets/${project.id}`} className="button button-primary">Découvrir <ArrowUpRight size={17} aria-hidden="true"/></Link>
          {project.liveUrl && <a className="button button-secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Voir ${project.title} en ligne`}>En ligne <ExternalLink size={16} aria-hidden="true"/></a>}
          {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Code source de ${project.title}`}><GitBranch size={16} aria-hidden="true"/> Code</a>}
        </div>
      </div>
    </article>
  );
}

export default function MesProjets() {
  return (
    <section id="projets" className="portfolio-section" aria-labelledby="projects-title">
      <div className="site-container">
        <div className="section-intro section-intro-row"><div><h2 id="projects-title">Mes <span className="gradient-text">projets</span></h2><p>Applications, expériences interactives et sites que j’ai conçus et développés.</p></div><a className="text-link" href="https://github.com/odounlami" target="_blank" rel="noopener noreferrer">Voir mon GitHub <ArrowUpRight size={17} aria-hidden="true"/></a></div>
        <div className="featured-grid">{PROJECTS.slice(0,2).map(project=><ProjectCard key={project.id} project={project} featured/>)}</div>
        <div className="project-grid">{PROJECTS.slice(2).map(project=><ProjectCard key={project.id} project={project}/>)}</div>
      </div>
    </section>
  );
}
