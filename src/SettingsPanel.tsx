import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, Check, HardDrive, Info, Languages, LockKeyhole, Save, Settings, SlidersHorizontal, UserRound } from "lucide-react";

export type Profile = { name: string; email: string; phone: string; birthDate: string };
export type Language = "fr" | "en";
export type Palette = "forest" | "sage";
export type FontSize = "small" | "standard" | "large";
export type SettingsTab = "profile" | "language" | "about" | "preferences" | "privacy" | "storage";

type Props = {
  profile: Profile;
  onSaveProfile: (profile: Profile) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
  palette: Palette;
  onPaletteChange: (palette: Palette) => void;
  fontSize: FontSize;
  onFontSizeChange: (size: FontSize) => void;
  analysisCount: number;
  onClearHistory: () => void;
  initialTab?: SettingsTab;
  onBack: () => void;
};

const copy = {
  fr: {
    title: "Paramètres", sub: "Gérez votre profil et les préférences de votre espace santé.", back: "Retour au tableau de bord", save: "Enregistrer les modifications", saved: "Modifications enregistrées.",
    profile: "Profil", language: "Langues", about: "À propos", preferences: "Préférences", privacy: "Confidentialité", storage: "Stockage",
    profileSub: "Vos informations personnelles", languageSub: "Langue de l’interface", aboutSub: "Application et informations médicales", prefSub: "Apparence et accessibilité", privacySub: "Vos données et consentements", storageSub: "Photos et historique",
    fullName: "Nom complet", email: "Adresse e-mail", phone: "Téléphone", birth: "Date de naissance", placeholderName: "Votre nom", placeholderPhone: "+33 6 00 00 00 00", languageLabel: "Langue de l’interface", french: "Français", english: "Anglais", languageNote: "Le choix est enregistré sur cet appareil.",
    paletteLabel: "Palette de verts", forest: "Forêt", forestDescription: "Vert profond, proche de la palette d’origine", sage: "Sauge", sageDescription: "Vert doux et plus clair", fontLabel: "Taille du texte", small: "Petite", standard: "Normale", large: "Grande", preview: "Aperçu du texte", privacyTitle: "Contrôle de vos données", analytics: "Données d’utilisation anonymisées", analyticsSub: "Aider à améliorer l’application sans vous identifier.", reminders: "Rappels de suivi", remindersSub: "Recevoir des rappels pour reprendre une analyse plus tard.", privacyNote: "Les photos de cette démonstration restent dans votre navigateur. Aucun diagnostic médical n’est établi.",
    storageTitle: "Utilisation du stockage", history: "Analyses dans l’historique", photos: "Photos locales", storageNote: "Dans cette version de démonstration, les données sont conservées localement dans le navigateur.", clear: "Effacer l’historique", clearDone: "Historique effacé.", appVersion: "Version", aboutText: "DermaOrient est un outil d’aide à l’orientation dermatologique. Il ne remplace ni une consultation ni un diagnostic médical.", contact: "Assistance", credits: "Crédits mensuels", close: "Fermer",
  },
  en: {
    title: "Settings", sub: "Manage your profile and health-space preferences.", back: "Back to dashboard", save: "Save changes", saved: "Changes saved.",
    profile: "Profile", language: "Language", about: "About", preferences: "Preferences", privacy: "Privacy", storage: "Storage",
    profileSub: "Your personal information", languageSub: "Interface language", aboutSub: "Application and health information", prefSub: "Appearance and accessibility", privacySub: "Your data and consents", storageSub: "Photos and history",
    fullName: "Full name", email: "Email address", phone: "Phone", birth: "Date of birth", placeholderName: "Your name", placeholderPhone: "+1 555 0100", languageLabel: "Interface language", french: "French", english: "English", languageNote: "Your choice is saved on this device.",
    paletteLabel: "Green palette", forest: "Forest", forestDescription: "Deep green, close to the original palette", sage: "Sage", sageDescription: "Softer, lighter green", fontLabel: "Text size", small: "Small", standard: "Standard", large: "Large", preview: "Text preview", privacyTitle: "Your data controls", analytics: "Anonymous usage data", analyticsSub: "Help improve the app without identifying you.", reminders: "Follow-up reminders", remindersSub: "Receive reminders to continue an analysis later.", privacyNote: "In this demo, photos remain in your browser. No medical diagnosis is produced.",
    storageTitle: "Storage usage", history: "Analyses in history", photos: "Local photos", storageNote: "In this demo version, data is stored locally in your browser.", clear: "Clear history", clearDone: "History cleared.", appVersion: "Version", aboutText: "DermaOrient is a dermatology orientation aid. It does not replace a medical consultation or diagnosis.", contact: "Support", credits: "Monthly credits", close: "Close",
  },
};

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (value: boolean) => void; label: string; description: string }) {
  return <div className="flex items-center justify-between gap-4 border-b border-[#ececf1] py-4 last:border-0"><div><p className="text-[13px] font-bold text-[#25313b]">{label}</p><p className="mt-1 text-[11px] leading-5 text-[#69737c]">{description}</p></div><button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? "bg-[#087f62]" : "bg-[#cbd2d0]"}`}><span className={`absolute top-1 size-4 rounded-full bg-white shadow transition ${checked ? "left-6" : "left-1"}`} /></button></div>;
}

export default function SettingsPanel({ profile, onSaveProfile, language, onLanguageChange, palette, onPaletteChange, fontSize, onFontSizeChange, analysisCount, onClearHistory, initialTab = "profile", onBack }: Props) {
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const [draft, setDraft] = useState(profile);
  const [saved, setSaved] = useState(false);
  const [analytics, setAnalytics] = useState(() => localStorage.getItem("dermaorient-analytics") !== "off");
  const [reminders, setReminders] = useState(() => localStorage.getItem("dermaorient-reminders") === "on");
  const t = copy[language];
  useEffect(() => setDraft(profile), [profile]);
  const nav = [
    ["profile", UserRound, t.profile, t.profileSub], ["language", Languages, t.language, t.languageSub],
    ["preferences", SlidersHorizontal, t.preferences, t.prefSub], ["privacy", LockKeyhole, t.privacy, t.privacySub],
    ["storage", HardDrive, t.storage, t.storageSub], ["about", Info, t.about, t.aboutSub],
  ] as const;
  const submit = (event: FormEvent) => { event.preventDefault(); onSaveProfile(draft); setSaved(true); window.setTimeout(() => setSaved(false), 2500); };
  const panelTitle = nav.find(([id]) => id === tab)?.[2] ?? t.profile;
  const panelDescription = nav.find(([id]) => id === tab)?.[3] ?? t.profileSub;

  return <div className="mx-auto max-w-[940px] pb-12">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div><p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#087f62]">DermaOrient</p><h1 className="mt-2 text-[28px] font-extrabold tracking-[-0.04em] text-[#17212b]">{t.title}</h1><p className="mt-2 text-[13px] text-[#69737c]">{t.sub}</p></div>
      <button onClick={onBack} className="inline-flex items-center gap-2 rounded-[8px] border border-[#dce5e1] bg-white px-3 py-2 text-[12px] font-bold text-[#087f62] hover:bg-[#f8fbfa]"><ArrowLeft size={14} /> {t.back}</button>
    </div>
    <div className="grid gap-5 lg:grid-cols-[230px_1fr]">
      <nav className="h-fit rounded-[12px] border border-[#e7e8ee] bg-white p-2 shadow-[0_7px_20px_rgba(55,57,92,0.035)]" aria-label={t.title}>
        {nav.map(([id, Icon, label, description]) => <button key={id} onClick={() => setTab(id)} className={`flex w-full items-start gap-2.5 rounded-[8px] px-3 py-2.5 text-left transition ${tab === id ? "bg-[#ececfc] text-[#242846]" : "text-[#52616a] hover:bg-[#f7f8fa]"}`}><Icon size={15} className="mt-0.5 shrink-0" /><span><span className="block text-[12px] font-bold">{label}</span><span className="mt-0.5 block text-[10px] leading-4 opacity-75">{description}</span></span></button>)}
      </nav>
      <section className="min-h-[420px] rounded-[12px] border border-[#e7e8ee] bg-white p-5 shadow-[0_7px_20px_rgba(55,57,92,0.035)] sm:p-7">
        <h2 className="text-[18px] font-extrabold text-[#17212b]">{panelTitle}</h2><p className="mt-1 text-[12px] text-[#69737c]">{panelDescription}</p>
        {tab === "profile" && <form onSubmit={submit} className="mt-6 space-y-4">
          {([["name", t.fullName, "text", t.placeholderName], ["email", t.email, "email", "name@example.com"], ["phone", t.phone, "tel", t.placeholderPhone], ["birthDate", t.birth, "date", ""]] as const).map(([key, label, type, placeholder]) => <label key={key} className="block"><span className="mb-1.5 block text-[11px] font-bold text-[#52616a]">{label}</span><input type={type} value={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} placeholder={placeholder} className="w-full rounded-[8px] border border-[#dce5e1] bg-white px-3 py-2.5 text-[13px] text-[#25313b] outline-none transition focus:border-[#087f62] focus:ring-2 focus:ring-[#087f62]/10" /></label>)}
          <div className="flex flex-wrap items-center gap-3 pt-2"><button className="inline-flex items-center gap-2 rounded-[8px] bg-[#087f62] px-4 py-2.5 text-[12px] font-bold text-white hover:bg-[#056e55]"><Save size={14} /> {t.save}</button>{saved && <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#087f62]"><Check size={13} /> {t.saved}</span>}</div>
        </form>}
        {tab === "language" && <div className="mt-6 max-w-md"><label className="mb-2 block text-[11px] font-bold text-[#52616a]">{t.languageLabel}</label><div className="grid grid-cols-2 gap-3">{([["fr", t.french], ["en", t.english]] as const).map(([code, label]) => <button key={code} onClick={() => onLanguageChange(code)} className={`rounded-[9px] border px-4 py-4 text-left transition ${language === code ? "border-[#087f62] bg-[#eaf9f2] text-[#087f62] ring-2 ring-[#087f62]/10" : "border-[#e7e8ee] text-[#52616a] hover:border-[#bce8d5]"}`}><span className="block text-[14px] font-extrabold">{label}</span><span className="mt-1 block text-[10px] opacity-75">{code.toUpperCase()}</span></button>)}</div><p className="mt-4 text-[11px] text-[#69737c]">{t.languageNote}</p></div>}
        {tab === "preferences" && <div className="mt-6 space-y-7">
          <div><p className="mb-3 text-[11px] font-bold text-[#52616a]">{t.paletteLabel}</p><div className="grid gap-3 sm:grid-cols-2">{([["forest", t.forest, t.forestDescription, "#087f62"], ["sage", t.sage, t.sageDescription, "#5b8d69"]] as const).map(([id, label, description, color]) => <button key={id} onClick={() => onPaletteChange(id)} className={`flex items-center gap-3 rounded-[9px] border p-3 text-left transition ${palette === id ? "border-[#087f62] bg-[#f4faf6] ring-2 ring-[#087f62]/10" : "border-[#e7e8ee] hover:border-[#bce8d5]"}`}><span className="size-9 rounded-full shadow-inner" style={{ background: `linear-gradient(135deg, ${color}, #b8f1dc)` }} /><span className="flex-1"><span className="block text-[12px] font-bold text-[#25313b]">{label}</span><span className="mt-1 block text-[10px] text-[#69737c]">{description}</span></span>{palette === id && <Check size={15} className="text-[#087f62]" />}</button>)}</div></div>
          <div><label className="mb-2 block text-[11px] font-bold text-[#52616a]">{t.fontLabel}</label><select value={fontSize} onChange={(event) => onFontSizeChange(event.target.value as FontSize)} className="w-full max-w-sm rounded-[8px] border border-[#dce5e1] bg-white px-3 py-2.5 text-[12px] text-[#25313b]"><option value="small">{t.small}</option><option value="standard">{t.standard}</option><option value="large">{t.large}</option></select><p className={`mt-4 rounded-[8px] bg-[#f8fbfa] p-4 text-[#52616a] ${fontSize === "small" ? "text-[11px]" : fontSize === "large" ? "text-[16px]" : "text-[13px]"}`}>{t.preview}: DermaOrient — orientation dermatologique.</p></div>
        </div>}
        {tab === "privacy" && <div className="mt-5"><p className="mb-2 text-[12px] font-bold text-[#25313b]">{t.privacyTitle}</p><Toggle checked={analytics} onChange={(value) => { setAnalytics(value); localStorage.setItem("dermaorient-analytics", value ? "on" : "off"); }} label={t.analytics} description={t.analyticsSub} /><Toggle checked={reminders} onChange={(value) => { setReminders(value); localStorage.setItem("dermaorient-reminders", value ? "on" : "off"); }} label={t.reminders} description={t.remindersSub} /><p className="mt-5 rounded-[8px] bg-[#f8fbfa] p-4 text-[11px] leading-5 text-[#69737c]">{t.privacyNote}</p></div>}
        {tab === "storage" && <div className="mt-6 space-y-5"><p className="text-[12px] font-bold text-[#25313b]">{t.storageTitle}</p><div className="rounded-[9px] bg-[#f8fbfa] p-4"><div className="flex justify-between text-[11px] text-[#52616a]"><span>{t.history}</span><strong>{analysisCount}</strong></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e4ebe7]"><div className="h-full rounded-full bg-[#087f62]" style={{ width: `${Math.min(100, analysisCount * 8)}%` }} /></div><p className="mt-4 flex justify-between text-[11px] text-[#52616a]"><span>{t.photos}</span><strong>{analysisCount ? `${analysisCount} ${language === "fr" ? "fichier(s)" : "file(s)"}` : "0"}</strong></p></div><p className="text-[11px] leading-5 text-[#69737c]">{t.storageNote}</p><button onClick={onClearHistory} className="rounded-[8px] border border-[#e3b8b5] px-3 py-2 text-[11px] font-bold text-[#a34d59] hover:bg-[#fff0ef]">{t.clear}</button></div>}
        {tab === "about" && <div className="mt-6 space-y-4"><div className="rounded-[9px] bg-[#f8fbfa] p-4"><p className="text-[11px] font-bold text-[#52616a]">DermaOrient</p><p className="mt-1 text-[12px] text-[#69737c]">{t.appVersion} 1.0 · Orientation Santé IA</p></div><p className="text-[12px] leading-6 text-[#52616a]">{t.aboutText}</p><div className="rounded-[9px] border border-[#f1d7a3] bg-[#fffaf0] p-4"><p className="text-[11px] font-bold text-[#8b641f]">Important</p><p className="mt-1 text-[11px] leading-5 text-[#766342]">{language === "fr" ? "En cas de douleur intense, de fièvre ou d’évolution rapide, contactez un professionnel de santé." : "For severe pain, fever, or rapid changes, contact a healthcare professional."}</p></div><p className="text-[11px] text-[#69737c]">{t.contact}: contact@dermaorient.com</p></div>}
      </section>
    </div>
  </div>;
}
