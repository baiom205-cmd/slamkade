import type { Game } from "@/data/games";

export default function GamePlayer({ game }: { game: Game }) {
  // Premium files must not be placed in /public: that directory is publicly accessible.
  // Until server-side entitlements/private storage are implemented, never embed Premium games.
  if (game.access === "premium") {
    return (
      <div className="neon-panel flex aspect-video min-h-[230px] items-center justify-center rounded-2xl p-5 text-center sm:min-h-[360px]">
        <div>
          <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-yellow-300/40 bg-yellow-300/10 text-3xl">🔒</div>
          <p className="mt-4 text-lg font-black uppercase text-white">Esperienza Premium</p>
          <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-400">Questo titolo è riservato agli utenti Premium. L’accesso protetto sarà attivato quando saranno pronti account, pagamenti e autorizzazioni lato server.</p>
          <span className="mt-5 inline-flex rounded-xl border border-yellow-300/20 bg-yellow-300/5 px-5 py-3 text-[10px] font-black uppercase tracking-widest text-yellow-100">Accesso non ancora attivo</span>
        </div>
      </div>
    );
  }

  if (game.status === "live" && game.playUrl) {
    return (
      <div className="neon-panel overflow-hidden rounded-2xl p-2 sm:p-3">
        <div className="mb-2 flex items-center justify-between gap-3 px-2 py-1">
          <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-200">
            <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,.8)]" /> Gioco disponibile
          </span>
          <a href={game.playUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold uppercase tracking-wide text-cyan-200 hover:text-pink-200">
            Apri a schermo intero ↗
          </a>
        </div>
        <div className="relative aspect-video min-h-[230px] overflow-hidden rounded-xl bg-black sm:min-h-[380px]">
          <iframe
            src={game.playUrl}
            title={`Gioca a ${game.title}`}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; fullscreen; gamepad"
            allowFullScreen
            loading="eager"
          />
        </div>
      </div>
    );
  }

  const isComingSoon = game.status === "coming-soon";
  return (
    <div className="neon-panel flex aspect-video min-h-[230px] items-center justify-center rounded-2xl p-5 text-center sm:min-h-[360px]">
      <div>
        <div className="mx-auto grid size-16 place-items-center rounded-2xl border border-pink-300/40 bg-pink-300/10 text-3xl">{isComingSoon ? "⏳" : "🕹️"}</div>
        <p className="mt-4 text-lg font-black uppercase text-white">{isComingSoon ? "Prossimamente" : "In sviluppo"}</p>
        <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-400">{isComingSoon ? "Questo gioco arriverà presto nell’arcade. Torna a trovarci per la data di uscita." : "Il gioco è in lavorazione. Quando il pacchetto HTML5 sarà caricato e pubblicato, questa area si attiverà automaticamente."}</p>
        <span className="mt-5 inline-flex rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500">Play non ancora disponibile</span>
      </div>
    </div>
  );
}
