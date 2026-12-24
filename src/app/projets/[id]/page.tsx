import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { getProjectById, PROJECTS } from "@/libs/projects-data";

type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() { return PROJECTS.map(project => ({id:String(project.id)})); }
export async function generateMetadata({params}:Props): Promise<Metadata> {
  const project = getProjectById(Number((await params).id));
  return project ? {title:project.title,description:project.description} : {};
}
export default async function ProjectDetailPage({params}:Props) {
  const project = getProjectById(Number((await params).id));
  if (!project) notFound();
  const hasHeroLinks = !!(project.liveUrl || project.githubUrl);

  const actionLinkClass =
    "inline-flex flex-1 sm:flex-none min-h-[48px] items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-lg font-semibold text-sm sm:text-base transition-colors active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900";

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Décalage sous le header fixe (z-50) pour que le retour reste visible */}
      <div className="relative z-10 max-w-[86rem] mx-auto px-4 sm:px-6 md:px-8 pt-20 sm:pt-24 pb-8 sm:pb-16 md:pb-24">

        {/* Back */}
        <Link
          href="/#projets"
          className="relative z-20 inline-flex items-center gap-2 min-h-[44px] px-3 py-2 mb-5 sm:mb-8 rounded-lg text-slate-200 hover:text-white bg-slate-800/40 hover:bg-slate-800/80 border border-slate-600/50 transition-colors w-fit"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden />
          <span>Retour aux projets</span>
        </Link>

        {/* HERO — hauteur fluide + image responsive */}
        <div
          className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg group bg-slate-900"
        >
          <div className="relative w-full aspect-video max-h-[40rem]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1440px) 95vw, 1650px"
            data-project-cover
            className="object-cover object-top"
            preload
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
          </div>

          {/* TEXT — laisse la place aux boutons sur mobile */}
          <div
            className="relative px-5 sm:px-8 py-5 sm:py-7 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:bg-gradient-to-t lg:from-black/95 lg:via-black/75 lg:to-transparent lg:pt-16 lg:pb-8 lg:pr-[18rem]"
          >
            <h1 className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              {project.title}
            </h1>
            {project.description && (
              <p className="mt-2 text-sm sm:text-lg text-slate-200 max-w-3xl">
                {project.description}
              </p>
            )}
          </div>

          {/* ACTION BUTTONS — toujours visibles sur mobile, hover sur md+ */}
          {hasHeroLinks && (
            <div
              className="relative lg:absolute lg:bottom-8 lg:right-8 p-4 pt-0 lg:p-0 flex flex-wrap gap-2 md:gap-3"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionLinkClass} bg-purple-600 hover:bg-purple-700 text-white`}
                >
                  <ExternalLink size={18} className="shrink-0" aria-hidden />
                  Live
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionLinkClass} bg-slate-800 hover:bg-slate-700 text-white border border-slate-600/80`}
                >
                  <GitBranch size={18} className="shrink-0" aria-hidden />
                  Code
                </a>
              )}
            </div>
          )}
        </div>

        {project.loadingNotice && (
          <aside className="mt-5 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm leading-relaxed text-amber-100" role="note">
            <span aria-hidden="true" className="text-lg">ⓘ</span>
            <p>{project.loadingNotice}</p>
          </aside>
        )}

        {/* CONTENT */}
        <div className="mt-10 sm:mt-16 space-y-10 sm:space-y-12">

          <ProjectSection title="Rôle">
            <p className="text-slate-300 text-lg">{project.role}</p>
          </ProjectSection>

          <ProjectSection title="Technologies utilisées">
            <div className="flex flex-wrap gap-3">
              {project.tech.map((tech, idx) => (
                <TechBadge key={idx} name={tech} />
              ))}
            </div>
          </ProjectSection>

          <ProjectSection title="À propos du projet">
            <p className="text-slate-300 leading-relaxed">
              {project.fullDescription}
            </p>
          </ProjectSection>

          <ProjectSection title="Fonctionnalités principales">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, idx) => (
                <FeatureItem key={idx} text={feature} />
              ))}
            </ul>
          </ProjectSection>

          {project.challenges && (
            <ProjectSection title="Défis techniques">
              <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <p className="text-slate-300">{project.challenges}</p>
              </div>
            </ProjectSection>
          )}

          {project.screenshots && project.screenshots.length > 0 && (
            <ProjectSection title="Captures d'écran">
              <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-4 sm:gap-6 w-full" data-testid="project-gallery">
                {project.screenshots.map((image, idx) => (
                  <a
                    key={image.src}
                    href={image.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ouvrir la capture ${idx + 1} de ${project.title} en taille réelle`}
                    className="block min-w-0 w-full overflow-hidden rounded-xl border border-slate-700/50 focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <Image
                      src={image}
                      alt={`Capture ${idx + 1} de ${project.title}`}
                      sizes="(max-width: 1023px) 100vw, (max-width: 1800px) 50vw, 860px"
                      className="block w-full h-auto object-contain"
                    />
                  </a>
                ))}
              </div>
            </ProjectSection>
          )}

        </div>

        {/* CTA */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-2xl border border-purple-500/20 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
            Intéressé par ce projet ?
          </h3>
          <p className="text-slate-300 mb-6 text-sm sm:text-base">
            N&apos;hésitez pas à me contacter pour en discuter davantage.
          </p>
          <Link
            href="/#contact"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 sm:py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition active:scale-[0.98]"
          >
            Me contacter
          </Link>
        </div>

      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function ProjectSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section data-reveal className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function TechBadge({ name }: { name: string }) {
  return (
    <span className="px-4 py-2 bg-purple-500/10 text-purple-300 text-sm font-medium rounded-full border border-purple-500/20">
      {name}
    </span>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-purple-400 text-sm font-bold mt-0.5">
        ✓
      </span>
      <span className="text-slate-300">{text}</span>
    </li>
  );
}

