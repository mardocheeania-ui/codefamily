import Dashboard, { BrandMark } from "./Dashboard";
import { useState, useEffect, useRef } from "react";
import SkinExplorer from "./SkinExplorer";

/* ------------------------------------------------------------------ */
/*  DermaOrient – React (structure) + Tailwind CSS (design)            */
/*  Pages : home | signup | connexion | analyse                        */
/* ------------------------------------------------------------------ */

const NAV = [
  ["Accueil", "accueil", "home"],
  ["Comment ça marche", "etapes", "steps"],
  ["Fonctionnalités", "fonctionnalites", "grid"],
  ["Nouveautés", "guides", "spark"],
  ["Témoignages", "temoignages", "chat"],
  ["Contact", "contact", "mail"],
];

const STEPS = [
  ["Photographiez", "Une photo nette, bien éclairée en lumière naturelle, avec la zone à observer convenablement centrée dans le viseur."],
  ["Analysez", "L'IA compare l'image à des milliers de cas documentés et classe les hypothèses par ordre de probabilité statistique."],
  ["Soyez orienté", "Recevez des conseils généraux préventifs et la conduite à tenir selon le niveau de vigilance recommandé, sans panique."],
];

const TESTIMONIALS = [
  ["Aïssatou D.", "28 ans, Paris", "DermaOrient m'a permis d'identifier rapidement un eczéma de contact sans paniquer et de transmettre un rapport clair à mon médecin traitant.", "Vérifié"],
  ["Koffi M.", "35 ans, Abidjan", "Rassurant et ultra-simple d'utilisation. En 30 secondes, j'ai su quel niveau de vigilance appliquer sur une tache cutanée inhabituelle.", "Vérifié"],
  ["Dr. Amara Okafor", "Dermatologue praticienne", "Un outil éthique qui n'invente rien mais oriente avec rigueur vers les bonnes structures de santé, évitant à la fois les retards de consultation et les affolements inutiles.", "Partenaire médical"],
  ["Fatima B.", "42 ans, Dakar", "L'historique m'aide à comparer l'évolution d'une lésion d'un mois à l'autre. Mon dermatologue a apprécié les photos bien datées.", "Vérifié"],
  ["Dr. Jean-Paul N.", "Médecin généraliste, Yaoundé", "Les niveaux de vigilance sont clairs. Mes patients arrivent mieux informés et moins anxieux en consultation.", "Partenaire médical"],
  ["Marie T.", "31 ans, Douala", "Interface fluide, textes simples, et surtout un rappel constant que ça ne remplace pas un médecin. C'est honnête.", "Vérifié"],
];

const ZONES = ["Visage", "Cuir chevelu", "Cou", "Torse", "Dos", "Avant-bras", "Main", "Jambe", "Pied", "Autre"];
const SYMPTOMS = ["Démangeaisons", "Rougeur", "Saignement", "Douleur vive", "Évolution rapide", "Squames / peau sèche"];

/* ---------- petits composants ---------- */

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONS = {
  camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 100-8 4 4 0 000 8z",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
  alert: "M12 3l10 18H2zM12 10v5M12 18v.5",
  sun: "M12 4V2M12 22v-2M4 12H2M22 12h-2M6 6L4.6 4.6M19.4 19.4L18 18M6 18l-1.4 1.4M19.4 4.6L18 6M12 17a5 5 0 100-10 5 5 0 000 10z",
  moon: "M21 13A9 9 0 1111 3a7 7 0 0010 10z",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  steps: "M4 6h16M4 12h16M4 18h10",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  book: "M5 4.5A2.5 2.5 0 017.5 2H20v17H7.5A2.5 2.5 0 005 21.5zM5 4.5v17M9 6h7M9 10h7",
  chat: "M4 5h16v11H9l-5 4z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 6l12 12M18 6L6 18",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
};

