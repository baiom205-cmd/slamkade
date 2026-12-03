import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-wrap">
      <div className="hero-panel mx-auto max-w-[1490px]">
        <Image
          src="/covers/bad-city-hero.jpg"
          alt="Due protagonisti di Bad City davanti allo skyline di una città notturna"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1490px"
          className="hero-art object-cover object-center"
        />
        <div className="hero-shade" aria-hidden="true" />

        <div className="hero-content">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="feature-label">IN EVIDENZA</span>
            <span className="prototype-label">PROTOTIPO IN SVILUPPO</span>
          </div>

          <h1 className="hero-title">
            <span>BAD</span> <em>CITY</em>
          </h1>
          <p className="hero-description">
            Una città fuori controllo.<br />
            Azione, caos e zero morali.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/games/bad-city" className="hero-button hero-button-primary">
              <span aria-hidden="true">▶</span> SCOPRI IL GIOCO
            </Link>
            <Link href="/games" className="hero-button hero-button-secondary">
              TUTTI I GIOCHI
            </Link>
          </div>
        </div>

        <div className="hero-bottom-mark" aria-hidden="true">
          <span /> <span /> <span /> <span />
        </div>
      </div>
    </section>
  );
}
