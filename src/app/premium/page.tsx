import Link from "next/link";

export default function PremiumPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <div className="text-center">
        <span className="inline-block rounded bg-yellow-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-yellow-400">
          SLAMKADE PREMIUM
        </span>
        <h1 className="mt-4 text-4xl font-black uppercase tracking-tight text-white md:text-5xl">
          Di più. Senza regole.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Accesso anticipato, giochi esclusivi, niente pubblicità (quando arriverà) e supporto
          diretto allo sviluppo indipendente.
        </p>
      </div>

      {/* Plans */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-bold uppercase text-white">Mensile</h3>
          <p className="mt-2 text-3xl font-black text-yellow-400">
            €4,99<span className="text-base font-normal text-muted">/mese</span>
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted">
            <li>✓ Accesso a tutti i titoli Premium</li>
            <li>✓ Early access ai nuovi giochi</li>
            <li>✓ Badge profilo esclusivo</li>
            <li>✓ Supporto prioritario</li>
          </ul>
          <button
            disabled
            className="btn-primary mt-8 w-full cursor-not-allowed rounded-md py-3 text-sm uppercase opacity-60"
          >
            Disponibile a breve
          </button>
        </div>

        <div className="relative rounded-xl border-2 border-red bg-card p-6">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-red px-3 py-0.5 text-[10px] font-bold uppercase text-white">
            Consigliato
          </span>
          <h3 className="text-lg font-bold uppercase text-white">Annuale</h3>
          <p className="mt-2 text-3xl font-black text-yellow-400">
            €39,99<span className="text-base font-normal text-muted">/anno</span>
          </p>
          <p className="text-xs text-green-400">Risparmi ~33%</p>
          <ul className="mt-6 space-y-3 text-sm text-muted">
            <li>✓ Tutto del piano Mensile</li>
            <li>✓ 2 mesi gratis</li>
            <li>✓ Contenuti esclusivi annuali</li>
            <li>✓ Nome nei crediti dei giochi</li>
          </ul>
          <button
            disabled
            className="btn-primary mt-8 w-full cursor-not-allowed rounded-md py-3 text-sm uppercase opacity-60"
          >
            Disponibile a breve
          </button>
        </div>
      </div>

      <div className="mt-12 rounded-xl border border-dashed border-border bg-anthracite/50 p-6 text-center">
        <h3 className="font-bold text-white">Nessun account tradizionale richiesto</h3>
        <p className="mt-2 text-sm text-muted">
          Puoi acquistare Premium anche con un profilo anonimo. Per recuperarlo da un altro
          dispositivo ti basterà verificare la stessa email. I pagamenti reali e i webhook saranno
          attivati nella Fase 4.
        </p>
      </div>

      <div className="mt-10 text-center">
        <Link href="/games" className="text-sm font-bold text-yellow-400 hover:underline">
          ← Torna al catalogo
        </Link>
      </div>
    </div>
  );
}
