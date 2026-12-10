import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-12 border-t border-cyan-200/15 bg-[#070a15]">
      <div className="neon-rule" />
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo size="sm" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">Old school games. No ordinary rules. Una sala arcade indipendente, direttamente nel tuo browser.</p>
          </div>
          <div>
            <h4 className="mb-3 text-[10px] font-black uppercase tracking-[.22em] text-cyan-200">Arcade</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/games" className="hover:text-white">Tutti i giochi</Link></li>
              <li><Link href="/categories" className="hover:text-white">Categorie</Link></li>
              <li><Link href="/games?sort=popular" className="hover:text-white">Più popolari</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-[10px] font-black uppercase tracking-[.22em] text-pink-200">Extra</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/premium" className="hover:text-white">Scopri Premium</Link></li>
              <li><span className="text-slate-500">Account: in preparazione</span></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-[10px] font-black uppercase tracking-[.22em] text-yellow-200">SlamKade</h4>
            <p className="text-sm leading-6 text-slate-400">Giochi originali. Spirito arcade. Nessun download richiesto.</p>
          </div>
        </div>
        <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SLAMKADE. Tutti i diritti riservati.</p>
          <p>Old School Games · No Ordinary Rules</p>
        </div>
      </div>
    </footer>
  );
}
