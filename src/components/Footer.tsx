import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-anthracite">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo size="sm" showSlogan />
            <p className="mt-4 text-sm text-muted">
              Portale indipendente di videogiochi originali. Creatività senza conformismo.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-yellow-400">
              Esplora
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/games" className="hover:text-white">
                  Tutti i giochi
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white">
                  Categorie
                </Link>
              </li>
              <li>
                <Link href="/games?sort=popular" className="hover:text-white">
                  Più popolari
                </Link>
              </li>
              <li>
                <Link href="/games?sort=newest" className="hover:text-white">
                  Novità
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-yellow-400">
              Account
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <Link href="/#progressi" className="hover:text-white">
                  Conserva i progressi
                </Link>
              </li>
              <li>
                <Link href="/premium" className="hover:text-white">
                  SLAMKADE Premium
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-yellow-400">
              Info
            </h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <span className="cursor-default">Contenuti per adulti</span>
              </li>
              <li>
                <span className="cursor-default">Nessuna registrazione obbligatoria</span>
              </li>
              <li>
                <span className="cursor-default">Giochi 100% originali</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted md:flex-row">
          <p>© {new Date().getFullYear()} SLAMKADE. Tutti i diritti riservati.</p>
          <p className="text-center">
            Prototipi in sviluppo · Nessun contenuto protetto da copyright di terzi
          </p>
        </div>
      </div>
    </footer>
  );
}
