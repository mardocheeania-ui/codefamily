import { useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronRight, Folder, FolderOpen, Info, ShieldCheck, Stethoscope } from "lucide-react";

type Source = { label: string; href: string };
type ConditionFolder = {
  id: string;
  title: string;
  summary: string;
  localContext: string;
  signs: string[];
  care: string[];
  darkSkin: string;
  urgent: string[];
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  imageSource?: Source;
  sources: Source[];
};

const conditions: ConditionFolder[] = [
  {
    id: "scabies",
    title: "Gale (scabiose)",
    summary: "Démangeaisons et lésions parfois difficiles à repérer",
    localContext: "Des études scolaires camerounaises existent, mais les sources consultées ne fournissent pas de fréquence représentative pour les régions du Nord et de l’Extrême-Nord.",
    signs: [
      "Démangeaisons intenses, souvent plus fortes la nuit.",
      "Petites bosses ou boutons, notamment entre les doigts, aux poignets, dans certains plis ou à la taille.",
      "Parfois de fins sillons sinueux, couleur peau ou grisâtres, difficiles à voir. Chez les jeunes enfants, les paumes, les plantes et parfois la tête peuvent aussi être touchées.",
    ],
    care: [
      "En cas de suspicion, demandez conseil à un professionnel de santé : une photo ou ces signes ne suffisent pas pour confirmer la gale.",
      "Évitez le contact peau à peau prolongé et le partage récent de vêtements ou de literie avec une personne atteinte ou suspectée.",
      "Si la gale est confirmée, suivez les indications du professionnel pour la prise en charge des proches et le lavage des vêtements et de la literie utilisés récemment.",
    ],
    darkSkin: "Sur peau foncée, l’inflammation peut paraître grise plutôt que rouge. Des boutons couleur peau, brun-rouge ou violacés sont possibles. L’apparence varie selon les personnes.",
    urgent: [
      "Consultez en cas de suspicion, surtout si les démangeaisons persistent ou si des lésions apparaissent en se grattant.",
      "Demandez rapidement un avis si la peau devient douloureuse, chaude ou gonflée, s’il y a du pus, des plaies qui s’étendent ou de la fièvre.",
      "Des plaques épaisses et très croûteuses nécessitent aussi un avis rapide, en particulier chez une personne âgée ou immunodéprimée.",
    ],
    image: "/conditions/scabies-cdc.jpg",
    imageAlt: "Exemple clinique de lésions de gale entre les doigts, image CDC PHIL.",
    imageCredit: "CDC Public Health Image Library, image 4801. Image du domaine public; attribution CDC demandée.",
    imageSource: { label: "Crédit et conditions d’utilisation — CDC PHIL", href: "https://wwwn.cdc.gov/phil/Details.aspx?pid=4801" },
    sources: [
      { label: "OMS — Gale", href: "https://www.who.int/news-room/fact-sheets/detail/scabies" },
      { label: "CDC — Signes et symptômes", href: "https://www.cdc.gov/scabies/signs-symptoms/index.html" },
      { label: "Étude sur des élèves au Cameroun", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4950090/" },
    ],
  },
  {
    id: "tinea",
    title: "Teigne et autres dermatophytoses",
    summary: "Mycoses possibles de la peau, du cuir chevelu ou des ongles",
    localContext: "Une étude scolaire incluant Maroua et Garoua a documenté la teigne du cuir chevelu. Son résultat combiné à plusieurs régions ne permet pas d’estimer la fréquence dans toute la population du Nord ou de l’Extrême-Nord.",
    signs: [
      "Sur le corps, plaque parfois ronde et squameuse qui démange, avec une bordure plus marquée.",
      "Sur le cuir chevelu, squames, démangeaisons, cheveux cassés ou zones de perte de cheveux, surtout chez l’enfant.",
      "Entre les orteils, peau qui démange, brûle ou pèle; les ongles peuvent aussi changer d’aspect.",
    ],
    care: [
      "Gardez les plis et les espaces entre les orteils propres et aussi secs que possible.",
      "Ne partagez pas serviettes, vêtements, draps, peignes ou brosses; évitez de gratter une lésion suspecte.",
      "Ne mettez pas de crème corticoïde sur une éruption possiblement fongique sans avis professionnel : elle peut masquer ou aggraver certaines mycoses.",
    ],
    darkSkin: "La rougeur peut être peu visible. Les lésions peuvent paraître grises ou brunes, ou avoir d’autres teintes selon la personne et la zone. Aucune couleur ne confirme à elle seule une teigne.",
    urgent: [
      "Demandez un avis si le cuir chevelu ou les ongles sont touchés, si la zone s’étend, persiste, revient ou devient très douloureuse.",
      "Une zone du cuir chevelu très enflée, douloureuse, ramollie ou suppurante doit être évaluée rapidement.",
    ],
    image: "/conditions/tinea-corporis.png",
    imageAlt: "Exemple d’une lésion de teigne corporelle sur peau brune, photo publiée sous dédicace au domaine public.",
    imageCredit: "Tinea corporis.png, Corina G. — domaine public mondial selon la page de fichier Wikimedia Commons.",
    imageSource: { label: "Crédit et licence — Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Tinea_corporis.png" },
    sources: [
      { label: "OMS — Teigne et dermatophytoses", href: "https://www.who.int/news-room/fact-sheets/detail/ringworm-%28tinea%29" },
      { label: "Étude scolaire dans quatre régions du Cameroun", href: "https://pubmed.ncbi.nlm.nih.gov/41323848/" },
      { label: "CDC — Symptômes de la teigne", href: "https://www.cdc.gov/ringworm/signs-symptoms/index.html" },
      { label: "CDC — Traitement", href: "https://www.cdc.gov/ringworm/treatment/index.html" },
    ],
  },
  {
    id: "impetigo",
    title: "Impétigo",
    summary: "Infection cutanée contagieuse, souvent chez les jeunes enfants",
    localContext: "L’impétigo est décrit comme une infection fréquente chez l’enfant, mais les sources consultées ne donnent pas de taux représentatif pour le Nord ou l’Extrême-Nord du Cameroun.",
    signs: [
      "Petites lésions ou vésicules, parfois autour du nez ou de la bouche, ou sur les membres.",
      "Les lésions peuvent s’ouvrir, suinter un liquide ou du pus, puis former des croûtes jaune doré.",
      "Elles peuvent se multiplier ou s’étendre; d’autres affections peuvent toutefois leur ressembler.",
    ],
    care: [
      "Lavez doucement la zone et les mains avec de l’eau et du savon, puis séchez avec un linge propre.",
      "Évitez de gratter ou d’arracher les croûtes. Ne partagez pas serviettes, vêtements ou objets de toilette.",
      "Demandez conseil à un professionnel : un traitement peut être nécessaire après examen. N’utilisez pas d’antibiotiques restants ni de remèdes irritants.",
    ],
    darkSkin: "La rougeur initiale peut être moins visible sur peau foncée. Des vésicules, un suintement et des croûtes peuvent néanmoins apparaître; ces signes ne permettent pas un diagnostic à distance.",
    urgent: [
      "Consultez rapidement si les lésions sont nombreuses, s’étendent vite, touchent le contour des yeux ou forment de grandes cloques.",
      "Fièvre, malaise, douleur importante ou gonflement qui s’étend nécessitent aussi une évaluation rapide.",
    ],
    image: "/conditions/impetigo.jpg",
    imageAlt: "Exemple clinique d’impétigo provenant du CDC Public Health Image Library.",
    imageCredit: "Impetigo.jpg, CDC PHIL image 5154, U.S. Department of Health and Human Services — domaine public; crédit courtois recommandé.",
    imageSource: { label: "Crédit et licence — Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Impetigo.jpg" },
    sources: [
      { label: "CDC — Impétigo", href: "https://www.cdc.gov/group-a-strep/about/impetigo.html" },
      { label: "DermNet — Impétigo", href: "https://dermnetnz.org/topics/impetigo" },
      { label: "Étude sur les affections cutanées en milieu rural au Cameroun", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3445843/" },
    ],
  },
  {
    id: "eczema",
    title: "Eczéma (dermatite atopique)",
    summary: "Sécheresse et démangeaisons qui peuvent évoluer par poussées",
    localContext: "L’eczéma est courant en général, mais les données consultées ne permettent pas d’en estimer la fréquence dans le Nord et l’Extrême-Nord. Les chiffres d’autres régions ne sont pas transposables.",
    signs: [
      "Démangeaisons, parfois intenses, avec des périodes d’amélioration et de poussée.",
      "Peau sèche, rugueuse, squameuse ou fissurée; les zones touchées varient selon l’âge.",
      "Petites bosses, marques de grattage, parfois suintement ou croûtes. D’autres maladies peuvent lui ressembler.",
    ],
    care: [
      "Hydratez régulièrement les zones sèches avec un produit simple et bien toléré, notamment après le lavage.",
      "Privilégiez l’eau tiède et un lavage doux; évitez les produits ou tissus qui semblent irriter votre peau.",
      "Gardez les ongles courts et limitez le grattage. Demandez conseil avant d’utiliser un médicament ou une recette maison.",
    ],
    darkSkin: "Sur peau foncée, la rougeur peut être moins apparente; selon la personne, la peau peut paraître brunâtre, violacée ou grisâtre, ou changer de teinte après l’inflammation. Ces variations ne sont pas universelles.",
    urgent: [
      "Demandez rapidement un avis si la peau devient douloureuse, chaude, gonflée, suintante, croûteuse ou s’aggrave soudainement.",
      "Fièvre ou malaise général avec une poussée nécessitent une évaluation urgente. Des cloques douloureuses qui se propagent doivent être évaluées immédiatement.",
    ],
    sources: [
      { label: "NHS — Eczéma atopique", href: "https://www.nhs.uk/conditions/atopic-eczema/" },
      { label: "AAD — Signes d’eczéma atopique", href: "https://www.aad.org/public/diseases/eczema/types/atopic-dermatitis/symptoms" },
      { label: "Étude hospitalière à Yaoundé", href: "https://doi.org/10.7241/ourd.20232.4" },
    ],
  },
  {
    id: "acne",
    title: "Acné",
    summary: "Points noirs, boutons et parfois marques après leur disparition",
    localContext: "L’acné est courante, notamment à l’adolescence. Les études camerounaises consultées ne permettent pas d’en déduire une fréquence représentative pour le Nord ou l’Extrême-Nord.",
    signs: [
      "Points noirs ou petits boutons blancs, couleur de peau ou en relief.",
      "Certains boutons peuvent être sensibles; des lésions profondes et douloureuses peuvent survenir.",
      "Des marques plus foncées ou des cicatrices peuvent rester après la guérison des boutons.",
    ],
    care: [
      "Lavez doucement la peau matin et soir si cela lui convient; évitez de frotter ou de décaper.",
      "Ne percez pas et ne pressez pas les boutons. Choisissez, si possible, des produits indiqués non comédogènes.",
      "En cas de chaleur ou de transpiration, des vêtements amples et respirants peuvent limiter les frottements sur le corps.",
    ],
    darkSkin: "Sur peau foncée, l’inflammation peut être moins visiblement rouge. Des marques plates brunes peuvent persister après les boutons sans être nécessairement des cicatrices; cela varie selon les personnes.",
    urgent: [
      "Consultez si les boutons sont nombreux, profonds ou douloureux, laissent des cicatrices, persistent malgré des soins doux ou affectent le moral.",
      "Demandez rapidement un avis si la peau devient chaude et gonflée ou semble infectée.",
    ],
    sources: [
      { label: "DermNet — Acné", href: "https://dermnetnz.org/topics/acne-vulgaris" },
      { label: "NHS — Acné", href: "https://www.nhs.uk/conditions/acne/" },
      { label: "AAD — Conseils contre l’acné sur peau foncée", href: "https://www.aad.org/public/diseases/acne/diy/skin-color" },
      { label: "Étude sur les maladies cutanées en milieu rural au Cameroun", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3445843/" },
    ],
  },
];

export default function ConditionsView() {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const folder = conditions.find((item) => item.id === openFolderId);

  if (folder) {
    return (
      <div className="mx-auto max-w-[860px] animate-[fadeIn_240ms_ease-out]">
        <button onClick={() => setOpenFolderId(null)} className="mb-5 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#66727d] transition hover:text-[#087f62] dark:text-slate-300"><ArrowLeft size={13} /> Retour aux dossiers</button>
        <article className="overflow-hidden rounded-[14px] border border-[#e7e8ee] bg-white shadow-[0_10px_28px_rgba(55,57,92,0.05)] dark:border-white/10 dark:bg-[#101d1b]">
          <div className="p-5 sm:p-6">
            <div className="flex items-start gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-[11px] bg-[#eaf9f2] text-[#087f62]"><FolderOpen size={21} /></span><div><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#087f62]">Dossier santé · Information générale</p><h1 className="mt-1 text-[22px] font-extrabold tracking-[-0.035em] text-[#17212b] dark:text-white">{folder.title}</h1><p className="mt-1 text-[10px] text-[#7b858e] dark:text-slate-400">{folder.summary}</p></div></div>
            {folder.image && <figure className="mt-5 overflow-hidden rounded-[10px] border border-[#e8ece9] bg-[#f7f8f7] dark:border-white/10 dark:bg-black/20"><img src={folder.image} alt={folder.imageAlt ?? "Image clinique illustrative"} className="max-h-[300px] w-full object-cover sm:object-contain" /><figcaption className="space-y-1 px-3 py-2 text-[8px] leading-4 text-[#69737c] dark:text-slate-400"><span className="block">{folder.imageCredit}</span><a href={folder.imageSource?.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-[#087f62] underline-offset-2 hover:underline dark:text-emerald-300">{folder.imageSource?.label} <ArrowUpRight size={10} /></a></figcaption></figure>}
            <p className="mt-4 rounded-[8px] bg-[#f2f8f5] px-3 py-2.5 text-[9px] leading-4 text-[#52625a] dark:bg-white/5 dark:text-slate-300"><span className="font-bold">Repère pour le septentrion :</span> {folder.localContext}</p>
            <section className="mt-5"><h2 className="text-[11px] font-extrabold text-[#25313b] dark:text-white">Signes possibles</h2><ul className="mt-2 space-y-2">{folder.signs.map((item) => <li key={item} className="flex gap-2 rounded-[8px] bg-[#f7faf8] px-3 py-2.5 text-[9px] leading-4 text-[#4f5c64] dark:bg-white/5 dark:text-slate-200"><span className="mt-1 size-1.5 shrink-0 rounded-full bg-[#2aaa7b]" />{item}</li>)}</ul></section>
            <section className="mt-5"><h2 className="text-[11px] font-extrabold text-[#25313b] dark:text-white">Gestes prudents</h2><ol className="mt-2 space-y-2">{folder.care.map((item, index) => <li key={item} className="flex gap-3 rounded-[8px] bg-[#f7faf8] p-3 text-[9px] leading-4 text-[#4f5c64] dark:bg-white/5 dark:text-slate-200"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#d9f4e7] text-[8px] font-extrabold text-[#087f62]">{index + 1}</span><span>{item}</span></li>)}</ol></section>
            <div className="mt-5 rounded-[9px] border border-[#dcebe3] bg-[#f8fcf9] p-3 dark:border-white/10 dark:bg-white/[0.03]"><p className="flex items-center gap-1.5 text-[9px] font-extrabold text-[#087f62]"><ShieldCheck size={12} /> Repère peau foncée</p><p className="mt-1 text-[9px] leading-4 text-[#53615b] dark:text-slate-300">{folder.darkSkin}</p></div>
            <section className="mt-5 rounded-[9px] border border-[#f0e1c4] bg-[#fffaf0] p-3 dark:border-amber-200/10 dark:bg-amber-200/[0.04]"><h2 className="text-[10px] font-extrabold text-[#856438] dark:text-amber-200">Quand consulter</h2><ul className="mt-2 space-y-1.5">{folder.urgent.map((item) => <li key={item} className="flex gap-2 text-[9px] leading-4 text-[#6d5a3d] dark:text-amber-100/80"><span className="mt-1 size-1 shrink-0 rounded-full bg-[#c58a3e]" />{item}</li>)}</ul></section>
            <div className="mt-5 border-t border-[#edf0ee] pt-4 dark:border-white/10"><p className="mb-2 text-[9px] font-extrabold text-[#25313b] dark:text-white">Sources consultées</p><div className="flex flex-wrap gap-x-4 gap-y-2">{folder.sources.map((source) => <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[8px] font-bold text-[#087f62] underline-offset-2 hover:underline dark:text-emerald-300">{source.label} <ArrowUpRight size={9} /></a>)}</div></div>
          </div>
          <p className="flex items-start gap-2 border-t border-[#edf0ee] bg-[#fbfcfb] px-5 py-3 text-[8px] leading-4 text-[#69737c] dark:border-white/10 dark:bg-black/10 dark:text-slate-400"><Info size={12} className="mt-0.5 shrink-0 text-[#087f62]" />Ces descriptions et images montrent des exemples possibles; elles ne permettent pas de poser un diagnostic. Une consultation est nécessaire pour confirmer la cause et le traitement.</p>
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[900px] animate-[fadeIn_240ms_ease-out]">
      <div className="mb-6"><p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#087f62]">Bibliothèque dermatologique</p><h1 className="mt-2 text-[28px] font-extrabold tracking-[-0.04em] text-[#17212b] dark:text-white">Maladies de peau</h1><p className="mt-2 max-w-[620px] text-[11px] leading-5 text-[#69737c] dark:text-slate-400">Ouvrez un dossier pour découvrir des signes possibles, des gestes prudents et des repères adaptés aux différentes carnations.</p></div>
      <div className="mb-5 flex gap-2 rounded-[9px] border border-[#dcebe3] bg-[#f4faf6] px-3 py-2.5 text-[9px] leading-4 text-[#53615b] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"><Info size={13} className="mt-0.5 shrink-0 text-[#087f62]" /><span>Les données ne permettent pas de classer ces maladies par fréquence dans tout le Nord ou l’Extrême-Nord. Une étude scolaire a documenté la teigne à Maroua et Garoua, sans établir un taux représentatif de la population régionale.</span></div>
      <div className="grid gap-3 sm:grid-cols-2">{conditions.map((item, index) => (
        <button key={item.id} onClick={() => setOpenFolderId(item.id)} className="group relative flex min-h-[180px] flex-col overflow-hidden rounded-[12px] border border-[#e7e8ee] bg-white text-left shadow-[0_7px_20px_rgba(55,57,92,0.035)] transition hover:-translate-y-0.5 hover:border-[#bce8d5] hover:shadow-[0_10px_24px_rgba(8,127,98,0.09)] dark:border-white/10 dark:bg-[#101d1b]">
          {item.image ? <div className="relative h-[116px] w-full overflow-hidden bg-[#eff4f1]"><img src={item.image} alt={item.imageAlt ?? "Image clinique illustrative"} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" /><span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-1 text-[7px] font-semibold text-white">Image illustrative</span></div> : <div className="flex h-[116px] w-full items-center justify-center bg-[linear-gradient(135deg,#edf7f1,#f8f4ee)] dark:bg-[linear-gradient(135deg,#14241e,#22201b)]"><span className="grid size-12 place-items-center rounded-[14px] bg-white/80 text-[#087f62] shadow-sm dark:bg-white/10"><Folder size={22} /></span></div>}
          <span className="flex w-full items-start gap-3 p-4"><span className="min-w-0 flex-1"><span className="block text-[8px] font-bold uppercase tracking-[0.15em] text-[#8b949b]">Dossier {String(index + 1).padStart(2, "0")}</span><span className="mt-1 block text-[12px] font-extrabold text-[#303942] dark:text-slate-100">{item.title}</span><span className="mt-1 block text-[9px] leading-4 text-[#7b858e] dark:text-slate-400">{item.summary}</span></span><ChevronRight size={14} className="mt-5 shrink-0 text-[#a9b1b7] transition group-hover:translate-x-0.5 group-hover:text-[#087f62]" aria-hidden="true" /></span>
        </button>
      ))}</div>
      <p className="mt-5 rounded-[8px] bg-[#f5f9f7] px-3 py-2.5 text-[9px] leading-4 text-[#69737c] dark:bg-white/5 dark:text-slate-300">Ces dossiers sont informatifs, non exhaustifs et ne remplacent pas une consultation. Les photos présentent un cas particulier et ne servent pas à l’autodiagnostic.</p>
    </div>
  );
}