/* Apparition au défilement (animation) */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setVis(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setVis(true), io.disconnect()), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${vis ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

const Card = ({ className = "", children }) => (
  <div className={`h-full rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#16211f] ${className}`}>{children}</div>
);

const Chip = ({ children, tone = "green" }) => {
  const tones = {
    green: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-400/20",
    amber: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-400/20",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ${tones[tone]}`}>{children}</span>;
};

const SectionTitle = ({ kicker, title, sub }) => (
  <div className="mb-8 max-w-xl">
    <p className="mb-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">{kicker}</p>
    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{title}</h2>
    {sub && <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{sub}</p>}
  </div>
);

const btnPrimary = "rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:bg-emerald-700 active:scale-95";
const btnGhost = "rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition duration-200 hover:bg-slate-100 active:scale-95 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5";
const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 dark:border-white/10 dark:bg-[#0f1a19] dark:text-white dark:placeholder-slate-500";

const Field = ({ label, error, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">{label}</span>
    {children}
    {error && <p className="mt-1.5 text-xs text-rose-500">{error}</p>}
  </label>
);

/* ---------- navigation : header (mobile+desktop) + barre latérale (tablette) ---------- */

function Logo({ onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2.5 text-left">
      <BrandMark />
    </button>
  );
}

function Header({ dark, setDark, go, goTo, menu, setMenu }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-[#0c1514]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Logo onClick={() => go("home")} />

        {/* menu desktop */}
        <nav className="hidden gap-6 text-xs font-medium text-slate-600 dark:text-slate-300 lg:flex">
          {NAV.map(([l, id]) => (
            <button key={id} onClick={() => goTo(id)} className="transition hover:text-emerald-600 dark:hover:text-emerald-400">{l}</button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} aria-label={dark ? "Passer en mode jour" : "Passer en mode sombre"}
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:rotate-12 hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5">
            <Icon d={dark ? ICONS.sun : ICONS.moon} className="h-4 w-4" />
          </button>
          {/* boutons visibles dès la tablette */}
          <button onClick={() => go("connexion")} className={`${btnGhost} hidden md:block`}>Connexion</button>
          <button onClick={() => go("signup")} className={`${btnPrimary} hidden md:block`}>Commencer</button>
          {/* burger : smartphone uniquement */}
          <button onClick={() => setMenu(!menu)} aria-label="Ouvrir le menu" aria-expanded={menu}
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-700 dark:border-white/10 dark:text-slate-200 md:hidden">
            <Icon d={menu ? ICONS.close : ICONS.menu} className="h-4 w-4" />
          </button>
        </div>
      </div>

      {menu && (
        <div className="animate-fade-up border-t border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#0c1514] md:hidden">
          <nav className="flex flex-col">
            {NAV.map(([l, id, ic]) => (
              <button key={id} onClick={() => goTo(id)} className="flex items-center gap-3 rounded-lg px-2 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5">
                <Icon d={ICONS[ic]} className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />{l}
              </button>
            ))}
          </nav>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button onClick={() => go("connexion")} className={btnGhost}>Connexion</button>
            <button onClick={() => go("signup")} className={btnPrimary}>Commencer</button>
          </div>
        </div>
      )}
    </header>
  );
}

/* barre latérale réduite : tablette (md → lg) */
function Sidebar({ go, goTo }) {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-16 flex-col items-center gap-2 border-r border-slate-200 bg-white py-4 dark:border-white/10 dark:bg-[#0c1514] md:flex lg:hidden">
      <button onClick={() => go("home")} aria-label="Accueil DermaOrient" className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
        <Icon d={ICONS.camera} />
      </button>
      {NAV.map(([l, id, ic]) => (
        <button key={id} onClick={() => goTo(id)} title={l} aria-label={l}
          className="grid h-10 w-10 place-items-center rounded-xl text-slate-500 transition hover:scale-110 hover:bg-emerald-500/10 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400">
          <Icon d={ICONS[ic]} />
        </button>
      ))}
    </aside>
  );
}

/* ---------- page d'accueil ---------- */

function ScrollMergeCards() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setProgress(reduced ? 1 : Math.min(1, Math.max(0, window.scrollY / 460)));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const leftStyle = { transform: `perspective(900px) translateX(${-30 * (1 - progress)}px) rotate(${ -8 * (1 - progress)}deg) rotateY(${6 * (1 - progress)}deg)` };
  const rightStyle = { transform: `perspective(900px) translateX(${30 * (1 - progress)}px) rotate(${8 * (1 - progress)}deg) rotateY(${-6 * (1 - progress)}deg)` };

  return (
    <div className="mx-auto mt-12 max-w-2xl" aria-label="Animation : deux cartes d’analyse se rapprochent au défilement">
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <article style={leftStyle} className="min-h-[220px] rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-xl shadow-emerald-950/10 transition-transform duration-150 ease-out motion-reduce:transition-none dark:border-white/10 dark:bg-[#16211f] sm:min-h-[270px] sm:p-5">
          <div className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-white/10"><span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"><Icon d={ICONS.camera} className="h-4 w-4" /></span><div><p className="text-[10px] font-bold text-slate-900 dark:text-white sm:text-xs">Photo cutanée</p><p className="text-[9px] text-slate-500 dark:text-slate-400">Image sélectionnée</p></div></div>
          <div className="relative mx-auto aspect-[1.15/1] max-h-40 overflow-hidden rounded-xl bg-gradient-to-br from-[#f1d1b8] via-[#c98369] to-[#a45d44] sm:max-h-48">
            <div className="absolute -left-5 top-4 h-28 w-28 rounded-full bg-[#f5d8c0]/70 blur-xl" />
            <div className="absolute left-[54%] top-[48%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5a2e1f] shadow-[0_0_0_10px_rgba(16,185,129,0.18)] sm:h-7 sm:w-7" />
            <div className="absolute left-[54%] top-[48%] h-12 w-12 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full border-2 border-emerald-200/90 sm:h-16 sm:w-16" />
          </div>
          <p className="mt-3 text-[9px] font-medium text-emerald-700 dark:text-emerald-300 sm:text-[10px]">Cliché prêt à analyser</p>
        </article>
        <article style={rightStyle} className="min-h-[220px] rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-xl shadow-emerald-950/10 transition-transform duration-150 ease-out motion-reduce:transition-none dark:border-white/10 dark:bg-[#16211f] sm:min-h-[270px] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-1 border-b border-slate-100 pb-3 dark:border-white/10"><div><p className="text-[10px] font-bold text-slate-900 dark:text-white sm:text-xs">Résultat IA</p><p className="text-[9px] text-slate-500 dark:text-slate-400">Orientation indicative</p></div><span className="rounded-full bg-amber-50 px-2 py-1 text-[8px] font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 sm:text-[9px]">Modérée</span></div>
          <p className="mb-3 text-[9px] font-semibold text-slate-700 dark:text-slate-200 sm:text-[10px]">Hypothèses à discuter</p>
          {[["Eczéma", 72], ["Irritation", 48], ["Autre piste", 25]].map(([label, value]) => (
            <div key={label} className="mb-3"><div className="mb-1 flex justify-between gap-1 text-[8px] text-slate-600 dark:text-slate-300 sm:text-[9px]"><span>{label}</span><span>{value}%</span></div><div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/10"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${value}%` }} /></div></div>
          ))}
          <p className="mt-3 text-[8px] leading-relaxed text-slate-500 dark:text-slate-400 sm:text-[9px]">Un avis médical reste essentiel.</p>
        </article>
      </div>
      <p className="mt-5 text-center text-[10px] font-medium text-slate-500 dark:text-slate-400">Faites défiler pour rapprocher les cartes d’analyse</p>
    </div>
  );
}

function Hero({ go, goTo }) {
  return (
    <section id="accueil" className="relative overflow-hidden px-5 pb-16 pt-14 text-center">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.18),transparent_65%)]" />
      <div className="relative mx-auto max-w-3xl">
        <div className="animate-fade-up"><Chip>Outil d'aide à l'orientation, pas un diagnostic</Chip></div>
        <h1 style={{ animationDelay: "120ms" }} className="mt-6 animate-fade-up text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-6xl">
          Une première orientation pour votre peau, <span className="text-emerald-600 dark:text-emerald-400">à partir d'une photo</span>
        </h1>
        <p style={{ animationDelay: "240ms" }} className="mx-auto mt-5 max-w-xl animate-fade-up text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Photographiez la zone concernée. Retrouvez aussi des conseils peau adaptés aux peaux foncées et au quotidien du Nord du Cameroun, ainsi que cinq dossiers détaillés sur des affections cutanées fréquentes.
        </p>
        <div style={{ animationDelay: "360ms" }} className="mt-7 flex animate-fade-up flex-wrap justify-center gap-3">
          <button onClick={() => go("signup")} className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 active:scale-95">Commencer l'analyse</button>
          <button onClick={() => goTo("guides")} className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition duration-200 hover:-translate-y-0.5 hover:bg-slate-50 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">Découvrir les nouveaux dossiers</button>
        </div>
        <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">+12 000 personnes et soignants orientés ce mois-ci</p>
      </div>

      <div style={{ animationDelay: "480ms" }} className="animate-fade-up"><ScrollMergeCards /></div>
    </section>
  );
}

/* message important : texte défilant */
function Marquee() {
  const msg = "DermaOrient aide exclusivement à s'orienter : il ne pose aucun diagnostic médical officiel. En cas de lésion suspecte, d'évolution rapide, de saignement ou de douleur vive, consultez immédiatement un médecin qualifié.";
  return (
    <div className="mx-auto max-w-6xl px-5">
      <div role="note" className="flex items-center overflow-hidden rounded-xl border border-amber-200 bg-amber-50 text-xs text-amber-900 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200">
        <span className="z-10 flex shrink-0 items-center gap-2 bg-amber-100 px-4 py-3 font-bold dark:bg-amber-500/20">
          <Icon d={ICONS.alert} className="h-4 w-4" /> Important
        </span>
        <div className="flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee whitespace-nowrap hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((k) => <span key={k} className="px-8 py-3">{msg}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function Steps() {
  const icons = [ICONS.camera, ICONS.spark, ICONS.shield];
  return (
    <section id="etapes" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <Reveal><SectionTitle kicker="Comment ça marche" title="Trois étapes, moins d'une minute" sub="Aucune connaissance médicale requise. Une interface guidée et rassurante adaptée à toute la famille." /></Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {STEPS.map(([t, d], i) => (
          <Reveal key={t} delay={i * 120}>
            <Card>
              <span className="mb-5 grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><Icon d={icons[i]} /></span>
              <p className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Étape {i + 1}</p>
              <h3 className="mb-2 mt-1 font-bold text-slate-900 dark:text-white">{t}</h3>
              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{d}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="fonctionnalites" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
      <Reveal><SectionTitle kicker="Fonctionnalités" title="Ce que vous trouverez dans l'application" sub="L'essentiel du MVP, pensé pour être lisible, éthique et scientifiquement rassurant." /></Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <div className="flex h-full min-h-[170px] flex-col justify-between rounded-2xl bg-slate-900 p-6 text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border dark:border-white/10 dark:bg-gradient-to-br dark:from-emerald-900/40 dark:to-[#16211f]">
            <div><Chip>Analyse prédictive</Chip><h3 className="mt-3 text-xl font-bold">Trois hypothèses classées par probabilité</h3></div>
            <p className="mt-6 text-xs text-slate-300">Chaque résultat s'affiche avec un score de confiance pondéré et une vulgarisation simple rédigée avec l'appui de professionnels dermatologues.</p>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="grid h-full place-items-center rounded-2xl bg-emerald-50 p-6 dark:border dark:border-white/10 dark:bg-[#16211f]">
            <div className="w-28 animate-float rounded-xl bg-white p-2 shadow-lg motion-reduce:animate-none dark:bg-[#0f1a19]">
              <div className="grid aspect-square place-items-center rounded-lg bg-[#b8725a]"><i className="h-5 w-5 rounded-full bg-[#5a2e1f]" /></div>
              <div className="mt-2 h-1 rounded bg-emerald-500" /><div className="mt-1 h-1 w-2/3 rounded bg-slate-200 dark:bg-white/10" />
            </div>
          </div>
        </Reveal>
        <Reveal>
          <Card className="flex flex-col justify-between">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><Icon d={ICONS.alert} /></span>
            <div className="mt-8"><h3 className="font-bold text-slate-900 dark:text-white">Niveau de vigilance</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Faible, modéré ou élevé, avec des codes couleurs et des recommandations d'action immédiates.</p></div>
          </Card>
        </Reveal>
        <Reveal delay={100}>
          <Card>
            <h3 className="font-bold text-slate-900 dark:text-white">Historique</h3>
            <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">Retrouvez et comparez vos analyses passées.</p>
            {[["Avant-bras, 12 nov.", "Modérée", "amber"], ["Joue, 02 nov.", "Faible", "green"]].map(([n, l, t]) => (
              <div key={n} className="mb-2 flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2 text-[11px] text-slate-700 dark:border-white/10 dark:text-slate-200">{n}<Chip tone={t}>{l}</Chip></div>
            ))}
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">Chiffrement de bout-en-bout</p>
          </Card>
        </Reveal>
        <Reveal delay={200}>
          <div className="flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-6 text-white shadow-lg shadow-emerald-700/20 transition duration-300 hover:-translate-y-1">
            <span className="text-4xl font-bold">3</span>
            <div><h3 className="font-bold">Niveaux de vigilance</h3><p className="mt-1 text-xs text-emerald-100">Pour savoir clairement quand consulter sans anxiété superflue.</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function GuideSpotlight({ go }) {
  const conditions = ["Gale", "Teigne", "Impétigo", "Eczéma", "Acné"];

  return (
    <section id="guides" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:py-20">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-[#f4fbf7] to-[#e5f5ed] p-6 shadow-[0_24px_70px_rgba(16,90,64,0.10)] dark:border-white/10 dark:from-[#12201d] dark:via-[#12231f] dark:to-[#0e2d25] sm:p-8 lg:p-10">
          <div className="derma-orbit pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-emerald-300/25 blur-3xl dark:bg-emerald-500/10" />
          <div className="derma-orbit pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl dark:bg-teal-400/10" style={{ animationDelay: "-3s" }} />

          <div className="relative mb-8 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-800 shadow-sm dark:border-emerald-300/15 dark:bg-white/5 dark:text-emerald-200">
              <span className="derma-sparkle h-2 w-2 rounded-full bg-emerald-500" /> Nouveautés DermaOrient
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Des repères utiles, réunis en dossiers</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">Deux espaces pour apprendre à prendre soin de votre peau et mieux comprendre les affections cutanées fréquentes, sans remplacer une consultation médicale.</p>
          </div>

          <div className="relative grid gap-4 lg:grid-cols-2">
            <Reveal delay={80}>
              <article className="group h-full rounded-3xl border border-white/80 bg-white/90 p-4 shadow-lg shadow-emerald-950/[0.04] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#10201c]/90 sm:p-5">
                <div className="relative mb-5 h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-[#e2f5ea] via-[#f3fbf6] to-[#ccebd9] dark:from-[#153c30] dark:via-[#18372f] dark:to-[#102a24]">
                  <div className="derma-orbit pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full bg-white/70 blur-2xl dark:bg-emerald-300/10" />
                  <div className="derma-folder-float absolute left-[8%] top-[17%] w-[66%] -rotate-6 rounded-2xl border border-emerald-100 bg-white/80 p-3 shadow-lg dark:border-white/10 dark:bg-[#0c1b18]/80">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-700/70 dark:text-emerald-300/70">Conseils peau</p>
                    <p className="mt-2 text-xs font-bold text-slate-800 dark:text-white">Des gestes doux au quotidien</p>
                    <div className="mt-3 flex flex-wrap gap-1.5"><span className="rounded-full bg-emerald-100 px-2 py-1 text-[8px] font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">Hydratation</span><span className="rounded-full bg-amber-100 px-2 py-1 text-[8px] font-semibold text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">Soleil</span></div>
                  </div>
                  <div className="derma-folder-float absolute right-[7%] top-[28%] w-[56%] rotate-3 rounded-2xl border border-white bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[#142722]" style={{ animationDelay: "-1.2s" }}>
                    <div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"><Icon d={ICONS.shield} className="h-4 w-4" /></span><div><p className="text-[9px] font-bold text-slate-800 dark:text-white">Peaux foncées</p><p className="text-[8px] text-slate-500 dark:text-slate-400">Conseils adaptés</p></div></div>
                    <div className="mt-3 h-1.5 w-4/5 rounded-full bg-emerald-200 dark:bg-emerald-400/20" /><div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-slate-100 dark:bg-white/10" />
                  </div>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-300">Conseils peau</p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">Des gestes simples, adaptés à votre quotidien</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">Soins doux, hydratation, soleil et surveillance des marques : des repères pensés avec une attention aux peaux foncées, à la chaleur et à la poussière du Nord camerounais.</p>
                <button onClick={() => go("signup")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:scale-95 dark:bg-emerald-600 dark:hover:bg-emerald-500">Accéder aux conseils <Icon d={ICONS.right} className="h-3.5 w-3.5" /></button>
              </article>
            </Reveal>

            <Reveal delay={180}>
              <article className="group h-full rounded-3xl border border-white/80 bg-white/90 p-4 shadow-lg shadow-emerald-950/[0.04] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-[#10201c]/90 sm:p-5">
                <div className="relative mb-5 h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-[#e5f0ea] via-[#f8f8f1] to-[#dbece2] dark:from-[#17392f] dark:via-[#202b27] dark:to-[#112720]">
                  <div className="derma-orbit pointer-events-none absolute -left-10 -top-12 h-40 w-40 rounded-full bg-lime-200/60 blur-2xl dark:bg-lime-300/10" />
                  <div className="derma-folder-float absolute left-[9%] top-[16%] w-[66%] rotate-[5deg] rounded-2xl border border-emerald-100 bg-white/75 p-3 shadow-lg dark:border-white/10 dark:bg-[#0c1b18]/80">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-emerald-700/70 dark:text-emerald-300/70">Dossiers santé</p>
                    <div className="mt-2.5 space-y-1.5">{conditions.slice(0, 3).map((name, index) => <div key={name} className="flex items-center gap-2 rounded-lg bg-white/90 px-2 py-1 dark:bg-white/[0.04]"><span className="grid h-4 w-4 place-items-center rounded bg-emerald-600/10 text-[8px] font-bold text-emerald-700 dark:text-emerald-300">0{index + 1}</span><span className="text-[9px] font-semibold text-slate-700 dark:text-slate-200">{name}</span></div>)}</div>
                  </div>
                  <div className="derma-folder-float absolute bottom-[12%] right-[7%] rounded-2xl border border-white bg-white px-3 py-2.5 shadow-xl dark:border-white/10 dark:bg-[#142722]" style={{ animationDelay: "-1.8s" }}>
                    <div className="flex items-center gap-1.5"><Icon d={ICONS.book} className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300" /><span className="text-[9px] font-bold text-slate-700 dark:text-slate-200">5 dossiers détaillés</span></div>
                    <p className="mt-1 text-[8px] text-slate-500 dark:text-slate-400">Sources et images créditées</p>
                  </div>
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-300">Maladies fréquentes</p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">Cinq fiches pour mieux s’informer</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">Gale, teigne, impétigo, eczéma et acné : signes possibles, gestes prudents, situations qui méritent un avis médical, sources et quelques images cliniques créditées.</p>
                <button onClick={() => go("signup")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 active:scale-95 dark:bg-white/10 dark:hover:bg-white/15">Découvrir les dossiers <Icon d={ICONS.right} className="h-3.5 w-3.5" /></button>
              </article>
            </Reveal>
          </div>
          <p className="relative mt-5 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">Ces ressources donnent des repères généraux et ne permettent pas de poser un diagnostic. En cas de doute ou de signe d’alerte, consultez un professionnel de santé.</p>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- témoignages : carrousel ---------- */

function Testimonials() {
  const [perPage, setPerPage] = useState(3);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const max = TESTIMONIALS.length - perPage;

  useEffect(() => {
    const f = () => setPerPage(window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  useEffect(() => { if (i > max) setI(max); }, [max, i]);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p >= max ? 0 : p + 1)), 5000);
    return () => clearInterval(t);
  }, [paused, max]);

  const prev = () => setI((p) => (p <= 0 ? max : p - 1));
  const next = () => setI((p) => (p >= max ? 0 : p + 1));

  return (
    <section id="temoignages" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20">
      <Reveal>
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">Témoignages & confiance</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Ils ont trouvé des réponses sereines</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">Découvrez comment DermaOrient apporte clarté et sérénité aux patients comme aux professionnels de santé au quotidien.</p>
        </div>
      </Reveal>

      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 40) (d < 0 ? next : prev)(); }}>
        <div className="-mx-2 overflow-hidden">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${i * (100 / perPage)}%)` }}>
            {TESTIMONIALS.map(([n, r, q, b]) => (
              <div key={n} className="shrink-0 px-2 py-1" style={{ width: `${100 / perPage}%` }}>
                <Card className="flex flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center justify-between"><span className="text-xs tracking-widest text-amber-400">★★★★★</span><Chip>{b}</Chip></div>
                    <p className="text-xs italic leading-relaxed text-slate-600 dark:text-slate-300">« {q} »</p>
                  </div>
                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-700 dark:text-emerald-300">{n.replace("Dr. ", "")[0]}</span>
                    <div className="text-xs"><p className="font-semibold text-slate-900 dark:text-white">{n}</p><p className="text-slate-500 dark:text-slate-400">{r}</p></div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button onClick={prev} aria-label="Témoignage précédent" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100 active:scale-90 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"><Icon d={ICONS.left} className="h-4 w-4" /></button>
          <div className="flex gap-2">
            {Array.from({ length: max + 1 }).map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Aller au groupe ${k + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-emerald-600" : "w-2 bg-slate-300 dark:bg-white/20"}`} />
            ))}
          </div>
          <button onClick={next} aria-label="Témoignage suivant" className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700 active:scale-90"><Icon d={ICONS.right} className="h-4 w-4" /></button>
        </div>
      </div>
    </section>
  );
}

/* ---------- pré-formulaire (bandeau d'invitation) ---------- */

function CtaBand({ go }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <Reveal>
        <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-900 px-6 py-14 text-center text-white shadow-xl shadow-emerald-900/20">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Prêt à lancer votre première analyse ?</h2>
          <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-emerald-100 sm:text-sm">Créez votre compte gratuitement, téléchargez votre première photo et gardez le suivi rigoureux de l'évolution de vos lésions cutanées.</p>
          <button onClick={() => go("signup")} className="mt-7 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#064e3b] shadow transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500">Commencer maintenant</button>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- contact ---------- */

function ContactSection() {
  const [v, setV] = useState({ nom: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!v.nom.trim()) x.nom = "Indiquez votre nom.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "E-mail invalide.";
    if (v.message.trim().length < 10) x.message = "Au moins 10 caractères.";
    setErr(x);
    if (!Object.keys(x).length) setSent(true);
  };

  const infos = [[ICONS.pin, "Adresse", "Ngaoundéré, Cameroun"], [ICONS.phone, "Téléphone", "+237 6XX XX XX XX"], [ICONS.mail, "E-mail", "contact@dermaorient.com"]];

  return (
    <section id="contact" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-5 pb-24 md:grid-cols-2 md:items-center">
      <Reveal>
        <p className="mb-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">Contact</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Une question ? Écrivez-nous</h2>
        <p className="mt-3 max-w-sm text-sm text-slate-500 dark:text-slate-400">Notre équipe médicale et technique vous répond rapidement pour tout renseignement, démonstration ou partenariat institutionnel.</p>
        <ul className="mt-8 space-y-5">
          {infos.map(([ic, l, t]) => (
            <li key={l} className="flex items-center gap-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"><Icon d={ic} className="h-4 w-4" /></span>
              <div><p className="text-[10px] font-semibold uppercase text-slate-400">{l}</p><p className="text-sm text-slate-800 dark:text-slate-100">{t}</p></div>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={150}>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-[#16211f]">
          {sent ? (
            <p className="py-10 text-center text-sm text-slate-700 dark:text-slate-200">Message envoyé. Merci {v.nom}, nous vous répondons très vite.</p>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nom" error={err.nom}><input value={v.nom} onChange={(e) => setV({ ...v, nom: e.target.value })} placeholder="Votre nom" className={inputCls} /></Field>
                <Field label="E-mail" error={err.email}><input type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} placeholder="vous@exemple.com" className={inputCls} /></Field>
              </div>
              <Field label="Message" error={err.message}><textarea rows={4} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} placeholder="Comment pouvons-nous vous aider ?" className={inputCls} /></Field>
              <button type="submit" className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-emerald-700 active:scale-[0.98]">Envoyer le message</button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- footer ---------- */

function Footer({ go, goTo }) {
  const link = "block text-left text-xs text-slate-500 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400";
  const title = "mb-3 text-[11px] font-bold uppercase tracking-wide text-slate-900 dark:text-white";
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#0c1514]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo onClick={() => go("home")} />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">Application dermatologique assistée par IA. Un outil d'aide, jamais un diagnostic médical. Nous mettons la technologie au service de la prévention précoce.</p>
          <div className="mt-4 flex gap-2">
            {["in", "X", "yt"].map((s) => <span key={s} className="grid h-7 w-7 cursor-pointer place-items-center rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600 transition hover:bg-emerald-500/15 hover:text-emerald-600 dark:bg-white/5 dark:text-slate-300">{s}</span>)}
          </div>
        </div>
        <div>
          <h4 className={title}>Navigation</h4>
          <div className="space-y-2">
            {NAV.map(([l, id]) => <button key={id} onClick={() => goTo(id)} className={link}>{l}</button>)}
          </div>
        </div>
        <div>
          <h4 className={title}>Application</h4>
          <div className="space-y-2">
            <button onClick={() => go("signup")} className={link}>Commencer</button>
            <button onClick={() => go("connexion")} className={link}>Connexion</button>
            <button onClick={() => goTo("guides")} className={link}>Conseils peau</button>
            <button onClick={() => goTo("guides")} className={link}>Dossiers maladies</button>
          </div>
        </div>
        <div>
          <h4 className={title}>Nous contacter</h4>
          <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <li>Ngaoundéré, Cameroun</li><li>+237 6XX XX XX XX</li><li>contact@dermaorient.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-[11px] text-slate-500 dark:text-slate-400">
          <p>© 2026 DermaOrient · Application créée par Code Nova Familly.</p>
          <p className="flex gap-4"><span>Mentions légales</span><span>Confidentialité</span><span>Conditions d'utilisation</span></p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- inscription / connexion ---------- */

function AuthForm({ mode, go }) {
  const signup = mode === "signup";
  const [v, setV] = useState({ nom: "", email: "", mdp: "", mdp2: "", ok: false });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState({});
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (signup && !v.nom.trim()) x.nom = "Indiquez votre nom.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = "Entrez une adresse e-mail valide.";
    if (v.mdp.length < 8) x.mdp = "8 caractères minimum.";
    if (signup && v.mdp2 !== v.mdp) x.mdp2 = "Les mots de passe ne correspondent pas.";
    if (signup && !v.ok) x.ok = "Vous devez accepter les conditions.";
    setErr(x);
    if (!Object.keys(x).length) {
      if (signup) {
        localStorage.setItem("dermaorient-name", v.nom.trim());
        localStorage.setItem("dermaorient-email", v.email.trim());
      }
      go("dashboard");
    } // transition vers l’espace patient
  };

  return (
    <form onSubmit={submit} noValidate className="mx-auto w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-7 shadow-lg dark:border-white/10 dark:bg-[#16211f]">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">{signup ? "Créer mon compte" : "Se connecter"}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{signup ? "Gratuit, en moins d'une minute." : "Retrouvez vos analyses et votre historique."}</p>
      </div>
      {signup && <Field label="Nom complet" error={err.nom}><input value={v.nom} onChange={set("nom")} placeholder="Votre nom" className={inputCls} /></Field>}
      <Field label="E-mail" error={err.email}><input type="email" value={v.email} onChange={set("email")} placeholder="vous@exemple.com" className={inputCls} /></Field>
      <Field label="Mot de passe" error={err.mdp}>
        <div className="relative">
          <input type={show ? "text" : "password"} value={v.mdp} onChange={set("mdp")} placeholder="••••••••" className={`${inputCls} pr-24`} />
          <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-emerald-600 dark:text-emerald-400">{show ? "Masquer" : "Afficher"}</button>
        </div>
      </Field>
      {signup && <Field label="Confirmer le mot de passe" error={err.mdp2}><input type={show ? "text" : "password"} value={v.mdp2} onChange={set("mdp2")} placeholder="••••••••" className={inputCls} /></Field>}
      {signup && (
        <div>
          <label className="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
            <input type="checkbox" checked={v.ok} onChange={set("ok")} className="mt-0.5 h-4 w-4 accent-emerald-600" />
            J'accepte les conditions d'utilisation et je comprends que DermaOrient ne remplace pas un médecin.
          </label>
          {err.ok && <p className="mt-1.5 text-xs text-rose-500">{err.ok}</p>}
        </div>
      )}
      <button type="submit" className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-emerald-700 active:scale-[0.98]">{signup ? "Créer mon compte" : "Connexion"}</button>
      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        {signup ? "Déjà un compte ?" : "Pas encore de compte ?"}{" "}
        <button type="button" onClick={() => go(signup ? "connexion" : "signup")} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">{signup ? "Connexion" : "Commencer"}</button>
      </p>
    </form>
  );
}

/* ---------- formulaire d'analyse ---------- */

function AnalyseForm({ go }) {
  const [photo, setPhoto] = useState(null);
  const [f, setF] = useState({ zone: "", duree: "", age: "", symptomes: [], consent: false });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const toggle = (s) => setF((p) => ({ ...p, symptomes: p.symptomes.includes(s) ? p.symptomes.filter((x) => x !== s) : [...p.symptomes, s] }));
  const onFile = (e) => { const file = e.target.files?.[0]; if (file) setPhoto(URL.createObjectURL(file)); };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!photo) err.photo = "Ajoutez une photo de la zone concernée.";
    if (!f.zone) err.zone = "Choisissez la zone du corps.";
    if (!f.consent) err.consent = "Vous devez accepter pour lancer l'analyse.";
    setErrors(err);
    if (!Object.keys(err).length) setDone(true);
  };

  if (done)
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center dark:border-white/10 dark:bg-[#16211f]">
        <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"><Icon d={ICONS.shield} className="h-6 w-6" /></span>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analyse envoyée</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Vos résultats arrivent dans quelques secondes. Rappel : ils orientent, ils ne remplacent pas un avis médical.</p>
        <button onClick={() => go("home")} className="mt-6 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-95">Retour à l'accueil</button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Nouvelle analyse</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Une photo nette, en lumière naturelle, avec la zone centrée.</p>
      </div>
      <div>
        <label className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition hover:border-emerald-500 ${errors.photo ? "border-rose-400" : "border-slate-300 dark:border-white/15"}`}>
          {photo ? <img src={photo} alt="Aperçu de la zone à analyser" className="h-48 w-48 rounded-xl object-cover" /> : (
            <>
              <Icon d={ICONS.upload} className="h-7 w-7 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Prendre ou choisir une photo</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">JPG ou PNG, 10 Mo maximum</span>
            </>
          )}
          <input type="file" accept="image/*" capture="environment" onChange={onFile} className="sr-only" />
        </label>
        {errors.photo && <p className="mt-1.5 text-xs text-rose-500">{errors.photo}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Zone du corps" error={errors.zone}>
          <select value={f.zone} onChange={(e) => setF({ ...f, zone: e.target.value })} className={inputCls}><option value="">Choisir…</option>{ZONES.map((z) => <option key={z}>{z}</option>)}</select>
        </Field>
        <Field label="Depuis combien de temps ?">
          <select value={f.duree} onChange={(e) => setF({ ...f, duree: e.target.value })} className={inputCls}><option value="">Choisir…</option>{["Moins d'une semaine", "1 à 4 semaines", "1 à 6 mois", "Plus de 6 mois"].map((d) => <option key={d}>{d}</option>)}</select>
        </Field>
        <Field label="Âge (facultatif)"><input type="number" min="0" max="120" value={f.age} onChange={(e) => setF({ ...f, age: e.target.value })} placeholder="Ex. 28" className={inputCls} /></Field>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-200">Symptômes observés</legend>
        <div className="flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => {
            const on = f.symptomes.includes(s);
            return <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={on} className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition active:scale-95 ${on ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-slate-600 hover:border-emerald-500 dark:border-white/15 dark:text-slate-300"}`}>{s}</button>;
          })}
        </div>
      </fieldset>
      <div>
        <label className="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
          <input type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-0.5 h-4 w-4 accent-emerald-600" />
          Je comprends que DermaOrient oriente mais ne pose aucun diagnostic, et j'accepte le traitement chiffré de ma photo.
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-rose-500">{errors.consent}</p>}
      </div>
      <div className="flex gap-3">
        <button type="submit" className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-95">Lancer l'analyse</button>
        <button type="button" onClick={() => go("home")} className="rounded-lg border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5">Annuler</button>
      </div>
    </form>
  );
}

/* ---------- application ---------- */

export default function App() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState(() => new URLSearchParams(window.location.search).get("demo") === "dashboard" ? "dashboard" : "home"); // home | signup | connexion | dashboard | analyse
  const [menu, setMenu] = useState(false);

  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);

  const go = (p) => { setPage(p); setMenu(false); window.scrollTo({ top: 0 }); };
  const goTo = (id) => {
    setMenu(false);
    if (page !== "home") setPage("home");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), page === "home" ? 0 : 80);
  };

  if (page === "dashboard") return <Dashboard onLogout={() => { document.documentElement.classList.remove("dark"); setDark(false); setPage("home"); }} />;
  return (
    <div className="min-h-screen bg-slate-50 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-slate-900 transition-colors duration-300 dark:bg-[#0c1514] dark:text-white">
      <div>
        <Header dark={dark} setDark={setDark} go={go} goTo={goTo} menu={menu} setMenu={setMenu} />
        {page === "home" ? (
          <main key="home" className="animate-fade-up">
            <Hero go={go} goTo={goTo} />
            <Marquee />
            <GuideSpotlight go={go} />
            <Steps />
            <Features />
            <Testimonials />
            <CtaBand go={go} />
            <ContactSection />
            <SkinExplorer />
          </main>
        ) : (
          <main key={page} className="animate-fade-up px-5 py-12">
            {page === "analyse" ? <AnalyseForm go={go} /> : <AuthForm mode={page} go={go} />}
          </main>
        )}
        <Footer go={go} goTo={goTo} />
      </div>
    </div>
  );
}
