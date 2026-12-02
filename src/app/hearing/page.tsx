import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Tinnitus & Hearing Aid',
  description: 'Apps und Tests rund um Tinnitus und Hören. Entwicklungsstand, kein Medizinprodukt.',
}

/**
 * Section "Tinnitus & Hearing Aid". German, because the people who open it are test persons in
 * Germany. The sound test itself is a single plain file (public/hearing/klangtest.html), reached
 * under the short address /klangtest/ (see next.config.js).
 */
export default function Hearing() {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-dark">
      <header className="py-6 px-4 border-b border-cyber-accent/20">
        <div className="max-w-4xl mx-auto">
          <Link href="/" className="text-2xl font-bold text-cyber-accent">Grinsel</Link>
        </div>
      </header>

      <main className="flex-grow py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <section className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Tinnitus &amp; Hearing Aid</h1>
            <p className="text-lg text-gray-400 max-w-2xl">
              Apps und Tests rund um Tinnitus und Hören.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/noiser/"
              className="bg-cyber-darker border border-cyber-accent/30 rounded-lg p-8 card-hover block"
            >
              <div className="text-4xl mb-4" role="img" aria-label="Kopfhörer">🎧</div>
              <h2 className="text-2xl font-bold text-white mb-2">Tinnitus Noiser</h2>
              <p className="text-gray-400 mb-4">
                Findet Schritt für Schritt einen Klang, der dem eigenen Ohrgeräusch ähnelt, und macht
                daraus ein leises Rauschen zum Abspielen und Sichern. Läuft im Browser, auch auf dem iPhone.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-cyber-accent/20 text-cyber-accent text-xs rounded">iPhone</span>
                <span className="px-2 py-1 bg-cyber-accent/20 text-cyber-accent text-xs rounded">Im Browser</span>
                <span className="px-2 py-1 bg-cyber-accent/20 text-cyber-accent text-xs rounded">Testphase</span>
              </div>
              <span className="text-cyber-accent font-semibold">Noiser öffnen →</span>
            </a>
            <a
              href="/klangtest/"
              className="bg-cyber-darker border border-cyber-purple/30 rounded-lg p-8 card-hover block"
            >
              <div className="text-4xl mb-4" role="img" aria-label="Ohr">👂</div>
              <h2 className="text-2xl font-bold text-white mb-2">Klangtest</h2>
              <p className="text-gray-400 mb-4">
                Kurzer Test für das iPhone: Wird ein leises Rauschen richtig abgespielt? Dauert etwa
                zwei Minuten, drei Fragen mit Ja oder Nein.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-cyber-purple/20 text-cyber-purple text-xs rounded">iPhone</span>
                <span className="px-2 py-1 bg-cyber-purple/20 text-cyber-purple text-xs rounded">Im Browser</span>
                <span className="px-2 py-1 bg-cyber-purple/20 text-cyber-purple text-xs rounded">Test</span>
              </div>
              <span className="text-cyber-purple font-semibold">Test öffnen →</span>
            </a>
          </section>

          <p className="text-sm text-gray-500 mt-10 max-w-2xl">
            Entwicklungsstand. Kein Medizinprodukt, keine Diagnose und keine Behandlung. Der Test
            speichert sein Ergebnis nur auf dem eigenen Gerät und sendet von sich aus nichts.
          </p>
        </div>
      </main>

      <footer className="py-8 px-4 border-t border-cyber-accent/20">
        <div className="max-w-4xl mx-auto text-center text-gray-500 text-sm">
          <p className="mb-2">© {new Date().getFullYear()} Grinsel / Marc Schmelzer</p>
          <div className="flex justify-center gap-4">
            <Link href="/gadgets/impressum/" className="hover:text-cyber-accent transition-colors">Legal Notice</Link>
            <Link href="/gadgets/privacy/" className="hover:text-cyber-accent transition-colors">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
