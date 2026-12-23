import { skillGroups } from "@/data/skills";

export default function CompetenceSection() {
  return (
    <section id="competences" className="portfolio-section" aria-labelledby="skills-title">
      <div className="site-container">
        <div className="section-intro"><h2 id="skills-title">Mes <span className="gradient-text">compétences</span></h2><p>Les technologies que j’utilise pour concevoir, développer et maintenir mes applications.</p></div>
        <div className="skills-grid">
          {skillGroups.map(group => <article key={group.title} className="surface skill-card">
            <div className="skill-heading"><span className="skill-icon"><group.icon size={24} aria-hidden="true"/></span><h3>{group.title}</h3></div>
            <ul className="tag-list">{group.skills.map(skill => <li className="tag" key={skill}>{skill}</li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
  );
}
