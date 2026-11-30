import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  BookOpen,
  Bot,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  CreditCard,
  FileText,
  Folder,
  FolderOpen,
  History,
  ImagePlus,
  Info,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  MapPin,
  Moon,
  MoreHorizontal,
  Paperclip,
  Plus,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Upload,
  UserRound,
  X,
  Zap,
} from "lucide-react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import ConditionsView from "./ConditionsView";
import { Toaster, toast } from "sonner";
import SettingsPanel, { type FontSize, type Language, type Palette, type Profile } from "./SettingsPanel";


type Section = "dashboard" | "history" | "advice" | "conditions" | "settings";
type AnalysisStatus = "idle" | "analyzing" | "result";
type Vigilance = "Faible" | "Modérée" | "Élevée";

type SelectedImage = {
  name: string;
  url: string;
  file?: File;
  size?: string;
  isDemo?: boolean;
};

type SkinIntake = {
  onsetDate: string;
  onsetUnknown: boolean;
  bodyArea: string;
  symptoms: string[];
  evolution: string;
  appearance: string[];
  previousEpisodes: string;
  triedTreatments: string;
  additionalNotes: string;
};

const emptySkinIntake: SkinIntake = {
  onsetDate: "",
  onsetUnknown: false,
  bodyArea: "",
  symptoms: [],
  evolution: "",
  appearance: [],
  previousEpisodes: "",
  triedTreatments: "",
  additionalNotes: "",
};

type Finding = {
  label: string;
  confidence: number;
  tone: "emerald" | "amber" | "slate";
};

type AnalysisResult = {
  date: string;
  demo?: boolean;
  intake?: SkinIntake;
  vigilance?: Vigilance;
  title: string;
  summary: string;
  findings?: Finding[];
  observations?: string[];
  advice: string[];
};

type HistoryItem = AnalysisResult & {
  id: string;
  image: string;
  imageLabel: string;
};

const DEMO_IMAGE: SelectedImage = {
  name: "photo-exemple.jpg",
  size: "1,8 Mo",
  isDemo: true,
  url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='116' viewBox='0 0 160 116'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23e9c0a1'/%3E%3Cstop offset='1' stop-color='%23a96456'/%3E%3C/linearGradient%3E%3Cfilter id='b'%3E%3CfeGaussianBlur stdDeviation='8'/%3E%3C/filter%3E%3C/defs%3E%3Crect width='160' height='116' fill='%23f2d9c5'/%3E%3Ccircle cx='42' cy='60' r='54' fill='url(%23g)' filter='url(%23b)'/%3E%3Ccircle cx='97' cy='46' r='34' fill='%23dbab8c' opacity='.85'/%3E%3Ccircle cx='104' cy='48' r='10' fill='%23a45d4f' opacity='.5'/%3E%3Cpath d='M0 93c36-17 73 20 160-8v31H0z' fill='%23f7e6d7' opacity='.7'/%3E%3C/svg%3E",
};

const initialHistory: HistoryItem[] = [];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", compact && "gap-2")}>
      <div className="relative grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#087f62] text-white shadow-[0_5px_12px_rgba(8,127,98,0.18)]">
        <ShieldCheck size={17} strokeWidth={2.4} />
        <span className="absolute -bottom-0.5 -right-0.5 grid size-3.5 place-items-center rounded-full border-2 border-white bg-[#b8f1dc] text-[#087f62]">
          <Check size={8} strokeWidth={3} />
        </span>
      </div>
      <div className="leading-none">
        <p className="text-[13px] font-extrabold tracking-[-0.03em] text-[#17212b]">DermaOrient</p>
        {!compact && <p className="mt-1 text-[8px] font-medium tracking-[0.03em] text-[#69737c]">Orientation Santé IA</p>}
      </div>
    </div>
  );
}

function Sidebar({ section, mobileOpen, onSectionChange, onNewAnalysis, onClose, profile, language, onOpenSettings, onLogout, creditsRemaining, creditsTotal }: { section: Section; mobileOpen: boolean; onSectionChange: (section: Section) => void; onNewAnalysis: () => void; onClose: () => void; profile: Profile; language: Language; onOpenSettings: () => void; onLogout: () => void; creditsRemaining: number; creditsTotal: number }) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const t = language === "fr";
  const navItems = [
    { id: "dashboard" as const, label: t ? "Tableau de bord" : "Dashboard", icon: LayoutDashboard },
    { id: "history" as const, label: t ? "Historique des analyses" : "Analysis history", icon: History },
    { id: "advice" as const, label: t ? "Conseils peau" : "Skin care tips", icon: BookOpen },
    { id: "conditions" as const, label: t ? "Maladies fréquentes" : "Common skin conditions", icon: Stethoscope },
  ];

  return (
    <aside className={cn("fixed inset-y-0 left-0 z-50 flex h-screen min-h-screen w-[248px] shrink-0 flex-col overflow-y-auto border-r border-[#ececf1] bg-white transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0", mobileOpen ? "translate-x-0" : "-translate-x-full")}>
      <div className="flex items-start justify-between px-5 pb-4 pt-5">
        <BrandMark />
        <button onClick={onClose} aria-label="Fermer le menu" className="rounded-full p-1.5 text-[#69737c] transition hover:bg-[#eef8f4] hover:text-[#087f62] lg:hidden"><X size={16} /></button>
      </div>
      <div className="px-5 pb-1 lg:hidden"><p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#087f62]">Menu patient</p></div>
      <div className="px-3">
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[9px] font-medium text-[#69737c]">Orientation Santé IA</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e5f9f0] px-2 py-1 text-[8px] font-bold text-[#087f62]">
            <span className="size-1.5 rounded-full bg-[#0ba978]" /> Prototype local
          </span>
        </div>
      </div>

      <div className="px-3">
        <button onClick={() => { onNewAnalysis(); onClose(); }} className="group flex w-full items-center justify-center gap-2 rounded-[7px] bg-[#087f62] px-3 py-3 text-[11px] font-bold text-white shadow-[0_5px_13px_rgba(8,127,98,0.16)] transition hover:bg-[#056e55]">
          <Sparkles size={13} className="transition group-hover:rotate-12" />
          Nouvelle analyse
        </button>
      </div>

      <nav className="mt-3 space-y-1 px-3" aria-label="Navigation principale">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { onSectionChange(id); onClose(); }}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-[7px] px-3 py-2.5 text-left text-[10px] font-medium transition",
              section === id ? "bg-[#ececfc] font-bold text-[#242846]" : "text-[#343d47] hover:bg-[#f6f7fa]",
            )}
          >
            <Icon size={13} strokeWidth={section === id ? 2.4 : 1.8} />
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-auto px-3 pb-16 lg:pb-9">
        <div className="relative">
          <button aria-label={t ? "Profil : ouvrir les paramètres et la déconnexion" : "Profile: open settings and sign out"} aria-expanded={profileMenuOpen} onClick={() => setProfileMenuOpen((open) => !open)} className="w-full rounded-[10px] bg-[#f1effe] px-3 py-3 text-left transition hover:bg-[#e9e7f8] focus:outline-none focus:ring-2 focus:ring-[#087f62]/30">
            <span className="flex items-center gap-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#087f62] text-white"><UserRound size={13} /></span>
              <span className="min-w-0"><span className="block text-[8px] font-semibold uppercase tracking-wide text-[#087f62]">{t ? "Profil" : "Profile"}</span><span className="block truncate text-[10px] font-bold text-[#1c2630]">{profile.name || (t ? "Mon profil" : "My profile")}</span><span className="block truncate text-[8px] font-medium text-[#69737c]">{profile.email || (t ? "Espace patient" : "Patient space")}</span></span>
            </span>
            <span className="mt-3 flex items-center justify-between text-[8px] font-medium text-[#69737c]"><span className="flex items-center gap-1"><Info size={10} /> Démo locale</span><span className="font-bold text-[#087f62]">{t ? "Accès Patient" : "Patient access"}</span></span>
          </button>
          {profileMenuOpen && <div className="absolute bottom-full left-0 right-0 z-[60] mb-2 rounded-[11px] border border-[#e5e8ee] bg-white p-2 shadow-[0_12px_32px_rgba(28,38,48,0.18)]">
            <button onClick={() => { onOpenSettings(); setProfileMenuOpen(false); onClose(); }} className="flex w-full items-center gap-2 rounded-[7px] px-2.5 py-2 text-left text-[10px] font-bold text-[#303942] hover:bg-[#f4f7f6]"><Settings size={13} /> {t ? "Paramètres" : "Settings"}</button>
            <div className="my-1 rounded-[7px] bg-[#f8fbfa] px-2.5 py-2"><div className="flex items-center justify-between text-[9px] font-bold text-[#52616a]"><span className="flex items-center gap-1.5"><CreditCard size={12} /> {t ? "Crédits du mois" : "Monthly credits"}</span><span>{creditsRemaining}/{creditsTotal}</span></div><div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#e4ebe7]"><div className="h-full rounded-full bg-[#087f62]" style={{ width: `${Math.max(0, Math.min(100, creditsRemaining / creditsTotal * 100))}%` }} /></div><p className="mt-1 text-[8px] text-[#69737c]">{t ? "analyses restantes" : "analyses remaining"}</p></div>
            <button onClick={() => { setProfileMenuOpen(false); onLogout(); }} className="flex w-full items-center gap-2 rounded-[7px] px-2.5 py-2 text-left text-[10px] font-bold text-[#a34d59] hover:bg-[#fff0ef]"><LogOut size={13} /> {t ? "Déconnexion" : "Sign out"}</button>
          </div>}
        </div>
      </div>
    </aside>
  );
}

