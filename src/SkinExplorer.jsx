import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Layers3, X, ZoomIn } from "lucide-react";

const STAGES = [
  {
    label: "Vue d’ensemble",
    title: "La peau, en coupe",
    description: "Une première vue pour situer les grandes zones : l’épiderme, le derme et l’hypoderme.",
    focus: "Les trois grandes couches",
  },
  {
    label: "Épiderme",
    title: "La couche externe",
    description: "L’épiderme forme la partie la plus externe de la peau. Le dessin montre plusieurs rangées de cellules, de façon simplifiée.",
    focus: "Épiderme",
  },
  {
    label: "Derme",
    title: "Le tissu de soutien",
    description: "Sous l’épiderme, le derme est représenté avec des fibres et un petit vaisseau, parmi ses structures possibles.",
    focus: "Derme",
  },
  {
    label: "Hypoderme",
    title: "La couche profonde",
    description: "Plus en profondeur, l’hypoderme est illustré par des cellules graisseuses schématiques.",
    focus: "Hypoderme",
  },
  {
    label: "Une cellule",
    title: "Zoom sur une cellule cutanée",
    description: "Pour terminer, la vue revient à l’épiderme et s’approche d’une cellule avec son noyau et de petits granules illustratifs.",
    focus: "Cellule de l’épiderme",
  },
];

