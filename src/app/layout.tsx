import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "K'umara Fitness Gym | El Mejor Gimnasio de La Paz",
  description: 'Transforma tu cuerpo y mente en K\'umara Fitness Gym. Equipamiento de última generación, entrenadores certificados y planes flexibles. ¡Primera clase gratis!',
  keywords: 'gimnasio La Paz, fitness Bolivia, gym K\'umara, entrenamiento personal, clases grupales, CrossFit, spinning, yoga',
  authors: [{ name: "K'umara Fitness Gym" }],
  openGraph: {
    title: "K'umara Fitness Gym | Transforma Tu Vida",
    description: 'El mejor gimnasio de La Paz con instalaciones de primer nivel y planes accesibles',
    type: 'website',
    locale: 'es_BO',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
