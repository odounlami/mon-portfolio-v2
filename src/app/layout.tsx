import type { Metadata } from 'next'
import Header from '../../components/layout/Header'
import RevealEffects from '../../components/motion/RevealEffects'
import '@fontsource-variable/inter'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://moyedeoscar.netlify.app'),

  // Vérification Google Search Console
  verification: {
    google: 'g-iDloq6tq420u_K_ZJYItVJs1zMHcW1gbuMYeY9ouU',
  },

  // Référencement & Titres
  title: {
    default: 'Oscar Odounlami | Développeur full-stack & UX/UI',
    template: '%s | Oscar Odounlami',
  },
  description:
    'Portfolio de Oscar Odounlami, développeur full-stack chez KPS Groupe, basé à Cotonou, spécialisé en Next.js, React, Angular et Tailwind CSS. Interfaces modernes, performantes et sur-mesure.',
  keywords: [
    'développeur web Cotonou',
    'développeur Next.js Bénin',
    'développeur React freelance',
    'développeur Angular',
    'Oscar Odounlami',
  ],
  authors: [{ name: 'Oscar Odounlami' }],
  creator: 'Oscar Odounlami',

  // Partage Réseaux Sociaux (OpenGraph / Facebook / LinkedIn / WhatsApp)
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://moyedeoscar.netlify.app',
    title: 'Oscar Odounlami | Développeur full-stack & UX/UI',
    description:
      'Portfolio de Oscar Odounlami, développeur full-stack spécialisé en Next.js, React et Angular.',
    siteName: 'Oscar Odounlami',
  },

  // Carte Twitter
  twitter: {
    card: 'summary_large_image',
    title: 'Oscar Odounlami | Développeur full-stack & UX/UI',
    description: 'Portfolio de Oscar Odounlami, développeur full-stack et designer UX/UI.',
  },

  // Directives Indexation Moteurs de recherche
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },

  // Favicon
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="font-inter">
        <a className="skip-link" href="#main-content">Aller au contenu</a>
        <Header />

        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <RevealEffects />

        <footer className="bg-gray-800 text-gray-300 p-4 sm:p-6 text-center">
          <div className="text-sm sm:text-base">© {new Date().getFullYear()} Odounlami Oscar - Tous droits réservés</div>
        </footer>
      </body>
    </html>
  )
}