function SkinIllustration({ stage }) {
  if (stage === 0) {
    return (
      <div role="img" aria-label="Coupe schématique montrant l’épiderme, le derme et l’hypoderme" className="skin-scene-enter relative h-[250px] overflow-hidden rounded-3xl border border-white/10 bg-[#10201e] sm:h-[330px]">
        <div className="absolute inset-x-5 top-[11%] h-[20%] rounded-t-[2rem] border-b-[5px] border-[#81483d] bg-gradient-to-b from-[#e8bd91] to-[#bd735d] sm:inset-x-8">
          <span className="absolute left-4 top-2 rounded-full bg-black/15 px-2.5 py-1 text-[9px] font-bold text-white sm:text-[10px]">ÉPIDERME</span>
          <div className="absolute inset-x-4 bottom-2 flex gap-1.5 sm:gap-2">{Array.from({ length: 9 }, (_, i) => <span key={i} className="h-5 flex-1 rounded-full border border-[#7e483d]/30 bg-[#e7aa85]/80 sm:h-7" />)}</div>
        </div>
        <div className="absolute inset-x-5 top-[31%] h-[37%] border-b border-white/10 bg-gradient-to-b from-[#a7574e] via-[#834447] to-[#673b42] sm:inset-x-8">
          <span className="absolute left-4 top-3 rounded-full bg-black/15 px-2.5 py-1 text-[9px] font-bold text-white sm:text-[10px]">DERME</span>
          <svg viewBox="0 0 500 110" preserveAspectRatio="none" className="absolute inset-x-0 bottom-2 h-16 w-full opacity-55" aria-hidden="true">
            <path d="M0 30 C55 0 95 65 150 35 S245 5 300 42 405 77 500 24" fill="none" stroke="#f2c7aa" strokeWidth="3" />
            <path d="M0 74 C65 48 95 98 165 67 S255 38 325 75 426 95 500 62" fill="none" stroke="#f5d5bb" strokeWidth="2" />
          </svg>
          <span className="absolute bottom-3 right-[18%] h-10 w-2 rounded-full bg-rose-300/80 sm:h-14" />
        </div>
        <div className="absolute inset-x-5 bottom-[7%] top-[68%] overflow-hidden rounded-b-3xl bg-gradient-to-b from-[#b57a45] to-[#765139] sm:inset-x-8">
          <span className="absolute left-4 top-2 rounded-full bg-black/15 px-2.5 py-1 text-[9px] font-bold text-white sm:text-[10px]">HYPODERME</span>
          <div className="absolute inset-x-4 bottom-[-18px] flex justify-center gap-2 sm:gap-4">{Array.from({ length: 7 }, (_, i) => <span key={i} className="h-12 w-12 rounded-full border-2 border-[#f4cb77]/70 bg-[#e9b75d]/70 sm:h-16 sm:w-16" />)}</div>
        </div>
        <div className="absolute right-[19%] top-[1%] h-[25%] w-1.5 rounded-full bg-[#392c29] shadow-[0_0_0_4px_rgba(57,44,41,0.15)]" />
        <span className="absolute bottom-3 right-3 rounded-lg border border-white/10 bg-black/25 px-2 py-1 text-[8px] text-white/75">Illustration schématique</span>
      </div>
    );
  }

  if (stage === 1) {
    return (
      <div role="img" aria-label="Illustration schématique de cellules en rangées dans l’épiderme" className="skin-scene-enter relative h-[250px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#402f32] via-[#6c4141] to-[#182a25] p-5 sm:h-[330px] sm:p-8">
        <span className="absolute left-5 top-4 rounded-full border border-white/10 bg-black/15 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-white/80">ÉPIDERME · VUE RAPPROCHÉE</span>
        <div className="absolute inset-x-5 bottom-[14%] top-[25%] flex flex-col justify-end gap-1.5 sm:inset-x-9 sm:gap-2">
          {[0, 1, 2].map((row) => <div key={row} className={`flex justify-center gap-1.5 sm:gap-2 ${row === 2 ? "px-[13%]" : ""}`}>
            {Array.from({ length: row === 2 ? 5 : 7 }, (_, i) => <span key={i} className={`relative h-10 flex-1 rounded-[45%_45%_30%_30%] border border-[#f4d4bd]/40 shadow-inner sm:h-14 ${row === 0 ? "bg-[#d79278]" : row === 1 ? "bg-[#b97063]" : "bg-[#9d5b57]"}`}><i className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#56373d]/80 sm:h-2.5 sm:w-2.5" /></span>)}
          </div>)}
        </div>
        <div className="skin-orbit absolute bottom-[7%] left-1/2 h-3 w-28 -translate-x-1/2 rounded-full bg-emerald-300/25 blur-md" />
        <span className="absolute bottom-3 right-4 text-[9px] text-white/60">Cellules dessinées sans échelle réelle</span>
      </div>
    );
  }

  if (stage === 2) {
    return (
      <div role="img" aria-label="Illustration schématique de fibres et d’un vaisseau dans le derme" className="skin-scene-enter relative h-[250px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#402b35] via-[#683b45] to-[#172824] sm:h-[330px]">
        <span className="absolute left-5 top-4 z-10 rounded-full border border-white/10 bg-black/15 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-white/80">DERME · FIBRES ET VAISSEAU</span>
        <svg viewBox="0 0 700 330" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M-30 115 C80 40 145 200 270 120 S445 60 535 140 650 160 730 92" fill="none" stroke="#f2c6b0" strokeOpacity=".75" strokeWidth="8" />
          <path d="M-20 170 C85 115 140 260 265 180 S430 130 530 205 650 220 720 160" fill="none" stroke="#e6a79c" strokeOpacity=".8" strokeWidth="5" />
          <path d="M-15 225 C85 160 170 300 275 228 S438 185 530 252 650 270 720 210" fill="none" stroke="#f5d9c2" strokeOpacity=".55" strokeWidth="3" />
          <path d="M180 330 C180 276 211 256 250 236 C281 220 305 223 322 245" fill="none" stroke="#de7771" strokeWidth="13" strokeLinecap="round" />
          <path d="M180 330 C180 276 211 256 250 236 C281 220 305 223 322 245" fill="none" stroke="#ffb3a0" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-[17%] left-[42%] rounded-full border border-rose-200/30 bg-[#6e292f]/80 px-3 py-1.5 text-[9px] font-semibold text-rose-100">Petit vaisseau</span>
        <span className="absolute bottom-3 right-4 text-[9px] text-white/60">Schéma pédagogique · non à l’échelle</span>
      </div>
    );
  }

  if (stage === 3) {
    return (
      <div role="img" aria-label="Illustration schématique de cellules graisseuses dans l’hypoderme" className="skin-scene-enter relative h-[250px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#392c25] via-[#705034] to-[#182822] p-5 sm:h-[330px] sm:p-8">
        <span className="absolute left-5 top-4 rounded-full border border-white/10 bg-black/15 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-white/80">HYPODERME · VUE RAPPROCHÉE</span>
        <div className="absolute inset-x-5 bottom-5 top-[23%] flex flex-wrap content-center justify-center gap-2 sm:inset-x-10 sm:gap-3">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className={`skin-adipocyte relative grid h-12 w-12 place-items-center rounded-[44%_56%_52%_48%] border-2 border-[#f5d78f]/60 bg-gradient-to-br from-[#f1cd77]/90 to-[#c68a48]/90 shadow-[inset_-5px_-6px_14px_rgba(130,80,35,0.22)] sm:h-[72px] sm:w-[72px] ${i % 3 === 0 ? "rotate-12" : i % 3 === 1 ? "-rotate-6" : "rotate-2"}`}><i className="h-3 w-3 rounded-full bg-[#995a3d]/70 sm:h-4 sm:w-4" /></span>)}
        </div>
        <span className="absolute bottom-3 right-4 text-[9px] text-white/60">Volumes simplifiés, pas de proportion anatomique</span>
      </div>
    );
  }

  return (
    <div role="img" aria-label="Cellule cutanée schématique avec noyau et petits granules" className="skin-scene-enter relative grid h-[250px] place-items-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#302f47] via-[#543b55] to-[#142521] sm:h-[330px]">
      <div className="skin-cell-breathe relative grid h-44 w-44 place-items-center rounded-[46%_54%_50%_48%] border-[3px] border-[#f3d5c3]/80 bg-gradient-to-br from-[#d78d78]/95 via-[#bd7168]/90 to-[#8a535e]/95 shadow-[0_0_60px_rgba(237,165,137,0.2),inset_-12px_-12px_30px_rgba(73,41,51,0.25)] sm:h-60 sm:w-60">
        <div className="absolute left-[37%] top-[35%] h-[28%] w-[28%] rounded-full border border-[#f5dba7]/70 bg-[#746083]/90 shadow-[inset_0_0_14px_rgba(31,28,55,0.5)]"><span className="absolute left-[42%] top-[42%] h-3 w-3 rounded-full bg-[#d4a6c3]" /></div>
        {[[22, 32], [67, 23], [72, 58], [28, 69], [51, 18], [17, 53], [58, 78], [82, 42]].map(([left, top], i) => <i key={i} className="absolute h-2.5 w-2.5 rounded-full border border-amber-100/70 bg-[#6b3e46] shadow-[0_0_8px_rgba(255,214,160,0.5)] sm:h-3 sm:w-3" style={{ left: `${left}%`, top: `${top}%` }} />)}
        <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[9px] font-semibold text-white/80">Granules illustratifs</span>
      </div>
      <span className="absolute bottom-3 right-4 text-[9px] text-white/60">Une cellule schématique · pas à l’échelle</span>
    </div>
  );
}

export default function SkinExplorer() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState(0);
  const launcherRef = useRef(null);
  const closeRef = useRef(null);
  const stageInfo = STAGES[stage];

  const closeExplorer = () => {
    setOpen(false);
    window.requestAnimationFrame(() => launcherRef.current?.focus());
  };

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeExplorer();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(document.querySelectorAll("[data-skin-dialog] button:not(:disabled)"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const openExplorer = () => {
    setStage(0);
    setOpen(true);
  };

  return (
    <>
      <section id="explorer-peau" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 pt-8 sm:pb-24">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#24463d] bg-[#0d1b19] px-6 py-8 text-white shadow-[0_28px_80px_rgba(12,55,43,0.22)] sm:px-9 sm:py-10 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8 lg:px-12">
          <div className="skin-orbit pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200"><Layers3 size={13} /> Exploration interactive</span>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">Et si l’on zoomait au cœur de la peau&nbsp;?</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">Parcourez ses grandes couches, puis approchez-vous d’une cellule dans une expérience visuelle courte et guidée.</p>
            <button ref={launcherRef} onClick={openExplorer} className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-extrabold text-[#073b2e] shadow-lg shadow-emerald-950/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-300 active:scale-95">
              <ZoomIn size={18} /> Entrer dans l’exploration <ChevronRight size={16} />
            </button>
            <p className="mt-3 text-[10px] text-slate-400">Schéma pédagogique, non à l’échelle · 5 étapes</p>
          </div>

          <div aria-hidden="true" className="relative mx-auto mt-8 h-48 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#152a26] to-[#17201e] p-4 lg:mt-0">
            <div className="skin-orbit absolute -right-5 -top-10 h-36 w-36 rounded-full bg-emerald-300/10 blur-2xl" />
            <div className="absolute inset-x-5 top-[18%] h-[22%] rounded-t-[1.5rem] border-b-4 border-[#875042] bg-gradient-to-b from-[#e9bf92] to-[#c77a62]"><span className="absolute left-3 top-2 text-[8px] font-extrabold tracking-widest text-white/90">ÉPIDERME</span></div>
            <div className="absolute inset-x-5 top-[40%] h-[32%] bg-gradient-to-b from-[#a85751] to-[#693e43]"><span className="absolute left-3 top-2 text-[8px] font-extrabold tracking-widest text-white/90">DERME</span><div className="absolute bottom-2 left-[40%] h-5 w-1 rounded-full bg-rose-300/80" /></div>
            <div className="absolute inset-x-5 bottom-[9%] top-[72%] overflow-hidden rounded-b-[1.5rem] bg-gradient-to-b from-[#bb8149] to-[#775238]"><div className="absolute inset-x-5 -bottom-5 flex justify-center gap-2">{Array.from({ length: 5 }, (_, i) => <span key={i} className="h-9 w-9 rounded-full border border-[#f6d889]/70 bg-[#e9b75d]/80" />)}</div></div>
            <div className="absolute right-[24%] top-[7%] h-[31%] w-1 rounded-full bg-[#382c28]" />
            <span className="absolute bottom-2 right-3 rounded-full border border-white/10 bg-black/25 px-2 py-1 text-[8px] text-white/70">Approchez-vous, étape par étape</span>
          </div>
        </div>
      </section>

      {open && createPortal(
        <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-[#06110f]/95 p-3 backdrop-blur-md sm:p-6">
          <div data-skin-dialog role="dialog" aria-modal="true" aria-labelledby="skin-dialog-title" aria-describedby="skin-dialog-description" className="animate-fade-up motion-reduce:animate-none relative my-auto w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d1918] text-white shadow-2xl sm:rounded-[2rem]">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-400/[0.08] to-transparent" />
            <header className="relative flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 sm:py-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-400/10 text-emerald-200"><Layers3 size={19} /></span>
                <div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-200/80">Exploration de la peau</p><p className="mt-0.5 truncate text-xs text-slate-400">Étape {String(stage + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}</p></div>
              </div>
              <button ref={closeRef} onClick={closeExplorer} aria-label="Fermer l’exploration" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"><X size={18} /></button>
            </header>

            <div className="relative grid gap-5 p-4 sm:gap-7 sm:p-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-9">
              <div className="order-2 lg:order-1">
                <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200"><span className="grid h-6 w-6 place-items-center rounded-lg bg-emerald-400/10"><ZoomIn size={13} /></span>{stageInfo.focus}</div>
                <div aria-live="polite" aria-atomic="true">
                  <h1 id="skin-dialog-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">{stageInfo.title}</h1>
                  <p id="skin-dialog-description" className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">{stageInfo.description}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-1" role="group" aria-label="Étapes de l’exploration">
                  {STAGES.map((item, index) => <button key={item.label} type="button" aria-label={`Afficher l’étape ${index + 1} : ${item.label}`} aria-pressed={stage === index} onClick={() => setStage(index)} className="grid h-10 w-10 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"><span className={`h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${stage === index ? "w-8 bg-emerald-300" : index < stage ? "w-2.5 bg-emerald-500/60" : "w-2.5 bg-white/20 hover:bg-white/40"}`} /></button>)}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <button onClick={() => setStage((current) => Math.max(0, current - 1))} disabled={stage === 0} className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-35"><ChevronLeft size={15} /> Précédent</button>
                  <button onClick={() => setStage((current) => current === STAGES.length - 1 ? 0 : current + 1)} className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-extrabold text-[#073b2e] transition hover:-translate-y-0.5 hover:bg-emerald-300 active:scale-95">
                    {stage === STAGES.length - 1 ? <><ZoomIn size={15} /> Recommencer</> : <><ZoomIn size={15} /> Zoomer encore <ChevronRight size={14} /></>}
                  </button>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <SkinIllustration key={stage} stage={stage} />
              </div>
            </div>
            <footer className="relative border-t border-white/10 px-5 py-3.5 sm:px-8">
              <p className="text-[10px] leading-relaxed text-slate-400">Illustration schématique à but pédagogique : les formes, tailles et distances ne sont pas à l’échelle et ne représentent pas un examen médical.</p>
            </footer>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
