"use client";

const parcours = [
  {
    type: "formation" as const,
    titre: "Licence en Architecture Logicielle",
    lieu: "ESGIS · Cotonou",
    periode: "2021 – 2024",
    points: [
      "Conception et modélisation de systèmes logiciels complexes",
      "Algorithmique avancée, UML, Merise",
      "Gestion de projets Agile",
    ],
    actuel: false,
  },
  {
    type: "experience" as const,
    titre: "Stagiaire Dev Web & Mobile",
    lieu: "SEED-SARL · Houéyihô",
    periode: "mars – juin 2024",
    points: [
      "Interfaces React.js orientées ergonomie",
      "API REST avec Laravel",
      "Intégration FedaPay & cartes interactives",
    ],
    actuel: false,
  },
  {
    type: "experience" as const,
    titre: "Développeur Front-end freelance",
    lieu: "Obidon Solutions · Cotonou",
    periode: "avr. 2025 – déc. 2025",
    points: [
      "Intégration pixel-perfect depuis maquettes Figma",
      "Composants génériques réutilisables (inputs, cards, formulaires)",
      "Modélisation UML fonctionnelle et technique",
    ],
    actuel: false,
  },
  {
    type: "experience" as const,
    titre: "Designer UI-UX freelance",
    lieu: "Mission confidentielle · Royaume-Uni",
    periode: "depuis janvier 2026",
    points: [
      "Recherche et cadrage produit pour une plateforme innovante",
      "Propositions de solutions UX à partir de problématiques utilisateurs",
      "Détails sous confidentialité (NDA)",
    ],
    actuel: true,
  },
  {
    type: "experience" as const,
    titre: "Développeur Full-Stack",
    lieu: "DeafSync · Bénin",
    periode: "octobre 2026",
    points: ["Développement d’applications web côté front-end et back-end", "Intégration de fonctionnalités avec l’équipe technique"],
    actuel: false,
  },
  {
    type: "experience" as const,
    titre: "Développeur logiciel",
    lieu: "KPS Groupe · Bénin",
    periode: "depuis décembre 2026",
    points: ["Développement et maintenance d’un ERP de gestion et de comptabilité", "Fiabilisation des imports, contrôles de cohérence et tests automatisés", "Collaboration sur les intégrations et la qualité logicielle"],
    actuel: true,
  },
];

// Current roles first, then past experiences and training in reverse chronology.
const orderedParcours = [...parcours].reverse().sort((a,b) => Number(b.actuel)-Number(a.actuel));