function Topbar({ theme, onOpenMenu, onOpenProfile, onToggleTheme }: { theme: "light" | "dark"; onOpenMenu: () => void; onOpenProfile: () => void; onToggleTheme: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-[58px] items-center justify-between border-b border-[#ececf1] bg-slate-50/95 px-5 backdrop-blur dark:bg-[#071312]/95 lg:px-8">
      <div className="flex items-center gap-2.5 lg:hidden"><button onClick={onOpenMenu} aria-label="Ouvrir le menu" className="rounded-[7px] p-1.5 text-[#4e5964] transition hover:bg-[#eef8f4] hover:text-[#087f62]"><Menu size={18} /></button><BrandMark compact /></div>
      <div className="hidden items-center gap-2 text-[9px] font-medium text-[#69737c] lg:flex">
        <span className="size-1.5 rounded-full bg-[#078866]" /> Session active <span className="font-bold text-[#303b45]">NDO-7824</span>
        <span className="mx-1 text-[#c7cbd0]">•</span>
        <ShieldCheck size={10} className="text-[#087f62]" /> Prototype local
      </div>
      <div className="flex items-center gap-3 text-[#4e5964]">
        <span className="hidden items-center gap-1.5 text-[9px] font-medium text-[#69737c] sm:flex"><Bot size={12} className="text-[#087f62]" /> Démo · modèle IA en préparation</span>
        <button onClick={onToggleTheme} aria-label={theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"} title={theme === "dark" ? "Mode clair" : "Mode sombre"} className="rounded-full p-1.5 transition hover:bg-[#eef8f4] hover:text-[#087f62]">{theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}</button>
        <button aria-label="Aide" className="hidden rounded-full p-1.5 transition hover:bg-[#eef8f4] hover:text-[#087f62] sm:block"><CircleHelp size={14} /></button>
        <button aria-label="Notifications" className="relative rounded-full p-1.5 transition hover:bg-[#eef8f4] hover:text-[#087f62]"><Bell size={14} /><span className="absolute right-1 top-1 size-1.5 rounded-full bg-[#ef9860] ring-2 ring-[#fafafe]" /></button>
        <button aria-label="Ouvrir mon profil" title="Mon profil" onClick={onOpenProfile} className="grid size-7 place-items-center rounded-full bg-[#087f62] text-white shadow-sm transition hover:bg-[#056e55]"><UserRound size={13} /></button>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="text-center">
      {eyebrow && <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#087f62]">{eyebrow}</p>}
      <h1 className="text-[28px] font-extrabold leading-[1.06] tracking-[-0.045em] text-[#17212b] sm:text-[34px]">{title}</h1>
      {description && <p className="mx-auto mt-3 max-w-[520px] text-[11px] leading-5 text-[#69737c]">{description}</p>}
    </div>
  );
}

function ImagePreview({ image, disabled, onRemove, onReplace, onCamera }: { image: SelectedImage; disabled: boolean; onRemove: () => void; onReplace: () => void; onCamera: () => void }) {
  return (
    <div className="flex items-center gap-3 border-b border-[#efeff3] px-3 py-2.5">
      <img src={image.url} alt="Aperçu de la photo sélectionnée" className="size-10 rounded-[7px] object-cover ring-1 ring-black/5" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-[10px] font-bold text-[#26303a]">{image.name}</p>
          <span className="rounded bg-[#d9f7e9] px-1.5 py-0.5 text-[8px] font-bold text-[#087f62]">Prêt</span>
        </div>
        <p className="mt-0.5 truncate text-[9px] text-[#77818a]">{image.isDemo ? "Illustration fictive · réponse simulée" : `${image.size ?? "Image locale"} · Image sélectionnée`}</p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <button type="button" disabled={disabled} onClick={onCamera} aria-label="Prendre une photo avec la caméra" title="Prendre une photo" className="rounded-full p-1 text-[#087f62] transition hover:bg-[#eef8f4] disabled:cursor-not-allowed disabled:opacity-50"><Camera size={13} /></button>
        <button type="button" disabled={disabled} onClick={onReplace} className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#59636d] transition hover:text-[#087f62] disabled:cursor-not-allowed disabled:opacity-50"><RotateCcw size={11} /> Remplacer</button>
        <button type="button" disabled={disabled} onClick={onRemove} aria-label="Retirer l’image" className="rounded-full p-1 text-[#69737c] transition hover:bg-[#fff1f0] hover:text-[#b24b4b] disabled:cursor-not-allowed disabled:opacity-50"><X size={13} /></button>
      </div>
    </div>
  );
}

function UploadComposer({ image, intake, onIntakeChange, status, onImageSelected, onRemoveImage, onStartAnalysis }: { image: SelectedImage | null; intake: SkinIntake; onIntakeChange: (intake: SkinIntake) => void; status: AnalysisStatus; onImageSelected: (image: SelectedImage) => void; onRemoveImage: () => void; onStartAnalysis: (intake: SkinIntake) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cameraRequestRef = useRef(0);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const update = <K extends keyof SkinIntake>(key: K, value: SkinIntake[K]) => onIntakeChange({ ...intake, [key]: value });
  const toggleListValue = (key: "symptoms" | "appearance", value: string) => {
    const current = intake[key];
    update(key, current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);
  };
  const fieldClass = "mt-1.5 w-full rounded-[8px] border border-[#e1e7e4] bg-white px-3 py-2.5 text-[11px] text-[#303b45] outline-none transition focus:border-[#79c8a7] focus:ring-2 focus:ring-[#087f62]/10";
  const labelClass = "block text-[10px] font-bold text-[#34414a]";
  const checkOptions = (values: string[], selected: string[], onToggle: (value: string) => void) => (
    <div className="mt-2 flex flex-wrap gap-2">{values.map((value) => <label key={value} className={cn("inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[9px] font-medium transition", selected.includes(value) ? "border-[#8bd2b1] bg-[#eaf9f2] text-[#087f62]" : "border-[#e3e8e5] bg-white text-[#59656d] hover:border-[#b8dfcc]")}><input type="checkbox" checked={selected.includes(value)} onChange={() => onToggle(value)} className="accent-[#087f62]" />{value}</label>)}</div>
  );

  useEffect(() => {
    if (!cameraOpen || !cameraStream || !videoRef.current) return;
    const video = videoRef.current;
    video.srcObject = cameraStream;
    void video.play().catch(() => setCameraError("La vidéo de la caméra n’a pas pu être démarrée."));
    return () => {
      video.srcObject = null;
      cameraStream.getTracks().forEach((track) => track.stop());
    };
  }, [cameraOpen, cameraStream]);

  useEffect(() => () => { cameraRequestRef.current += 1; }, []);

  const selectImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Veuillez sélectionner une image.");
      return false;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("L’image doit faire moins de 10 Mo.");
      return false;
    }
    const imageUrl = URL.createObjectURL(file);
    onImageSelected({ name: file.name, file, size: `${(file.size / 1024 / 1024).toFixed(1)} Mo`, url: imageUrl });
    return true;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    selectImageFile(file);
    event.target.value = "";
  };

  const openCamera = async () => {
    if (status === "analyzing" || cameraLoading) return;
    const requestId = cameraRequestRef.current + 1;
    cameraRequestRef.current = requestId;
    setCameraError("");
    setCameraOpen(true);
    setCameraLoading(true);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error("La caméra n’est pas disponible dans ce navigateur. Essayez la sélection de fichier, sur HTTPS ou localhost.");
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      if (cameraRequestRef.current !== requestId) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      setCameraStream(stream);
    } catch (error) {
      if (cameraRequestRef.current !== requestId) return;
      const errorName = error instanceof Error ? error.name : "";
      const message = errorName === "NotAllowedError" || errorName === "PermissionDeniedError"
        ? "Accès refusé. Autorisez la caméra dans votre navigateur, ou choisissez une image depuis votre appareil."
        : errorName === "NotFoundError"
          ? "Aucune caméra compatible n’a été trouvée. Vous pouvez choisir une image depuis votre appareil."
          : error instanceof Error ? error.message : "Impossible d’ouvrir la caméra. Choisissez plutôt une image depuis votre appareil.";
      setCameraError(message);
      toast.error("Impossible d’accéder à la caméra.");
    } finally {
      if (cameraRequestRef.current === requestId) setCameraLoading(false);
    }
  };

  const closeCamera = () => {
    cameraRequestRef.current += 1;
    setCameraOpen(false);
    setCameraLoading(false);
    setCameraStream(null);
    setCameraError("");
  };

  const captureCameraPhoto = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      toast.info("Attendez que l’aperçu de la caméra soit prêt.");
      return;
    }
    const requestId = cameraRequestRef.current;
    const scale = Math.min(1, 1920 / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const context = canvas.getContext("2d");
    if (!context) {
      toast.error("Impossible de préparer la photo. Réessayez ou choisissez un fichier.");
      return;
    }
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (cameraRequestRef.current !== requestId) return;
      if (!blob) {
        toast.error("La capture a échoué. Réessayez ou choisissez un fichier.");
        return;
      }
      const file = new File([blob], `photo-dermaorient-${Date.now()}.jpg`, { type: "image/jpeg" });
      if (selectImageFile(file)) closeCamera();
    }, "image/jpeg", 0.9);
  };

  return (
    <form onSubmit={(event) => { event.preventDefault(); onStartAnalysis(intake); }} className="overflow-hidden rounded-[12px] border border-[#e7e8ee] bg-white shadow-[0_13px_36px_rgba(55,57,92,0.07)]">
      {image ? <ImagePreview image={image} disabled={status === "analyzing"} onRemove={onRemoveImage} onReplace={() => inputRef.current?.click()} onCamera={openCamera} /> : (
        <div className="grid gap-2 border-b border-dashed border-[#dfe3e5] px-4 py-4 sm:grid-cols-[1fr_auto]">
          <button type="button" disabled={status === "analyzing"} onClick={() => inputRef.current?.click()} className="flex w-full items-center gap-3 text-left transition hover:bg-[#f9fffc] disabled:cursor-not-allowed disabled:opacity-60">
            <span className="grid size-10 place-items-center rounded-[9px] bg-[#eaf9f2] text-[#087f62]"><ImagePlus size={17} /></span>
            <span><span className="block text-[11px] font-bold text-[#26303a]">Ajoutez une photo de la zone concernée</span><span className="mt-1 block text-[9px] text-[#7b858e]">JPG, PNG ou WEBP · 10 Mo maximum</span></span>
            <Upload size={15} className="ml-auto text-[#087f62]" />
          </button>
          <button type="button" disabled={status === "analyzing"} onClick={openCamera} className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#bfe2d2] px-3 py-2 text-[10px] font-bold text-[#087f62] transition hover:bg-[#f4fbf7] disabled:cursor-not-allowed disabled:opacity-60"><Camera size={14} /> Prendre une photo</button>
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleChange} />
      {cameraOpen && <div className="border-b border-[#efeff3] bg-[#f8fbfa] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3"><div><p className="text-[11px] font-extrabold text-[#26343d]">Prendre une photo</p><p className="mt-1 text-[9px] text-[#69737c]">Placez la zone dans le cadre puis capturez l’image.</p></div><button type="button" onClick={closeCamera} aria-label="Fermer la caméra" className="rounded-full p-1.5 text-[#69737c] transition hover:bg-white hover:text-[#087f62]"><X size={15} /></button></div>
        {cameraLoading ? <div className="grid min-h-40 place-items-center rounded-[9px] bg-[#e8eeeb] text-[10px] text-[#59656d]">Ouverture de la caméra…</div> : cameraError ? <div role="alert" className="rounded-[9px] border border-[#f0cf83] bg-[#fff8e7] p-3 text-[10px] leading-5 text-[#69551f]">{cameraError}<button type="button" onClick={() => inputRef.current?.click()} className="ml-1 font-bold underline underline-offset-2">Choisir une image</button></div> : <video ref={videoRef} autoPlay playsInline muted aria-label="Aperçu de la caméra" className="max-h-[360px] w-full rounded-[9px] bg-black object-contain" />}
        <p className="mt-2 text-[9px] leading-4 text-[#7b858e]">L’accès nécessite votre autorisation et une page sécurisée (HTTPS ou localhost). En mode démonstration, la photo reste dans l’onglet et n’est pas envoyée à une IA.</p>
        <div className="mt-3 flex justify-end gap-2"><button type="button" onClick={closeCamera} className="rounded-[8px] border border-[#dce5e1] px-3 py-2 text-[10px] font-bold text-[#59656d] transition hover:bg-white">Annuler</button><button type="button" disabled={cameraLoading || Boolean(cameraError)} onClick={captureCameraPhoto} className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#087f62] px-3 py-2 text-[10px] font-bold text-white transition hover:bg-[#056e55] disabled:cursor-not-allowed disabled:opacity-50"><Camera size={13} /> Capturer la photo</button></div>
      </div>}
      <button type="button" aria-expanded={formOpen} aria-controls="skin-intake-fields" onClick={() => setFormOpen((open) => !open)} className="flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-[#f9fffc] sm:px-5">
        <span className="min-w-0 flex-1"><span className="block text-[12px] font-extrabold text-[#26343d]">Quelques informations sur la zone</span><span className="mt-1 block text-[9px] leading-4 text-[#7b858e]">Ouvrez le formulaire pour préciser vos symptômes et leur évolution.</span></span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[7px] bg-[#eaf9f2] px-2.5 py-2 text-[9px] font-bold text-[#087f62]">{formOpen ? "Masquer" : "Afficher"}<ChevronRight size={12} className={cn("transition-transform", formOpen && "rotate-90")} /></span>
      </button>
      {formOpen && <div id="skin-intake-fields" className="space-y-4 border-t border-[#efeff3] px-4 py-4 sm:px-5">
        <p className="text-[9px] leading-4 text-[#7b858e]">Ces détails aideront à contextualiser la photo. Répondez selon ce que vous savez ; les champs sont facultatifs sauf la zone concernée.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label className={labelClass} htmlFor="onset-date">Quand le problème est-il apparu ?</label><input id="onset-date" type="date" max={new Date().toISOString().slice(0, 10)} value={intake.onsetDate} disabled={intake.onsetUnknown} onChange={(event) => update("onsetDate", event.target.value)} className={fieldClass} /><label className="mt-2 inline-flex items-center gap-2 text-[9px] text-[#69737c]"><input type="checkbox" checked={intake.onsetUnknown} onChange={(event) => onIntakeChange({ ...intake, onsetUnknown: event.target.checked, onsetDate: event.target.checked ? "" : intake.onsetDate })} className="accent-[#087f62]" />Je ne connais pas la date exacte</label></div>
          <div><label className={labelClass} htmlFor="body-area">Où se trouve la zone ? <span className="text-[#b24b4b]">*</span></label><select id="body-area" required value={intake.bodyArea} onChange={(event) => update("bodyArea", event.target.value)} className={fieldClass}><option value="">Choisir une zone</option><option>Visage ou cuir chevelu</option><option>Cou ou poitrine</option><option>Dos ou ventre</option><option>Bras ou mains</option><option>Jambes ou pieds</option><option>Autre zone externe</option><option>Je préfère ne pas préciser</option></select></div>
        </div>
        <fieldset><legend className={labelClass}>Que ressentez-vous ? (plusieurs réponses possibles)</legend>{checkOptions(["Démangeaison", "Douleur", "Brûlure", "Sensibilité", "Aucun de ces symptômes", "Autre"], intake.symptoms, (value) => toggleListValue("symptoms", value))}</fieldset>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label className={labelClass} htmlFor="evolution">Comment la zone évolue-t-elle ?</label><select id="evolution" value={intake.evolution} onChange={(event) => update("evolution", event.target.value)} className={fieldClass}><option value="">Choisir si vous le savez</option><option>S’améliore</option><option>Reste stable</option><option>S’aggrave ou s’étend</option><option>Évolue par épisodes</option><option>Je ne sais pas</option></select></div>
          <div><label className={labelClass} htmlFor="previous-episodes">Est-ce déjà arrivé ?</label><select id="previous-episodes" value={intake.previousEpisodes} onChange={(event) => update("previousEpisodes", event.target.value)} className={fieldClass}><option value="">Choisir si vous le savez</option><option>Non, première fois</option><option>Oui, une fois</option><option>Oui, plusieurs fois</option><option>Je ne sais pas</option></select></div>
        </div>
        <fieldset><legend className={labelClass}>Qu’observez-vous sur la peau ? (plusieurs réponses possibles)</legend>{checkOptions(["Rougeur ou changement de couleur", "Petites bosses ou boutons", "Peau sèche ou squameuse", "Gonflement", "Cloque ou plaie", "Tache ou marque", "Je ne sais pas"], intake.appearance, (value) => toggleListValue("appearance", value))}</fieldset>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label className={labelClass} htmlFor="tried-treatments">Avez-vous déjà essayé un soin ?</label><input id="tried-treatments" value={intake.triedTreatments} onChange={(event) => update("triedTreatments", event.target.value)} maxLength={180} placeholder="Ex. crème, savon, médicament…" className={fieldClass} /></div>
          <div><label className={labelClass} htmlFor="additional-notes">Autre détail utile (facultatif)</label><input id="additional-notes" value={intake.additionalNotes} onChange={(event) => update("additionalNotes", event.target.value)} maxLength={240} placeholder="Ex. changement récent, facteur déclenchant…" className={fieldClass} /></div>
        </div>
        <p className="rounded-[8px] bg-[#f5f9f7] px-3 py-2 text-[9px] leading-4 text-[#69737c]">N’indiquez pas votre nom ni d’autres informations identifiantes. En mode démo, ces réponses et la photo ne sont pas envoyées à une IA.</p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={openCamera} disabled={status === "analyzing"} className="rounded-full p-1.5 text-[#51606a] transition hover:bg-[#eef8f4] hover:text-[#087f62] disabled:cursor-not-allowed disabled:opacity-50" aria-label="Prendre une photo" title="Prendre une photo"><Camera size={13} /></button>
          <button type="button" onClick={() => toast.info("Les pièces jointes seront bientôt disponibles.")} className="rounded-full p-1.5 text-[#51606a] transition hover:bg-[#eef8f4] hover:text-[#087f62]" aria-label="Ajouter un document"><Paperclip size={13} /></button>
          <button type="submit" disabled={status === "analyzing"} className="ml-auto inline-flex items-center gap-1.5 rounded-[8px] bg-[#087f62] px-3 py-2 text-[9px] font-bold text-white shadow-[0_5px_12px_rgba(8,127,98,0.16)] transition hover:bg-[#056e55] disabled:cursor-wait disabled:opacity-70">{status === "analyzing" ? <><LoaderCircle size={12} className="animate-spin" /> Préparation</> : <>Continuer <ArrowUpRight size={12} /></>}</button>
        </div>
      </div>}
    </form>
  );
}

function TrustNote() {
  return <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[9px] text-[#7b858e]"><Info size={11} className="text-[#087f62]" /> DermaOrient est un outil d’aide à l’orientation et ne remplace pas une consultation médicale.</p>;
}

function QuickActions({ onUpload, onHistory }: { onUpload: () => void; onHistory: () => void }) {
  const items = [
    { title: "Tester avec une photo", description: "Résultat local entièrement simulé", icon: Camera, action: onUpload },
    { title: "Historique de la session", description: "Résultats temporaires de démonstration", icon: FileText, action: onHistory },
  ];
  return (
    <div className="mt-5 grid gap-2 sm:grid-cols-2">
      {items.map(({ title, description, icon: Icon, action }) => (
        <button key={title} onClick={action} className="group flex items-center gap-3 rounded-[8px] border border-[#eff0f4] bg-white px-3 py-3 text-left shadow-[0_4px_14px_rgba(56,58,91,0.025)] transition hover:-translate-y-0.5 hover:border-[#bce8d5] hover:shadow-[0_8px_20px_rgba(8,127,98,0.08)]">
          <span className="grid size-7 shrink-0 place-items-center rounded-[6px] bg-[#eaf9f2] text-[#087f62] transition group-hover:bg-[#087f62] group-hover:text-white"><Icon size={13} /></span>
          <span className="min-w-0"><span className="block truncate text-[9px] font-bold text-[#303942]">{title}</span><span className="mt-1 block truncate text-[8px] text-[#7b858e]">{description}</span></span>
          <ChevronRight size={13} className="ml-auto shrink-0 text-[#a9b1b7] transition group-hover:translate-x-0.5 group-hover:text-[#087f62]" />
        </button>
      ))}
    </div>
  );
}

const adviceFolders = [
  { id: "routine", title: "Routine quotidienne", summary: "Nettoyer sans décaper, même quand il fait chaud", icon: Sparkles, details: ["Lavez doucement le visage à l’eau tiède; le savon agressif et les lavages répétés peuvent irriter.", "Après une forte transpiration ou une journée poussiéreuse, rincez ou nettoyez sans frotter, puis séchez en tamponnant.", "Si l’air sec ou la chaleur tiraille votre peau, appliquez un hydratant simple et bien toléré après le lavage."], sources: [{ label: "AAD — Conseils pour la peau sèche", href: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin" }, { label: "AAD — Taches foncées sur peau foncée", href: "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots" }] },
  { id: "hydration", title: "Hydratation", summary: "Protéger la barrière cutanée quand la peau tire", icon: ShieldCheck, details: ["Appliquez une crème ou pommade simple, sans parfum, sur la peau encore légèrement humide après le bain ou le lavage.", "Sur le visage, surtout si vous avez de l’acné, choisissez un hydratant indiqué non comédogène; arrêtez tout produit qui brûle ou irrite.", "Évitez les gommages agressifs, le citron et les mélanges inconnus. Ne commencez pas une crème éclaircissante ou corticoïde sans conseil professionnel."], sources: [{ label: "AAD — Conseils pour la peau sèche", href: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin" }, { label: "OMS — Produits éclaircissants contenant du mercure", href: "https://www.who.int/initiatives/elimination-of-mercury-containing-skin-lightening-products" }] },
  { id: "sun", title: "Protection contre le soleil", summary: "Le soleil peut assombrir certaines taches, sur toutes les carnations", icon: Sun, details: ["Cherchez l’ombre aux heures de fort ensoleillement et couvrez les zones exposées avec des vêtements ou un chapeau si possible.", "Si vous en avez, utilisez un écran solaire large spectre, résistant à l’eau, SPF 30 ou plus sur les zones non couvertes.", "Renouvelez selon l’étiquette, notamment après la baignade ou une forte transpiration. La photoprotection aide aussi à limiter l’assombrissement de certaines taches."], sources: [{ label: "AAD — Taches foncées sur peau foncée", href: "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots" }, { label: "AAD — Conseils pour la peau sèche et protection solaire", href: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin" }] },
  { id: "changes", title: "Surveiller les changements", summary: "Repérer une irritation même si elle n’est pas rouge", icon: CalendarDays, details: ["Sur peau foncée, une inflammation peut paraître brune, violacée ou grisâtre plutôt que rouge; observez aussi la texture, la douleur, la chaleur et l’évolution.", "Après un bouton, une piqûre ou une irritation, une marque plus foncée peut persister. Évitez de la frotter ou de la décaper.", "Faites vérifier une tache ou plaie qui change vite, saigne, devient douloureuse ou ne guérit pas."], sources: [{ label: "AAD — Taches foncées sur peau foncée", href: "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/fade-dark-spots" }, { label: "AAD — Conseils pour la peau sèche", href: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin" }] },
];

function AdviceView() {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const folder = adviceFolders.find((item) => item.id === openFolderId);

  if (folder) {
    return (
      <div className="mx-auto max-w-[860px] animate-[fadeIn_240ms_ease-out]">
        <button onClick={() => setOpenFolderId(null)} className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#66727d] transition hover:text-[#087f62]"><ArrowLeft size={13} /> Retour aux dossiers</button>
        <div className="rounded-[14px] border border-[#e7e8ee] bg-white p-5 shadow-[0_10px_28px_rgba(55,57,92,0.05)] dark:border-white/10 dark:bg-[#101d1b]">
          <div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-[11px] bg-[#eaf9f2] text-[#087f62]"><FolderOpen size={21} /></span><div><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#087f62]">Dossier conseil</p><h1 className="mt-1 text-[22px] font-extrabold tracking-[-0.035em] text-[#17212b] dark:text-white">{folder.title}</h1><p className="mt-1 text-[10px] text-[#7b858e] dark:text-slate-400">{folder.summary}</p></div></div>
          <ol className="mt-6 space-y-3">{folder.details.map((detail, index) => <li key={detail} className="flex gap-3 rounded-[9px] bg-[#f7faf8] p-3 text-[10px] leading-5 text-[#4f5c64] dark:bg-white/5 dark:text-slate-200"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#d9f4e7] text-[9px] font-extrabold text-[#087f62]">{index + 1}</span><span>{detail}</span></li>)}</ol>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">{folder.sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[9px] font-bold text-[#087f62] underline-offset-2 hover:underline dark:text-emerald-300">Lire la source : {source.label} <ArrowUpRight size={11} /></a>)}</div>
          <p className="mt-5 rounded-[8px] bg-[#fff8e7] px-3 py-2.5 text-[9px] leading-4 text-[#766342]">Ces informations sont générales et ne remplacent pas l’avis d’un professionnel de santé.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[860px] animate-[fadeIn_240ms_ease-out]">
      <div className="mb-6"><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#087f62]">Bibliothèque de conseils</p><h1 className="mt-2 text-[28px] font-extrabold tracking-[-0.04em] text-[#17212b] dark:text-white">Conseils pour votre peau</h1><p className="mt-2 max-w-[560px] text-[11px] leading-5 text-[#69737c] dark:text-slate-400">Des gestes simples à ajuster à votre peau, à la chaleur, à la poussière et à la sécheresse ressentie au fil des saisons.</p></div>
      <p className="mb-4 rounded-[8px] border border-[#dcebe3] bg-[#f4faf6] px-3 py-2.5 text-[9px] leading-4 text-[#53615b] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">Les carnations foncées peuvent présenter une inflammation moins rouge et des marques plus foncées après irritation. Chaque peau est différente : privilégiez les soins doux et évitez les produits éclaircissants ou médicaments non vérifiés.</p>
      <div className="grid gap-3 sm:grid-cols-2">{adviceFolders.map(({ id, title, summary }, index) => (
        <button key={id} onClick={() => setOpenFolderId(id)} className="group relative flex min-h-[118px] items-start gap-3 overflow-hidden rounded-[12px] border border-[#e7e8ee] bg-white p-4 text-left shadow-[0_7px_20px_rgba(55,57,92,0.035)] transition hover:-translate-y-0.5 hover:border-[#bce8d5] hover:shadow-[0_10px_24px_rgba(8,127,98,0.09)] dark:border-white/10 dark:bg-[#101d1b]">
          <span className="absolute left-4 top-0 h-1 w-12 rounded-b-full bg-[#8bd2b1]" />
          <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-[9px] bg-[#eaf9f2] text-[#087f62] transition group-hover:bg-[#087f62] group-hover:text-white"><Folder size={19} /></span>
          <span className="min-w-0 flex-1 pt-1"><span className="block text-[8px] font-bold uppercase tracking-[0.15em] text-[#8b949b]">Dossier {String(index + 1).padStart(2, "0")}</span><span className="mt-1 block text-[12px] font-extrabold text-[#303942] dark:text-slate-100">{title}</span><span className="mt-1 block text-[9px] leading-4 text-[#7b858e] dark:text-slate-400">{summary}</span></span>
          <ChevronRight size={14} className="mt-7 shrink-0 text-[#a9b1b7] transition group-hover:translate-x-0.5 group-hover:text-[#087f62]" aria-hidden="true" />
        </button>
      ))}</div>
      <p className="mt-5 rounded-[8px] bg-[#f5f9f7] px-3 py-2.5 text-[9px] leading-4 text-[#69737c] dark:bg-white/5 dark:text-slate-300">Les conseils présentés sont généraux. Ils ne constituent pas un diagnostic et ne remplacent pas une consultation.</p>
    </div>
  );
}

function ResultView({ image, result, onBack, onNewAnalysis }: { image: SelectedImage | null; result: AnalysisResult; onBack: () => void; onNewAnalysis: () => void }) {
  const vigilanceStyles = result.vigilance ? {
    Faible: { bg: "bg-[#e8f8ee]", text: "text-[#087f62]", border: "border-[#bde8cf]", dot: "bg-[#0ba978]" },
    Modérée: { bg: "bg-[#fff4dd]", text: "text-[#a76813]", border: "border-[#f5d999]", dot: "bg-[#e5a43d]" },
    Élevée: { bg: "bg-[#fff0ef]", text: "text-[#b24b4b]", border: "border-[#f2c4c0]", dot: "bg-[#d96863]" },
  }[result.vigilance] : null;
  return (
    <div className="mx-auto max-w-[720px] animate-[fadeIn_240ms_ease-out]">
      <button onClick={onBack} className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#66727d] transition hover:text-[#087f62]"><ArrowLeft size={13} /> Retour à la nouvelle analyse</button>
      {result.demo && <div role="status" className="mb-5 rounded-[10px] border border-[#f0cf83] bg-[#fff8e7] px-4 py-3 text-[10px] leading-5 text-[#69551f]"><strong className="font-extrabold">Mode démonstration — IA non connectée.</strong> Cette réponse est prédéfinie ; elle ne décrit pas la photo et aucune analyse réelle n’a été effectuée.</div>}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#087f62]">{result.demo ? "Réponse simulée" : "Orientation indicative"}</p><h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.04em] text-[#17212b]">{result.demo ? "Réponse de démonstration" : "Voici ce que nous observons"}</h1></div>
        {result.demo ? <span className="w-fit rounded-full border border-[#f0cf83] bg-[#fff8e7] px-3 py-1.5 text-[10px] font-bold text-[#69551f]">DÉMO · IA non connectée</span> : vigilanceStyles && result.vigilance ? <span className={cn("inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold", vigilanceStyles.bg, vigilanceStyles.text, vigilanceStyles.border)}><span className={cn("size-1.5 rounded-full", vigilanceStyles.dot)} /> Vigilance {result.vigilance.toLowerCase()}</span> : <span className="w-fit rounded-full border border-[#dce5e1] bg-white px-3 py-1.5 text-[10px] font-bold text-[#52616a]">Description non diagnostique</span>}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr]">
        <div className="overflow-hidden rounded-[12px] border border-[#e7e8ee] bg-white shadow-[0_10px_28px_rgba(55,57,92,0.055)]">
          {image ? <img src={image.url} alt={result.demo ? "Illustration fictive, aucune analyse de photo effectuée" : "Photo analysée"} className="h-[220px] w-full object-cover" /> : <div className="grid h-[220px] place-items-center bg-[#edf4f0] text-[#087f62]"><ImagePlus size={28} /></div>}
          <div className="p-4"><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8b949b]">{result.demo ? (image?.isDemo ? "Illustration fictive" : image ? "Photo reçue · non analysée" : "Aucune photo jointe") : "Photo analysée"}</p><p className="mt-1 truncate text-[11px] font-bold text-[#29333c]">{image?.name ?? "Aucune photo jointe"}</p><p className="mt-2 flex items-center gap-1 text-[9px] text-[#7b858e]"><Clock3 size={10} /> {result.date}</p></div>
        </div>
        <div className="rounded-[12px] border border-[#e7e8ee] bg-white p-4 shadow-[0_10px_28px_rgba(55,57,92,0.055)] sm:p-5">
          <div className="flex items-start justify-between gap-4"><div><p className="text-[10px] font-bold text-[#087f62]">Synthèse</p><h2 className="mt-1 text-[18px] font-extrabold leading-tight tracking-[-0.03em] text-[#1d2933]">{result.title}</h2></div><span className="grid size-9 place-items-center rounded-[10px] bg-[#eaf9f2] text-[#087f62]"><Sparkles size={17} /></span></div>
          <p className="mt-3 text-[11px] leading-5 text-[#69737c]">{result.summary}</p>
          {result.observations?.length ? <ul className="mt-5 space-y-2.5">{result.observations.map((item, index) => <li key={`${index}-${item}`} className="flex gap-2 text-[10px] leading-4 text-[#3b4650]"><span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#36bd8b]" />{item}</li>)}</ul> : <div className="mt-5 space-y-3">{(result.findings ?? []).map((finding) => <div key={finding.label}><div className="mb-1.5 flex items-center justify-between text-[10px]"><span className="font-semibold text-[#3b4650]">{finding.label}</span><span className="font-bold text-[#087f62]">{finding.confidence}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#edf0f1]"><div className={cn("h-full rounded-full", finding.tone === "emerald" ? "bg-[#36bd8b]" : finding.tone === "amber" ? "bg-[#e5a43d]" : "bg-[#9baeb4]")} style={{ width: `${finding.confidence}%` }} /></div></div>)}</div>}
        </div>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {result.demo && result.intake && <div className="rounded-[12px] border border-[#e7e8ee] bg-white p-4 shadow-[0_10px_28px_rgba(55,57,92,0.04)] md:col-span-2"><h3 className="text-[12px] font-extrabold text-[#25313b]">Récapitulatif des réponses</h3><p className="mt-1 text-[9px] leading-4 text-[#7b858e]">Ces informations restent dans cette session et n’ont pas été envoyées à une IA.</p><div className="mt-3 grid gap-2 text-[10px] sm:grid-cols-2"><p><strong>Apparition :</strong> {result.intake.onsetUnknown ? "Date inconnue" : result.intake.onsetDate || "Non renseignée"}</p><p><strong>Zone :</strong> {result.intake.bodyArea || "Non renseignée"}</p><p><strong>Ressenti :</strong> {result.intake.symptoms.join(", ") || "Non renseigné"}</p><p><strong>Évolution :</strong> {result.intake.evolution || "Non renseignée"}</p><p><strong>Aspect observé :</strong> {result.intake.appearance.join(", ") || "Non renseigné"}</p><p><strong>Épisodes précédents :</strong> {result.intake.previousEpisodes || "Non renseigné"}</p>{result.intake.triedTreatments && <p><strong>Soins essayés :</strong> {result.intake.triedTreatments}</p>}{result.intake.additionalNotes && <p><strong>Autre détail :</strong> {result.intake.additionalNotes}</p>}</div></div>}
        <div className="rounded-[12px] border border-[#e7e8ee] bg-white p-4 shadow-[0_10px_28px_rgba(55,57,92,0.04)]"><div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-[7px] bg-[#edf4ff] text-[#5073a8]"><BookOpen size={14} /></span><h3 className="text-[12px] font-extrabold text-[#25313b]">Conseils généraux</h3></div><ul className="mt-3 space-y-2.5">{result.advice.map((item) => <li key={item} className="flex gap-2 text-[10px] leading-4 text-[#69737c]"><Check size={12} className="mt-0.5 shrink-0 text-[#087f62]" />{item}</li>)}</ul></div>
        <div className="rounded-[12px] border border-[#f1d7a3] bg-[#fffaf0] p-4"><div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-[7px] bg-[#ffefc9] text-[#a76813]"><Stethoscope size={14} /></span><h3 className="text-[12px] font-extrabold text-[#5c491f]">À retenir</h3></div><p className="mt-3 text-[10px] leading-4 text-[#766342]">Cette orientation est indicative. Elle ne remplace pas un diagnostic médical, un examen clinique ou l’avis d’un dermatologue.</p><button onClick={() => toast.info("La recherche de praticiens sera disponible dans la prochaine version.")} className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#9a6718] hover:text-[#704b0e]">Trouver un professionnel <ArrowUpRight size={12} /></button></div>
      </div>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end"><button onClick={onNewAnalysis} className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#087f62] px-4 py-2.5 text-[10px] font-bold text-white shadow-[0_5px_12px_rgba(8,127,98,0.14)] transition hover:bg-[#056e55]"><Plus size={13} /> Nouvelle analyse</button></div>
    </div>
  );
}

function HistoryView({ items, onBack, onOpenItem }: { items: HistoryItem[]; onBack: () => void; onOpenItem: (item: HistoryItem) => void }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = items.filter((item) => !normalizedQuery || `${item.title} ${item.summary} ${item.vigilance ?? ""} ${item.imageLabel}`.toLowerCase().includes(normalizedQuery));

  return <div className="mx-auto max-w-[860px] animate-[fadeIn_240ms_ease-out]"><div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#087f62]">Votre suivi</p><h1 className="mt-2 text-[28px] font-extrabold tracking-[-0.04em] text-[#17212b]">Historique des analyses</h1><p className="mt-2 text-[11px] text-[#69737c]">Retrouvez vos précédentes observations indicatives.</p></div><button onClick={onBack} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#dce5e1] bg-white px-3 py-2 text-[10px] font-bold text-[#087f62] transition hover:border-[#9ed9bf]"><Plus size={13} /> Nouvelle analyse</button></div><div className="mt-6 flex items-center gap-2 rounded-[10px] border border-[#e7e8ee] bg-white px-3 py-2.5 shadow-[0_6px_18px_rgba(55,57,92,0.03)]"><Search size={14} className="text-[#9ba4ab]" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-[10px] outline-none placeholder:text-[#a6adb3]" placeholder="Rechercher dans vos analyses" aria-label="Rechercher dans vos analyses" /><button aria-label="Options de l’historique" className="rounded-md bg-[#f4f7f6] p-1.5 text-[#637079]"><MoreHorizontal size={14} /></button></div><div className="mt-4 space-y-3">{filteredItems.length > 0 ? filteredItems.map((item) => { const style = item.vigilance === "Faible" ? "bg-[#e8f8ee] text-[#087f62]" : item.vigilance === "Modérée" ? "bg-[#fff4dd] text-[#a76813]" : item.vigilance === "Élevée" ? "bg-[#fff0ef] text-[#b24b4b]" : "bg-[#eef1f3] text-[#69737c]"; return <button key={item.id} onClick={() => onOpenItem(item)} className="group flex w-full items-center gap-3 rounded-[12px] border border-[#e7e8ee] bg-white p-3 text-left shadow-[0_7px_20px_rgba(55,57,92,0.035)] transition hover:-translate-y-0.5 hover:border-[#bce8d5] sm:gap-4 sm:p-4"><img src={item.image} alt="" className="size-14 rounded-[9px] object-cover ring-1 ring-black/5 sm:size-16" /><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2"><span className="truncate text-[11px] font-extrabold text-[#29343d]">{item.title}</span><span className={cn("rounded-full px-2 py-1 text-[8px] font-bold", style)}>{item.vigilance ? `Vigilance ${item.vigilance}` : "Description indicative"}</span></span><span className="mt-1 block truncate text-[10px] text-[#7b858e]">{item.summary}</span><span className="mt-2 flex items-center gap-1 text-[9px] text-[#9aa3a9]"><CalendarDays size={10} /> {item.date}</span></span><ChevronRight size={15} className="shrink-0 text-[#a5afb5] transition group-hover:translate-x-0.5 group-hover:text-[#087f62]" /></button>; }) : <div className="rounded-[12px] border border-dashed border-[#dfe5e2] bg-white px-5 py-10 text-center text-[10px] text-[#7b858e]">Aucune analyse ne correspond à votre recherche.</div>}</div><p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[9px] text-[#7b858e]"><Info size={11} className="text-[#087f62]" /> Prototype local : les données d’historique restent en mémoire dans cette session.</p></div>;
}

export default function Home({ onLogout = () => undefined }: { onLogout?: () => void }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => localStorage.getItem("theme") === "dark" ? "dark" : "light");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");
  const [section, setSection] = useState<Section>("dashboard");
  const [profile, setProfile] = useState<Profile>(() => {
    const stored = localStorage.getItem("dermaorient-profile");
    if (stored) { try { return JSON.parse(stored) as Profile; } catch { /* use saved registration fields */ } }
    return { name: localStorage.getItem("dermaorient-name") || "Ania Dupont", email: localStorage.getItem("dermaorient-email") || "", phone: "", birthDate: "" };
  });
  const [language, setLanguage] = useState<Language>(() => localStorage.getItem("dermaorient-language") === "en" ? "en" : "fr");
  const [palette, setPalette] = useState<Palette>(() => localStorage.getItem("dermaorient-palette") === "sage" ? "sage" : "forest");
  const [fontSize, setFontSize] = useState<FontSize>(() => (localStorage.getItem("dermaorient-font-size") as FontSize) || "standard");
  useEffect(() => {
    document.documentElement.dataset.greenPalette = palette;
    document.documentElement.dataset.fontScale = fontSize;
    localStorage.setItem("dermaorient-palette", palette);
    localStorage.setItem("dermaorient-font-size", fontSize);
  }, [palette, fontSize]);
  const saveProfile = (next: Profile) => {
    setProfile(next);
    localStorage.setItem("dermaorient-profile", JSON.stringify(next));
    localStorage.setItem("dermaorient-name", next.name);
    localStorage.setItem("dermaorient-email", next.email);
  };
  const updateLanguage = (next: Language) => { setLanguage(next); localStorage.setItem("dermaorient-language", next); };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [status, setStatus] = useState<AnalysisStatus>("idle");
  const [image, setImage] = useState<SelectedImage | null>(DEMO_IMAGE);
  const [intake, setIntake] = useState<SkinIntake>(emptySkinIntake);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(initialHistory);
  const replaceImage = (nextImage: SelectedImage) => {
    setImage(nextImage);
  };

  const removeImage = () => {
    setImage(null);
  };

  const resetAnalysis = () => {
    setSection("dashboard");
    setStatus("idle");
    setResult(null);
    removeImage();
    setIntake(emptySkinIntake);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startAnalysis = async (submittedIntake: SkinIntake) => {
    setStatus("analyzing");
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 550));
      const payload = {
        demo: true,
        title: "Résultat de démonstration",
        quality_note: "Réponse locale simulée pour présenter l’interface. Elle ne décrit pas la photo.",
        observations: [
          "Cette réponse fixe montre le parcours de démonstration de DermaOrient.",
          "Aucune photo ni description n’a été analysée par une intelligence artificielle.",
        ],
        next_step: "N’utilisez pas cette démonstration pour une décision de santé.",
        disclaimer: "DÉMONSTRATION — aucune analyse réelle de l’image n’a été effectuée.",
      };
      const timeLabel = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
      const nextResult: AnalysisResult = {
        date: `Aujourd’hui, ${timeLabel}`,
        demo: payload.demo === true,
        intake: submittedIntake,
        title: payload.title || "Observations visuelles",
        summary: payload.quality_note || "Analyse expérimentale de l’image. Elle ne permet pas d’établir un diagnostic.",
        observations: payload.observations.map((item: unknown) => String(item)),
        advice: [payload.next_step, payload.disclaimer].filter((item: unknown): item is string => typeof item === "string" && item.length > 0),
      };
      setResult(nextResult);
      setStatus("result");
      setHistory((current) => [{ id: `analysis-${Date.now()}`, image: image?.url ?? DEMO_IMAGE.url, imageLabel: image?.name ?? "Aucune photo jointe", ...nextResult }, ...current]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setStatus("idle");
      toast.error(error instanceof Error ? error.message : "Impossible d’afficher la démonstration.");
    }
  };

  const handleFilePicker = () => {
    const input = document.querySelector<HTMLInputElement>('input[type="file"]');
    input?.click();
  };

  const openHistoryItem = (item: HistoryItem) => {
    replaceImage({ name: item.imageLabel, url: item.image });
    setResult(item);
    setStatus("result");
    setSection("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="dashboard-app min-h-screen bg-slate-50 text-[#17212b] dark:bg-[#071312]"><Toaster richColors position="top-right" />
      <div className="flex min-h-screen">
        <Sidebar mobileOpen={mobileMenuOpen} section={section} onSectionChange={(nextSection) => { setSection(nextSection); setResult(null); setStatus("idle"); }} onNewAnalysis={resetAnalysis} onClose={() => setMobileMenuOpen(false)} profile={profile} language={language} onOpenSettings={() => setSection("settings")} onLogout={onLogout} creditsRemaining={Math.max(0, 20 - Math.max(0, history.length - initialHistory.length))} creditsTotal={20} />
        <button aria-label="Fermer le menu" onClick={() => setMobileMenuOpen(false)} className={cn("fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] lg:hidden", mobileMenuOpen ? "block" : "hidden")} />
        <div className="min-w-0 flex-1">
          <Topbar theme={theme} onOpenMenu={() => setMobileMenuOpen(true)} onToggleTheme={toggleTheme ?? (() => undefined)} onOpenProfile={() => { setSection("settings"); setResult(null); setStatus("idle"); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
          <main className={cn("px-4 pb-12 sm:px-7 lg:px-12", section === "dashboard" ? "pt-14 sm:pt-16 lg:pt-20" : "pt-11 lg:pt-16")}>
            {section === "settings" ? <SettingsPanel profile={profile} onSaveProfile={saveProfile} language={language} onLanguageChange={updateLanguage} palette={palette} onPaletteChange={setPalette} fontSize={fontSize} onFontSizeChange={setFontSize} analysisCount={history.length} onClearHistory={() => { if (window.confirm(language === "fr" ? "Effacer tout l’historique des analyses ?" : "Clear all analysis history?")) { setHistory([]); setResult(null); toast.success(language === "fr" ? "Historique effacé." : "History cleared."); } }} onBack={() => setSection("dashboard")} /> : section === "advice" ? <AdviceView /> : section === "conditions" ? <ConditionsView /> : section === "history" ? <HistoryView items={history} onBack={resetAnalysis} onOpenItem={openHistoryItem} /> : status === "result" && result ? <ResultView image={image} result={result} onBack={() => { setStatus("idle"); setResult(null); }} onNewAnalysis={resetAnalysis} /> : (
              <div className="mx-auto max-w-[760px]">
                <SectionHeading title={language === "fr" ? `Bonjour ${profile.name || "Ania"}, que souhaitez-vous analyser aujourd’hui ?` : `Hello ${profile.name || "Ania"}, what would you like to analyze today?`} description={language === "fr" ? "Mode démonstration actif : réponse simulée, IA de reconnaissance en préparation" : "Demo mode is active: simulated result, image-recognition AI is in development"} />
                <div className="mx-auto mt-7 max-w-[670px]"><UploadComposer image={image} intake={intake} onIntakeChange={setIntake} status={status} onImageSelected={replaceImage} onRemoveImage={removeImage} onStartAnalysis={startAnalysis} /><TrustNote /><QuickActions onUpload={handleFilePicker} onHistory={() => setSection("history")} /></div>
                <div className="mt-10 flex justify-center gap-5 text-[9px] text-[#9aa3a9]"><span className="flex items-center gap-1"><Info size={11} className="text-[#087f62]" /> N’utilisez pas de photo identifiante</span><span className="flex items-center gap-1"><Zap size={11} className="text-[#087f62]" /> Réponse simulée · IA en préparation</span></div>
              </div>
            )}
          </main>
        </div>
      </div>
      <div className="fixed bottom-4 left-4 right-4 z-10 flex items-center justify-between rounded-[10px] border border-[#e5e8ee] bg-white/95 px-3 py-2.5 shadow-[0_10px_28px_rgba(55,57,92,0.08)] backdrop-blur lg:hidden"><span className="text-[9px] font-bold text-[#51606a]">Session active · NDO-7824</span><button onClick={() => setSection("history")} className="inline-flex items-center gap-1.5 text-[9px] font-bold text-[#087f62]"><History size={12} /> Historique</button></div>
    </div>
  );
}
