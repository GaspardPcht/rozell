'use client';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import menu from './menu.json';
const bookingUrl =
  process.env.NEXT_PUBLIC_ZENCHEF_URL ||
  'https://bookings.zenchef.com/results?rid=rpid_V5BTW9TE&pid=1001';
const privateUrl =
  process.env.NEXT_PUBLIC_ZENCHEF_PRIVATE_URL ||
  'https://bookings.zenchef.com/privatisation?rid=rpid_V5BTW9TE&pid=1001';
const categories = Object.keys(menu) as (keyof typeof menu)[];
export default function Home() {
  const [category, setCategory] = useState<keyof typeof menu>('Galettes');
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <>
      <header>
        <a href="#accueil" aria-label="Rozell accueil">
          <img className="logo" src="/logo.svg" alt="Rozell" />
        </a>
        <button
          className="mobile"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu {open ? '−' : '+'}
        </button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="#maison">Le restaurant</a>
          <a href="#carte">La carte</a>
          <a href="#privatisation">Privatisation</a>
          <a href="#infos">Nous trouver</a>
          <a
            className="mobile-book"
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Réserver une table
          </a>
        </nav>
        <a
          className="pill header-cta"
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Réserver une table ↗
        </a>
      </header>
      <main id="accueil">
        <section className="hero">
          <img
            className="trace left"
            src="/trace-01.webp"
            alt=""
            aria-hidden="true"
          />
          <motion.div
            className="hero-copy"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="kicker">TRÉGASTEL · CÔTE DE GRANIT ROSE</span>
            <h1>
              Crêperie
              <br />
              Restaurant <span className="sr-only">à Trégastel</span>
            </h1>
            <p>
              Galettes, crêpes et cuisine de saison
              <br className="desktop" /> face à la plage du Coz-Pors,
              <br className="desktop" /> à Trégastel.
            </p>
            <a className="pill" href="#carte">
              Découvrir la carte <span>↗</span>
            </a>
            <a
              className="hero-book"
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Réserver une table ↗
            </a>
          </motion.div>
          <div className="hero-visual">
            <img
              className="terrace"
              fetchPriority="high"
              src="/cote.webp"
              alt="Terrasse de Rozell face à la plage du Coz-Pors"
            />
            <img
              className="trace right"
              src="/trace-02.webp"
              alt=""
              aria-hidden="true"
            />
          </div>
        </section>
        <div className="values">
          {[
            ['≈', 'Cuisine de saison'],
            ['✳', 'Galettes au blé noir'],
            ['♧', 'Glaces artisanales'],
            ['⌁', 'Terrasse vue mer'],
          ].map(([icon, label]) => (
            <div key={label}>
              <span>{icon}</span>
              {label}
            </div>
          ))}
        </div>
        <section className="intro" id="maison">
          <div className="food">
            <img
              loading="lazy"
              src="/crepe.webp"
              alt="Crêpe au chocolat, glace et chantilly face à la mer"
            />
          </div>
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="kicker">À TABLE, CÔTÉ MER</span>
            <h2>
              Notre
              <br />
              carte.
            </h2>
            <p>
              Des galettes de caractère, des crêpes gourmandes, des
              moules-frites et une sélection de glaces.
            </p>
            <a className="outline" href="#carte">
              Voir la carte ↗
            </a>
          </motion.div>
          <img className="doodle" src="/trace-05.webp" alt="" />
        </section>
        <section className="menu" id="carte">
          <span className="kicker">IL Y EN A POUR TOUS LES GOÛTS</span>
          <h2>
            À chacun sa
            <br />
            gourmandise.
          </h2>
          <div className="tabs" aria-label="Catégories">
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <motion.div
            key={category}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="dishes"
            aria-live="polite"
          >
            {menu[category].map(([name, price, desc]) => (
              <article key={name}>
                <div>
                  <h3>{name}</h3>
                  <span>{price} €</span>
                </div>
                {desc && <p>{desc}</p>}
              </article>
            ))}
          </motion.div>
          <p className="note">
            Prix nets TTC. Retrouvez les suppléments, parfums et détails des
            formules sur la carte originale.
          </p>
          <a
            className="outline"
            href="/carte.pdf"
            target="_blank"
            rel="noreferrer"
          >
            La carte complète (PDF) ↗
          </a>
          <p>
            {/* <a className="outline" href="/la-carte">
              Toutes nos galettes et crêpes ↗
            </a> */}
          </p>
        </section>
        <section className="booking" id="reservation">
          <div className="booking-copy">
            <span className="kicker">UN MOMENT FACE À LA MER</span>
            <h2>
              À votre
              <br />
              table.
            </h2>
            <p>
              Une galette, une crêpe, un moment partagé face à la mer. Réservez
              votre table en ligne et retrouvez-nous au Coz-Pors.
            </p>
            <a
              className="pill"
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              RÉSERVER UNE TABLE ↗
            </a>
          </div>
          <img
            className="booking-photo"
            loading="lazy"
            src="/cote.webp"
            alt="Terrasse de Rozell au coucher du soleil"
          />
        </section>
        <section className="private-events" id="privatisation">
          <div className="private-visual">
            <img
              className="private-photo"
              src="/terrasse.webp"
              alt="Terrasse de Rozell face à la mer"
            />
            <img
              className="private-trace"
              src="/trace-05.webp"
              alt=""
              aria-hidden="true"
            />
          </div>
          <div className="private-copy">
            <span className="kicker">LES BEAUX MOMENTS SE PARTAGENT</span>
            <h2>
              Rozell,
              <br />
              rien qu’à
              <br />
              vous.
            </h2>
            <p>
              Un anniversaire, un repas de groupe ou un événement professionnel
              ? Imaginez votre prochain événement face à la mer, à Trégastel.
            </p>
            <p>
              Parlez-nous de votre projet et échangeons sur les possibilités de
              privatisation.
            </p>
            <a
              className="pill"
              href={privateUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              DEMANDER UNE PRIVATISATION ↗
            </a>
          </div>
        </section>
        <section className="visit" id="infos">
          <div>
            <span className="kicker">ON SE RETROUVE ?</span>
            <h2>
              Cap sur
              <br />
              le Coz-Pors.
            </h2>
            <p>
              4 Place du Coz-Pors
              <br />
              22730 Trégastel, Bretagne
            </p>
            <a
              className="pill"
              href="https://www.google.com/maps/search/?api=1&query=Rozell+creperie+Coz+Pors+Tregastel"
              target="_blank"
              rel="noreferrer"
            >
              Itinéraire ↗
            </a>
          </div>
          <div className="coast">
            <img
              loading="lazy"
              src="/facade.webp"
              alt="Façade de la crêperie Rozell à Trégastel"
            />
          </div>
        </section>
      </main>
    </>
  );
}