export default function Parcours() {
  return (
    <section
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"
      aria-labelledby="parcours-heading"
    >
      <div className="max-w-[78rem] mx-auto">

        {/* Header — même style que Projets */}
        <div data-reveal className="text-center mb-10 sm:mb-14 md:mb-16 px-1">
          <h2
            id="parcours-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 sm:mb-4"
          >
            Mon{" "}
            <span
              className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"

            >
              Parcours
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            De l&apos;architecture logicielle au code qui dure, quelqu&apos;un qui pense
            les fondations avant de poser le premier composant.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Ligne verticale mobile — gauche fixe */}
          <div
            className="absolute md:hidden top-0 bottom-0 left-4 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--color-accent) 10%, #818cf8 90%, transparent)",
            }}
            aria-hidden="true"
          />

          {/* Ligne verticale desktop — centre */}
          <div
            className="absolute hidden md:block top-0 bottom-0 left-1/2 w-px -translate-x-1/2"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--color-accent) 15%, #818cf8 85%, transparent)",
            }}
            aria-hidden="true"
          />

          <div className="space-y-6 sm:space-y-8 md:space-y-16">
            {orderedParcours.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  className="relative" data-testid="timeline-item" data-reveal
                >
                  {/* ── MOBILE : colonne simple avec ligne à gauche ── */}
                  <div className="flex md:hidden items-start gap-4 pl-10">
                    {/* Point */}
                    <div
                      className="absolute left-[0.65rem] top-4 w-3.5 h-3.5 rounded-full border-2 z-10 flex-shrink-0"
                      style={{
                        backgroundColor: item.actuel ? "var(--color-accent)" : "#1e293b",
                        borderColor: item.actuel ? "var(--color-accent)" : "#475569",
                        boxShadow: item.actuel ? "0 0 10px rgba(56,189,248,0.6)" : "none",
                      }}
                    />
                    <CardMobile item={item} />
                  </div>

                  {/* ── DESKTOP : alternance gauche/droite ── */}
                  <div className="hidden md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-8 lg:gap-10">
                    {isLeft ? <CardDesktop item={item} align="right" /> : <div />}
                    <Dot item={item} />
                    {!isLeft ? <CardDesktop item={item} align="left" /> : <div />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Card Mobile (toujours left-aligned, taille confortable) ───

function CardMobile({ item }: { item: (typeof parcours)[number] }) {
  return (
    <div
      className="w-full rounded-xl p-5 border transition-all duration-300"
      style={{
        background: "rgba(30,41,59,0.55)",
        backdropFilter: "blur(10px)",
        borderColor: item.actuel ? "rgba(56,189,248,0.4)" : "rgba(100,116,139,0.2)",
      }}
    >
      {/* Badges */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span
          className="text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded"
          style={{
            color: item.type === "formation" ? "#818cf8" : "var(--color-accent)",
            backgroundColor:
              item.type === "formation"
                ? "rgba(129,140,248,0.12)"
                : "rgba(56,189,248,0.1)",
          }}
        >
          {item.type === "formation" ? "Formation" : "Expérience"}
        </span>
        {item.actuel && (
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "var(--color-accent)", color: "#0f172a" }}
          >
            Actuel
          </span>
        )}
      </div>

      {/* Titre */}
      <h3 className="text-base sm:text-lg font-bold text-white mb-1 leading-snug">
        {item.titre}
      </h3>

      {/* Lieu · Période */}
      <p
        className="text-sm mb-4"
        style={{ color: "var(--color-accent)", opacity: 0.75 }}
      >
        {item.lieu} · {item.periode}
      </p>

      {/* Points */}
      <ul className="space-y-2">
        {item.points.map((point, j) => (
          <li
            key={j}
            className="flex items-start gap-2.5 text-sm lg:text-base leading-relaxed"
            style={{ color: "#94a3b8" }}
          >
            <span
              className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{
                backgroundColor:
                  item.type === "formation" ? "#818cf8" : "var(--color-accent)",
              }}
              aria-hidden="true"
            />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Card Desktop (alignement alterné) ───

type CardDesktopProps = {
  item: (typeof parcours)[number];
  align: "left" | "right";
};

function CardDesktop({ item, align }: CardDesktopProps) {
  return (
    <div className={`w-full ${align === "right" ? "text-right" : "text-left"}`}>
      <div
        className="inline-block w-full rounded-xl p-6 border transition-all duration-300 cursor-default"
        style={{
          background: "rgba(30,41,59,0.45)",
          backdropFilter: "blur(10px)",
          borderColor: item.actuel ? "rgba(56,189,248,0.4)" : "rgba(100,116,139,0.2)",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = "rgba(56,189,248,0.55)";
          el.style.boxShadow = "0 8px 32px rgba(56,189,248,0.09)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.borderColor = item.actuel
            ? "rgba(56,189,248,0.4)"
            : "rgba(100,116,139,0.2)";
          el.style.boxShadow = "none";
        }}
      >
        {/* Badges */}
        <div
          className={`flex items-center gap-2 mb-3 flex-wrap ${
            align === "right" ? "justify-end" : "justify-start"
          }`}
        >
          <span
            className="text-xs font-semibold uppercase tracking-widest px-2.5 py-1 rounded"
            style={{
              color: item.type === "formation" ? "#818cf8" : "var(--color-accent)",
              backgroundColor:
                item.type === "formation"
                  ? "rgba(129,140,248,0.12)"
                  : "rgba(56,189,248,0.1)",
            }}
          >
            {item.type === "formation" ? "Formation" : "Expérience"}
          </span>
          {item.actuel && (
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "var(--color-accent)", color: "#0f172a" }}
            >
              Actuel
            </span>
          )}
        </div>

        {/* Titre */}
        <h3 className="text-lg lg:text-xl font-bold text-white mb-1 leading-snug">{item.titre}</h3>

        {/* Lieu · Période */}
        <p className="text-sm mb-4" style={{ color: "var(--color-accent)", opacity: 0.75 }}>
          {item.lieu} · {item.periode}
        </p>

        {/* Points */}
        <ul className="space-y-2">
          {item.points.map((point, j) => (
            <li
              key={j}
              className={`flex items-start gap-2.5 text-sm lg:text-base leading-relaxed ${
                align === "right" ? "flex-row-reverse" : "flex-row"
              }`}
              style={{ color: "#94a3b8" }}
            >
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{
                  backgroundColor:
                    item.type === "formation" ? "#818cf8" : "var(--color-accent)",
                }}
                aria-hidden="true"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Dot desktop ───

function Dot({ item }: { item: (typeof parcours)[number] }) {
  return (
    <div className="flex items-center justify-center flex-shrink-0">
      <div
        className="w-4 h-4 rounded-full border-2 z-10"
        style={{
          backgroundColor: item.actuel ? "var(--color-accent)" : "#1e293b",
          borderColor: item.actuel ? "var(--color-accent)" : "#475569",
          boxShadow: item.actuel ? "0 0 14px rgba(56,189,248,0.65)" : "none",
        }}
        aria-hidden="true"
      />
    </div>
  );
}

