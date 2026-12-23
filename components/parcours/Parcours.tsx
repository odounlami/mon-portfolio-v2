const experience = [
  { title: "Développeur logiciel", company: "KPS Groupe · Bénin", period: "Depuis décembre 2026", current: true,
    points: ["Développement et maintenance d’un ERP de gestion et de comptabilité.", "Fiabilisation des imports de données, des contrôles de cohérence et des tests automatisés.", "Collaboration avec l’équipe de développement sur les intégrations et la qualité logicielle."] },
  { title: "Développeur full-stack", company: "DeafSync · Bénin", period: "Octobre 2026",
    points: ["Développement d’applications web côté front-end et back-end.", "Intégration de fonctionnalités avec l’équipe technique."] },
  { title: "Designer UX/UI freelance", company: "Mission confidentielle · Royaume-Uni", period: "Depuis janvier 2026",
    points: ["Conception des parcours client et back-office d’une plateforme fintech.", "Prototypes et design system pour faciliter l’intégration."] },
  { title: "Développeur front-end", company: "OBIDON Solutions · Cotonou", period: "Avril à décembre 2025",
    points: ["Interfaces Angular à partir de maquettes Figma.", "Composants réutilisables et modélisation UML."] },
  { title: "Stagiaire en développement web et mobile", company: "SEED-SARL · Houéyihô", period: "Mars à juin 2024",
    points: ["Interfaces React.js, intégration de paiements FedaPay et cartes interactives."] },
];

export default function Parcours() {
  return (
    <section id="parcours" className="portfolio-section section-slate" aria-labelledby="parcours-title">
      <div className="site-container">
        <div className="section-intro"><h2 id="parcours-title">Mon <span className="gradient-text">parcours</span></h2><p>De l’architecture logicielle à la réalisation de produits web.</p></div>
        <div className="journey-grid">
          <div className="journey-experience">
            <h3 className="section-subtitle">Expériences professionnelles</h3>
            <ol className="timeline">
              {experience.map(item => (
                <li key={item.title + item.company} className={item.current ? "timeline-item timeline-current" : "timeline-item"}>
                  <div className="timeline-dot" aria-hidden="true"/>
                  <div className="surface experience-card">
                    <div className="experience-top"><p className="experience-period">{item.period}</p>{item.current && <span className="current-label">Poste actuel</span>}</div>
                    <h4>{item.title}</h4><p className="experience-company">{item.company}</p>
                    <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="journey-education">
            <h3 className="section-subtitle">Formation</h3>
            <article className="surface education-card"><p className="experience-period">2026 · En cours</p><h4>Master 1</h4><p>Études supérieures en informatique</p></article>
            <article className="surface education-card"><p className="experience-period">2021 à 2024</p><h4>Licence en architecture logicielle</h4><p>ESGIS · Cotonou</p></article>
            <a className="button button-secondary" href="/cv-oscar-odounlami.pdf" download>Consulter mon CV complet</a>
          </aside>
        </div>
      </div>
    </section>
  );
}
