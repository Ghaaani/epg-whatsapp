"use strict";
const { contacts, demo, schoolPhones } = EPG_DIRECTORY;
const namespace = demo ? "epg-stage-demo-" : "";
const KEY = namespace + "epg-stage-fes-state-v1",
  DIRECTORY = namespace + "epg-stage-fes-local-directory-v4",
  DRAFTS = namespace + "epg-stage-fes-ar-drafts-v4",
  LANG_KEY = namespace + "epg-stage-fes-ui-lang-v5";
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const words = {
  en: {
    title: "Internship requests in Fès",
    subtitle:
      "{count} workshops, companies and organizations. One Arabic message each, which you read before it goes.",
    total: "organizations",
    mobile: "mobile numbers",
    fixed: "landlines",
    saved: "saved in the EPG directory",
    sent: "marked as sent",
    introTitle: "One action per company",
    intro:
      "Click “Save & Send”. The company name and number are saved in this local EPG dashboard, and WhatsApp Web opens with its Arabic message already prepared for review.",
    limitations:
      "Install the included EPG Chrome extension to attempt saving or renaming the actual WhatsApp contact. Check the extension’s result in WhatsApp. The dashboard saves locally; only WhatsApp confirms a real contact save. You must send the message yourself.",
    waHome: "Open WhatsApp Web",
    search: "Search company, number, activity…",
    resetFilters: "Clear filters",
    allSectors: "All training fields",
    all: "All contacts",
    todo: "Not contacted",
    opened: "WhatsApp opened",
    sentFilter: "Sent (confirmed)",
    mobileFilter: "Mobile only",
    fixedFilter: "Landlines only",
    noWa: "No WhatsApp",
    savedFilter: "Saved in EPG directory",
    export: "Export tracking CSV",
    backup: "Download backup",
    restore: "Restore backup",
    results: "companies shown",
    send: "Save & Send",
    notContacted: "Not contacted",
    chatOpened: "Chat opened",
    sentState: "Sent (confirmed)",
    noWhatsapp: "No WhatsApp",
    positive: "Positive response",
    negative: "Negative response",
    called: "Phone call",
    epgSaved: "Saved in EPG dashboard",
    epgNotSaved: "Not yet saved locally",
    fixedCaution: "Landline, so WhatsApp is not guaranteed",
    contactName: "Name to use in WhatsApp",
    copyName: "Copy contact name",
    nameCopied: "Contact name copied",
    renameHint:
      "Existing contacts with names without V2 are kept. New contacts use this suggested V2 name.",
    msgTitle: "Arabic message (editable)",
    copy: "Copy message",
    reset: "Reset Arabic text",
    status: "Tracking status",
    notes: "Notes / contact person",
    notesHint: "Response, name, date…",
    record: "Save follow-up",
    source: "Contact source",
    panelHint:
      "Saving the record here does not add it to WhatsApp contacts. The chat opens with the message ready, but you must press Send.",
    notFound: "No matching companies.",
    toastOpened:
      "Saved in EPG directory and opened WhatsApp. Verify the number and press Send there.",
    toastBlocked:
      "Browser blocked the chat. Allow pop-ups for this page and try again.",
    toastSaved: "Follow-up updated",
    toastCopied: "Message copied",
    toastCopyError: "Copy failed. Please select the text manually.",
    toastBackup: "Backup restored",
    toastInvalid: "Could not read the backup.",
    confirmRestore: "Replace tracking data with the selected backup?",
    footer:
      "Data gathered for EPG internship requests in Fès. Check each number and whether it uses WhatsApp. Respect requests not to be contacted again.",
    select: "Select company",
    notePhone: "Phone number",
    sourceLabel: "Source",
  },
  fr: {
    title: "Demandes de stage à Fès",
    subtitle:
      "{count} ateliers, entreprises et organismes. Un message en arabe pour chacun, relu avant l’envoi.",
    total: "établissements",
    mobile: "numéros mobiles",
    fixed: "lignes fixes",
    saved: "enregistrés dans le répertoire EPG",
    sent: "marqués comme envoyés",
    introTitle: "Une action par établissement",
    intro:
      "Cliquez sur « Enregistrer et envoyer ». Le nom et le numéro sont enregistrés dans le tableau EPG local, et WhatsApp Web s’ouvre avec le message arabe prérempli à vérifier.",
    limitations:
      "Installez l’extension Chrome EPG incluse pour tenter l’enregistrement ou le renommage dans WhatsApp Web. Vérifiez le résultat affiché par l’extension dans WhatsApp. Le tableau enregistre localement ; seul WhatsApp confirme l’enregistrement réel. Envoyez le message vous-même.",
    waHome: "Ouvrir WhatsApp Web",
    search: "Rechercher entreprise, numéro, activité…",
    resetFilters: "Réinitialiser",
    allSectors: "Toutes les filières",
    all: "Tous les contacts",
    todo: "Non contactés",
    opened: "Conversation ouverte",
    sentFilter: "Envoyés (confirmés)",
    mobileFilter: "Mobiles uniquement",
    fixedFilter: "Lignes fixes uniquement",
    noWa: "Sans WhatsApp",
    savedFilter: "Enregistrés dans EPG",
    export: "Exporter le suivi CSV",
    backup: "Télécharger la sauvegarde",
    restore: "Restaurer une sauvegarde",
    results: "établissements affichés",
    send: "Enregistrer et envoyer",
    notContacted: "Non contacté",
    chatOpened: "Conversation ouverte",
    sentState: "Envoyé (confirmé)",
    noWhatsapp: "Sans WhatsApp",
    positive: "Réponse positive",
    negative: "Réponse négative",
    called: "Appel effectué",
    epgSaved: "Enregistré dans EPG",
    epgNotSaved: "Non enregistré localement",
    fixedCaution: "Ligne fixe, WhatsApp non garanti",
    contactName: "Nom à utiliser dans WhatsApp",
    copyName: "Copier le nom du contact",
    nameCopied: "Nom du contact copié",
    renameHint:
      "Les contacts existants sans V2 conservent leur nom. Les nouveaux contacts utilisent ce nom proposé V2.",
    msgTitle: "Message arabe (modifiable)",
    copy: "Copier le message",
    reset: "Réinitialiser le texte",
    status: "Statut de prospection",
    notes: "Notes / responsable",
    notesHint: "Réponse, nom, date…",
    record: "Enregistrer le suivi",
    source: "Source du contact",
    panelHint:
      "L’enregistrement dans ce tableau n’ajoute pas automatiquement le contact dans WhatsApp. Le message s’ouvre sans être envoyé.",
    notFound: "Aucun résultat.",
    toastOpened:
      "Enregistré dans EPG et ouverture de WhatsApp. Vérifiez le numéro et appuyez sur Envoyer.",
    toastBlocked:
      "Le navigateur a bloqué WhatsApp. Autorisez les fenêtres et réessayez.",
    toastSaved: "Suivi mis à jour",
    toastCopied: "Message copié",
    toastCopyError: "Copie impossible : sélectionnez le texte.",
    toastBackup: "Sauvegarde restaurée",
    toastInvalid: "Sauvegarde illisible.",
    confirmRestore: "Remplacer le suivi actuel par la sauvegarde ?",
    footer:
      "Données collectées pour les démarches de stage EPG à Fès. Vérifiez les numéros et WhatsApp. Respectez les refus de contact.",
    select: "Sélectionner",
    notePhone: "Numéro de téléphone",
    sourceLabel: "Source",
  },
  ar: {
    title: "طلبات التدريب بفاس",
    subtitle:
      "{count} ورشة وشركة ومؤسسة. رسالة عربية لكل واحدة، تراجعها قبل إرسالها.",
    total: "شركة ومؤسسة",
    mobile: "أرقام محمولة",
    fixed: "أرقام ثابتة",
    saved: "محفوظة في دليل EPG",
    sent: "إرسال مؤكد يدوياً",
    introTitle: "زر واحد لكل مؤسسة",
    intro:
      "اضغط «حفظ وإرسال». سيتم حفظ اسم المؤسسة ورقمها في لوحة EPG على هذا المتصفح، ثم فتح WhatsApp Web بالرسالة العربية الجاهزة للمراجعة.",
    limitations:
      "ثبّت إضافة EPG لمتصفح Chrome لمحاولة حفظ جهة الاتصال أو تعديل اسمها داخل واتساب ويب. تحقق من النتيجة في واتساب. تُحفظ المتابعة محلياً في EPG؛ أما الإرسال فيتم يدوياً.",
    waHome: "فتح WhatsApp Web",
    search: "بحث بالاسم أو الرقم أو النشاط…",
    resetFilters: "مسح الفلاتر",
    allSectors: "جميع الشعب",
    all: "جميع الجهات",
    todo: "غير مرسلة",
    opened: "فُتحت المحادثة",
    sentFilter: "مرسلة (مؤكدة)",
    mobileFilter: "الأرقام المحمولة",
    fixedFilter: "الأرقام الثابتة",
    noWa: "بدون واتساب",
    savedFilter: "محفوظة في دليل EPG",
    export: "تصدير المتابعة CSV",
    backup: "نسخة احتياطية",
    restore: "استرجاع نسخة",
    results: "جهة معروضة",
    send: "حفظ وإرسال",
    notContacted: "لم تُرسل",
    chatOpened: "فُتحت المحادثة",
    sentState: "تم الإرسال (مؤكد)",
    noWhatsapp: "لا يوجد واتساب",
    positive: "رد إيجابي",
    negative: "رد سلبي",
    called: "اتصال هاتفي",
    epgSaved: "محفوظة في دليل EPG",
    epgNotSaved: "غير محفوظة محلياً",
    fixedCaution: "رقم ثابت، واتساب غير مؤكد",
    contactName: "الاسم المقترح لحفظه في واتساب",
    copyName: "نسخ اسم جهة الاتصال",
    nameCopied: "تم نسخ اسم جهة الاتصال",
    renameHint:
      "تُحفظ الأسماء الموجودة التي لا تتضمن V2 دون تغيير. تستعمل جهات الاتصال الجديدة الاسم المقترح V2.",
    msgTitle: "الرسالة العربية (قابلة للتعديل)",
    copy: "نسخ الرسالة",
    reset: "استرجاع النص الأصلي",
    status: "حالة التواصل",
    notes: "ملاحظات / اسم المسؤول",
    notesHint: "رد المؤسسة، التاريخ، اسم المسؤول…",
    record: "حفظ حالة المؤسسة",
    source: "مصدر الرقم",
    panelHint:
      "حفظ الجهة هنا لا يضيفها تلقائياً لجهات اتصال واتساب. فتح المحادثة لا يعني إرسال الرسالة.",
    notFound: "لا توجد نتائج.",
    toastOpened: "حُفظت في دليل EPG وفتحت واتساب. تأكد من الرقم واضغط إرسال.",
    toastBlocked: "المتصفح منع فتح واتساب. اسمح بالنوافذ المنبثقة وحاول مجدداً.",
    toastSaved: "تم تحديث المتابعة",
    toastCopied: "تم نسخ الرسالة",
    toastCopyError: "تعذر النسخ؛ حدد النص يدوياً.",
    toastBackup: "تم استرجاع النسخة",
    toastInvalid: "تعذر قراءة النسخة الاحتياطية.",
    confirmRestore: "هل تريد استبدال بيانات المتابعة الحالية بالنسخة؟",
    footer:
      "لائحة أولية للتواصل حول تدريب طلبة EPG بفاس. يجب تأكيد الأرقام ووجود WhatsApp. يُرجى احترام رغبة الجهات التي ترفض التواصل.",
    select: "اختيار مؤسسة",
    notePhone: "رقم الهاتف",
    sourceLabel: "المصدر",
  },
};
Object.assign(words.en, {
  undo: "Undo",
  resetDone: "Original message restored",
  landline: "Landline",
  files: "Files",
  saveNext: "Save and next",
  unsaved: "Not saved yet",
  back: "List",
  skip: "Skip to the search",
  soundOn: "Sound on",
  soundOff: "Sound off",
  wall: "{sent} of {count} marked as sent. One square per company, in the order of the list.",
});
Object.assign(words.fr, {
  undo: "Annuler",
  resetDone: "Message initial rétabli",
  landline: "Ligne fixe",
  files: "Fichiers",
  saveNext: "Enregistrer, puis suivant",
  unsaved: "Pas encore enregistré",
  back: "Liste",
  skip: "Aller à la recherche",
  soundOn: "Son activé",
  soundOff: "Son coupé",
  wall: "{sent} sur {count} marqués comme envoyés. Un carré par établissement, dans l’ordre de la liste.",
});
Object.assign(words.ar, {
  undo: "تراجع",
  resetDone: "تم استرجاع النص الأصلي",
  landline: "رقم ثابت",
  files: "ملفات",
  saveNext: "حفظ ثم التالي",
  unsaved: "لم يُحفظ بعد",
  back: "اللائحة",
  skip: "الانتقال إلى البحث",
  soundOn: "الصوت مفعّل",
  soundOff: "الصوت متوقف",
  wall: "{sent} من {count} مؤكدة الإرسال. مربع لكل مؤسسة بترتيب اللائحة.",
});
const statusCodes = [
  "À contacter",
  "Lien ouvert",
  "Envoyé (confirmé)",
  "Pas de WhatsApp",
  "Réponse positive",
  "Réponse négative",
  "Appel effectué",
];
const statusLabels = {
  "À contacter": "notContacted",
  "Lien ouvert": "chatOpened",
  "Envoyé (confirmé)": "sentState",
  "Pas de WhatsApp": "noWhatsapp",
  "Réponse positive": "positive",
  "Réponse négative": "negative",
  "Appel effectué": "called",
};
const filterChoices = [
  ["all", "all"],
  ["todo", "todo"],
  ["opened", "opened"],
  ["sent", "sentFilter"],
  ["positive", "positive"],
  ["negative", "negative"],
  ["called", "called"],
  ["mobile", "mobileFilter"],
  ["fixed", "fixedFilter"],
  ["noWA", "noWa"],
  ["saved", "savedFilter"],
];
const shapes = {
  "À contacter": ["none", '<circle cx="13" cy="13" r="5.5"/>'],
  "Lien ouvert": ["opened", '<path d="m6 14 4.5 4.5L20 8"/>'],
  "Envoyé (confirmé)": [
    "sent",
    '<path d="m2 14 4.5 4.5L16 8"/><path d="m11.5 17 1.5 1.5L23 8"/>',
  ],
  "Pas de WhatsApp": [
    "no",
    '<circle cx="13" cy="13" r="8"/><path d="m7.5 18.5 11-11"/>',
  ],
  "Réponse positive": [
    "yes",
    '<path d="M4 7.5h18v11.5h-9l-5 4v-4H4z"/><path d="m9 13 3 2.8 5-5.300"/>',
  ],
  "Réponse négative": [
    "no",
    '<path d="M4 7.5h18v11.5h-9l-5 4v-4H4z"/><path d="M10 13.300h6"/>',
  ],
  "Appel effectué": [
    "called",
    '<path d="M8.5 4.5 6 6c-.8 6.5 6.5 14.5 13.5 14.5l2-3-4.5-3-2 1.800c-2-.8-4-3-4.700-5L12 9z"/>',
  ],
};
const plane =
  '<svg class="plane" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.5 4.5 21 12 3.5 19.5 6 12z"/><path d="M6 12h8"/></svg>';
const kind = (code) => (shapes[code] || shapes["À contacter"])[0];
function mark(code, landed) {
  const [name, path] = shapes[code] || shapes["À contacter"];
  return `<svg class="mark ${name}${landed ? " landed" : ""}" viewBox="0 0 26 26" aria-hidden="true">${path}</svg>`;
}
function readJSON(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "{}") || {};
  } catch (e) {
    return {};
  }
}
let lang;
try {
  lang = localStorage.getItem(LANG_KEY) || "ar";
} catch (e) {
  lang = "ar";
}
if (!words[lang]) lang = "ar";
let state = readJSON(KEY),
  directory = readJSON(DIRECTORY),
  drafts = readJSON(DRAFTS);
let selected = contacts[0].id;
let search = "",
  sector = "",
  filter = "all";
let toastTimer;
// Follow-up typed but not saved, so that a search or another company never erases it.
const pending = {};
let justSaved = 0,
  listScroll = 0,
  sound = false;
const narrow = window.matchMedia
  ? matchMedia("(max-width: 860px)")
  : { matches: false };
const demoText = {
  ar: {
    introTitle: "نسخة تجريبية ببيانات خيالية",
    intro:
      "اختر مؤسسة لمراجعة الرسالة وتعديلها، ثم جرّب حفظ المتابعة أو تصديرها.",
    limitations:
      "فتح المحادثات وتسجيل جهات الاتصال في واتساب معطّلان. لا تُدخل بيانات حقيقية هنا.",
    send: "معاينة الرسالة",
    panelHint: "هذه المعاينة محلية. لا تُرسل أي رسالة.",
  },
  fr: {
    introTitle: "Démonstration avec des fiches fictives",
    intro:
      "Choisissez une fiche pour relire le message, modifier le brouillon et tester le suivi ou les exports.",
    limitations:
      "Les conversations et les modifications dans WhatsApp sont désactivées. Utilisez des données fictives.",
    send: "Voir le message",
    panelHint:
      "La prévisualisation reste locale. Aucun message ne sera envoyé.",
  },
  en: {
    introTitle: "Demo with fictional records",
    intro:
      "Choose a record to review the Arabic draft, edit it and try the tracking or export controls.",
    limitations:
      "WhatsApp conversations and contact changes are disabled. Keep real information out of the demo.",
    send: "Preview message",
    panelHint: "This preview stays local. No message will be sent.",
  },
};
function t(s) {
  return (demo && demoText[lang][s]) || words[lang][s] || s;
}
function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    localStorage.setItem(DIRECTORY, JSON.stringify(directory));
    localStorage.setItem(DRAFTS, JSON.stringify(drafts));
    localStorage.setItem(LANG_KEY, lang);
  } catch (e) {
    console.warn("Local storage unavailable", e);
  }
}
function migrateSavedNames() {
  let changed = false;
  for (const c of contacts) {
    const existing = directory[c.id];
    if (!existing || typeof existing !== "object" || Array.isArray(existing))
      continue;
    const preservedName =
      typeof existing.name === "string" &&
      existing.name.trim() &&
      !/\bV2\b/i.test(existing.name)
        ? existing.name
        : c.contactName;
    if (existing.name !== preservedName || existing.sector !== c.sector) {
      directory[c.id] = { ...existing, name: preservedName, sector: c.sector };
      changed = true;
    }
  }
  return changed;
}
if (migrateSavedNames()) persist();
function statusOf(c) {
  return state[c.id] || { state: "À contacter", date: "", note: "" };
}
// Keep the official phone line in left-to-right order when restoring old Arabic drafts.
function fixSchoolPhones(msg) {
  if (!schoolPhones) return msg;
  const oldLine =
    /للتواصل:[ \t]*(?:\r?\n[ \t]*)?[\u200e\u202a\u2066]*(?:\(\+212\)\s*)?0[5-7](?:[ \t]*\d){8}(?:[ \t]*\/[ \t]*(?:\(\+212\)\s*)?0[5-7](?:[ \t]*\d){8}){1,2}[\u200e\u202c\u2069]*/g;
  return msg.replace(oldLine, (line) => {
    const numbers = line
      .replace(/\(\+212\)/g, "")
      .replace(/[^\d/]/g, "")
      .split("/");
    const official = schoolPhones.replace(/[^\d/]/g, "").split("/");
    if (!numbers.every((n) => official.includes(n))) return line;
    return "للتواصل:\n\u200e\u2066" + schoolPhones + "\u2069\u200e";
  });
}
function messageOf(c) {
  return fixSchoolPhones(drafts[c.id] ?? c.message);
}
function toast(msg, undo) {
  let el = $("toast");
  el.textContent = msg;
  if (undo) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = t("undo");
    b.onclick = () => {
      el.classList.remove("show");
      undo();
    };
    el.append(b);
  }
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(
    () => el.classList.remove("show"),
    undo ? 8000 : 4600,
  );
}
function setLanguage(next) {
  if (!words[next]) return;
  lang = next;
  persist();
  renderAll();
}
// Normalize a comparison copy only. Original contact names and drafts stay intact.
function searchKey(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\p{M}ـ]/gu, "")
    .replace(/[٠-٩۰-۹]/g, (c) => String(c.charCodeAt(0) & 15))
    .toLowerCase();
}
function visible() {
  const q = searchKey(search.trim());
  const digits = /^[+\d\s().-]+$/.test(q) ? q.replace(/\D/g, "") : "";
  return contacts.filter(
    (c) =>
      (!sector || c.sector === sector) &&
      (!q ||
        searchKey(
          [
            c.name,
            c.sector,
            c.phone,
            c.address,
            c.contactName,
            c.activity,
          ].join(" "),
        ).includes(q) ||
        (digits && searchKey(c.phone).replace(/\D/g, "").includes(digits))) &&
      (filter === "all" ||
        (filter === "todo" &&
          ![
            "Envoyé (confirmé)",
            "Réponse positive",
            "Réponse négative",
            "Pas de WhatsApp",
          ].includes(statusOf(c).state)) ||
        (filter === "positive" && statusOf(c).state === "Réponse positive") ||
        (filter === "negative" && statusOf(c).state === "Réponse négative") ||
        (filter === "called" && statusOf(c).state === "Appel effectué") ||
        (filter === "opened" && statusOf(c).state === "Lien ouvert") ||
        (filter === "sent" &&
          ["Envoyé (confirmé)", "Réponse positive"].includes(
            statusOf(c).state,
          )) ||
        (filter === "mobile" && c.mobile) ||
        (filter === "fixed" && !c.mobile) ||
        (filter === "noWA" && statusOf(c).state === "Pas de WhatsApp") ||
        (filter === "saved" && directory[c.id])),
  );
}
function openedMessage(c) {
  if (demo) {
    selected = c.id;
    renderAll();
    openPanel();
    if (!narrow.matches) $("message").focus();
    return;
  }
  if (!/^212[567]\d{8}$/.test(c.digits)) return;
  const msg = fixSchoolPhones(
    c.id === selected ? ($("message")?.value ?? messageOf(c)) : messageOf(c),
  );
  const url =
    "https://web.whatsapp.com/send?phone=" +
    encodeURIComponent(c.digits) +
    "&text=" +
    encodeURIComponent(msg) +
    "&epg_save_contact=1";
  // Best effort: copy the suggested contact name for pasting into WhatsApp's Add Contact dialog.
  try {
    if (navigator.clipboard?.writeText)
      navigator.clipboard.writeText(c.contactName).catch(() => {});
  } catch (e) {}
  // A user click opens WhatsApp; WhatsApp itself remains in control of sending and contacts.
  const target = window.open(url, "_blank");
  if (!target) {
    toast(t("toastBlocked"));
    return;
  }
  try {
    target.opener = null;
  } catch (e) {}
  drafts[c.id] = msg;
  const oldEntry = directory[c.id];
  const preservedName =
    typeof oldEntry?.name === "string" &&
    oldEntry.name.trim() &&
    !/\bV2\b/i.test(oldEntry.name)
      ? oldEntry.name
      : c.contactName;
  directory[c.id] = {
    ...oldEntry,
    name: preservedName,
    phone: c.phone,
    sector: c.sector,
    recordedAt: oldEntry?.recordedAt || new Date().toISOString(),
  };
  const st = statusOf(c);
  if (st.state === "À contacter")
    state[c.id] = {
      ...st,
      state: "Lien ouvert",
      date: new Date().toISOString().slice(0, 10),
    };
  selected = c.id;
  persist();
  renderAll();
  toast(t("toastOpened"));
}
// Two short clicks, like the ticks landing. Off until the person turns it on.
let audio;
function clicks(count) {
  if (!sound) return;
  try {
    audio ??= new AudioContext();
    for (let i = 0; i < count; i++) {
      const at = audio.currentTime + 0.05 + i * 0.13,
        osc = audio.createOscillator(),
        gain = audio.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(i ? 1320 : 990, at);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.16, at + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.1);
      osc.connect(gain).connect(audio.destination);
      osc.start(at);
      osc.stop(at + 0.12);
    }
  } catch (e) {}
}
// On a phone the company opens on its own screen, and the phone's back button returns to the list.
function openPanel() {
  if (!narrow.matches || document.body.classList.contains("reading")) return;
  listScroll = scrollY;
  document.body.classList.add("reading");
  history.pushState({ reading: true }, "");
  scrollTo(0, 0);
  $("panel").focus({ preventScroll: true });
}
function choose(id) {
  selected = id;
  renderAll();
  openPanel();
  if (!narrow.matches) {
    const row = document.querySelector(`[data-select="${id}"]`);
    row?.focus({ preventScroll: true });
    row?.closest(".card").scrollIntoView?.({ block: "nearest" });
  }
}
function fill(id, choices, current) {
  $(id).innerHTML = choices
    .map(
      ([value, label]) =>
        `<option value="${esc(value)}"${value === current ? " selected" : ""}>${esc(label)}</option>`,
    )
    .join("");
}
function renderAll() {
  const count = (test) => contacts.filter(test).length;
  const arr = visible();
  const sent = count((c) =>
    ["Envoyé (confirmé)", "Réponse positive"].includes(statusOf(c).state),
  );
  $("waHome").hidden = demo;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = "EPG, " + t("title");
  document.querySelectorAll(".lang").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  const texts = {
    skip: "skip",
    pageTitle: "title",
    labelTotal: "total",
    labelMobile: "mobile",
    labelFixed: "fixed",
    labelSaved: "saved",
    labelSent: "sent",
    introTitle: "introTitle",
    introText: "intro",
    limitations: "limitations",
    waHome: "waHome",
    resetFilters: "resetFilters",
    files: "files",
    export: "export",
    backup: "backup",
    restoreButton: "restore",
    sound: sound ? "soundOn" : "soundOff",
  };
  for (const id in texts) $(id).textContent = t(texts[id]);
  $("pageSubtitle").textContent = t("subtitle").replace(
    "{count}",
    contacts.length,
  );
  $("statTotal").textContent = contacts.length;
  $("statMobile").textContent = count((c) => c.mobile);
  $("statFixed").textContent = count((c) => !c.mobile);
  $("statSaved").textContent = count((c) => directory[c.id]);
  $("statSent").textContent = sent;
  $("resetFilters").disabled = !search && !sector && filter === "all";
  $("search").placeholder = t("search");
  $("search").setAttribute("aria-label", t("search"));
  $("search").value = search;
  fill(
    "sector",
    [
      ["", t("allSectors")],
      ...[...new Set(contacts.map((c) => c.sector))].map((s) => [s, s]),
    ],
    sector,
  );
  $("sector").setAttribute("aria-label", t("allSectors"));
  fill(
    "filter",
    filterChoices.map(([code, label]) => [code, t(label)]),
    filter,
  );
  $("filter").setAttribute("aria-label", t("status"));
  $("footer").innerHTML =
    esc(t("footer")) +
    ' <a href="https://epg.ma/index.php" target="_blank" rel="noopener">École Polytechnique des Génies (EPG)</a>' +
    (schoolPhones ? ` <span class="phone">${esc(schoolPhones)}</span>` : "");
  if (arr.length && !arr.some((c) => c.id === selected)) selected = arr[0].id;
  $("panel").hidden = !arr.length;
  $("counter").textContent = arr.length + " " + t("results");
  const shown = new Set(arr.map((c) => c.id));
  $("wall").classList.toggle("many", contacts.length > 40);
  $("wall").setAttribute(
    "aria-label",
    t("wall").replace("{sent}", sent).replace("{count}", contacts.length),
  );
  $("wall").innerHTML = contacts
    .map((c) => {
      const code = statusOf(c).state;
      return `<i data-id="${c.id}" class="${kind(code)}${shown.has(c.id) ? "" : " out"}${c.id === selected && arr.length ? " now" : ""}${c.id === justSaved ? " landed" : ""}" title="${esc(c.name)}, ${esc(t(statusLabels[code] || "notContacted"))}"></i>`;
    })
    .join("");
  $("cards").innerHTML =
    arr
      .map((c) => {
        const code = statusOf(c).state;
        const facts = [
          c.sector,
          c.digits ? c.phone : "",
          c.mobile ? "" : t("landline"),
          directory[c.id] ? t("epgSaved") : "",
        ].filter(Boolean);
        return `<article class="card${selected === c.id ? " current" : ""}">${mark(code, c.id === justSaved)}<div><button type="button" class="card-title" data-select="${c.id}" aria-label="${esc(t("select"))} ${esc(c.name)}"${selected === c.id ? ' aria-current="true"' : ""}><bdi>${esc(c.name)}</bdi></button><div class="details"><bdi class="state">${esc(t(statusLabels[code] || "notContacted"))}</bdi>${facts.map((f) => `${lang === "ar" ? "، " : ", "}<bdi${f === c.phone ? ' dir="ltr"' : ""}>${esc(f)}</bdi>`).join("")}</div></div><button type="button" class="action" data-action="${c.id}" aria-label="${esc(t("send"))}, ${esc(c.name)}" title="${esc(t("send"))}">${plane}</button></article>`;
      })
      .join("") || `<div class="empty">${esc(t("notFound"))}</div>`;
  if (arr.length) renderPanel();
  justSaved = 0;
}
function renderPanel() {
  const c = contacts.find((c) => c.id === selected) || contacts[0],
    st = statusOf(c),
    edit = pending[c.id] || st;
  const place = [c.sector, c.address].filter(Boolean).map(esc).join("<br>");
  $("panel").innerHTML = `
<div class="who">
  <button type="button" class="quiet" id="back"><span aria-hidden="true">${lang === "ar" ? "→" : "←"}</span> ${esc(t("back"))}</button>
  <h2><bdi>${esc(c.name)}</bdi></h2>
  <div class="meta">${place}${c.digits ? `<br><span class="phone">${esc(c.phone)}</span>` : ""}${c.source ? `<br><a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(t("sourceLabel"))}</a>` : ""}${c.mobile ? "" : `<div class="caution">${esc(t("fixedCaution"))}</div>`}</div>
</div>
<div class="chat">
  <div class="saveas">
    <span class="label">${esc(t("contactName"))}</span>
    <button type="button" class="quiet" id="copyName">${esc(t("copyName"))}</button>
    <div class="contactname" id="contactName">${esc(c.contactName)}</div>
  </div>
  <label for="message">${esc(t("msgTitle"))}</label>
  <div class="bubble">
    <textarea id="message" lang="ar" dir="rtl" spellcheck="true">${esc(messageOf(c))}</textarea>
    <div class="receipt">${esc(t(statusLabels[st.state] || "notContacted"))} ${mark(st.state, c.id === justSaved)}</div>
  </div>
  <div class="panel-actions">
    <button type="button" class="quiet" id="copyMsg">${esc(t("copy"))}</button>
    <button type="button" class="quiet" id="resetMsg"${c.id in drafts ? "" : " disabled"}>${esc(t("reset"))}</button>
    ${demo ? "" : `<button type="button" class="primary" data-action="${c.id}">${plane}${esc(t("send"))}</button>`}
  </div>
  <small>${esc(t("panelHint"))}</small>
</div>
<div class="follow">
  <label for="notes">${esc(t("notes"))}</label>
  <textarea id="notes" class="notes" dir="auto" placeholder="${esc(t("notesHint"))}">${esc(edit.note || "")}</textarea>
  <small>${esc(t("renameHint"))}</small>
</div>
<div class="keep">
  <label for="status"><span>${esc(t("status"))}</span> <span class="unsaved" id="unsaved" role="status">${pending[c.id] ? esc(t("unsaved")) : ""}</span></label>
  <select id="status"></select>
  <div class="panel-actions">
    <button type="button" class="primary" id="saveFollowUp">${esc(t("record"))}</button>
    <button type="button" id="saveNext">${esc(t("saveNext"))}</button>
  </div>
</div>`;
  fill(
    "status",
    statusCodes.map((code) => [code, t(statusLabels[code])]),
    edit.state,
  );
  $("back").addEventListener("click", () => history.back());
  const box = $("message");
  // Browsers without field-sizing get the same growing bubble.
  const grow = () => {
    if (window.CSS?.supports?.("field-sizing", "content")) return;
    box.style.height = "auto";
    box.style.height = box.scrollHeight + "px";
  };
  grow();
  $("copyName").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(c.contactName);
      toast(t("nameCopied"));
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = c.contactName;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        if (!document.execCommand("copy")) throw Error("copy");
        toast(t("nameCopied"));
      } catch (err) {
        toast(t("toastCopyError"));
      } finally {
        ta.remove();
      }
    }
  });
  box.addEventListener("input", () => {
    drafts[c.id] = box.value;
    $("resetMsg").disabled = false;
    grow();
    persist();
  });
  $("copyMsg").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(box.value);
      toast(t("toastCopied"));
    } catch (e) {
      try {
        box.focus();
        box.select();
        document.execCommand("copy");
        toast(t("toastCopied"));
      } catch (err) {
        toast(t("toastCopyError"));
      }
    }
  });
  $("resetMsg").addEventListener("click", () => {
    const before = drafts[c.id];
    delete drafts[c.id];
    persist();
    renderPanel();
    toast(t("resetDone"), () => {
      drafts[c.id] = before;
      persist();
      renderPanel();
    });
  });
  const keep = () => {
    pending[c.id] = { state: $("status").value, note: $("notes").value };
    $("unsaved").textContent = t("unsaved");
  };
  $("status").addEventListener("change", keep);
  $("notes").addEventListener("input", keep);
  const save = () => {
    const status = $("status").value;
    state[c.id] = {
      state: status,
      date:
        status === "À contacter" ? "" : new Date().toISOString().slice(0, 10),
      note: $("notes").value,
    };
    delete pending[c.id];
    if (status !== st.state) {
      justSaved = c.id;
      clicks(kind(status) === "opened" ? 1 : 2);
    }
    persist();
  };
  $("saveFollowUp").addEventListener("click", () => {
    save();
    renderAll();
    toast(t("toastSaved"));
  });
  $("saveNext").addEventListener("click", () => {
    const before = visible().map((x) => x.id);
    const after = before.slice(before.indexOf(c.id) + 1);
    save();
    const left = visible().map((x) => x.id);
    const next =
      after.find(
        (id) => left.includes(id) && statusOf({ id }).state === "À contacter",
      ) ?? after.find((id) => left.includes(id));
    if (next) selected = next;
    renderAll();
    if (narrow.matches) scrollTo(0, 0);
    $("panel").scrollTop = 0;
    toast(t("toastSaved"));
  });
}
function validateBackup(d) {
  const record = (x) => x && typeof x === "object" && !Array.isArray(x);
  const numbered = (x) =>
    record(x) && Object.keys(x).every((k) => /^[1-9]\d*$/.test(k));
  if (
    !record(d) ||
    (d.demo ?? false) !== demo ||
    !numbered(d.state) ||
    !numbered(d.directory ?? {}) ||
    !numbered(d.drafts ?? {})
  )
    throw Error("Invalid backup");
  for (const item of Object.values(d.state))
    if (
      !record(item) ||
      !statusCodes.includes(item.state) ||
      typeof (item.note ?? "") !== "string"
    )
      throw Error("Invalid state");
  for (const item of Object.values(d.directory ?? {}))
    if (!record(item)) throw Error("Invalid directory");
  for (const item of Object.values(d.drafts ?? {}))
    if (typeof item !== "string") throw Error("Invalid draft");
}
function csvCell(v) {
  if (/^\s*[=+@-]/.test(String(v ?? ""))) v = "'" + v;
  return '"' + String(v ?? "").replaceAll('"', '""') + '"';
}
function download(filename, content, type) {
  const u = URL.createObjectURL(new Blob([content], { type }));
  const el = document.createElement("a");
  el.href = u;
  el.download = filename;
  document.body.append(el);
  el.click();
  el.remove();
  setTimeout(() => URL.revokeObjectURL(u), 3000);
}
function exportCsv() {
  let rows = [
    [
      "Filière",
      "Entreprise",
      "Nom dans EPG",
      "Téléphone",
      "Type",
      "Contact enregistré localement",
      "Statut",
      "Date",
      "Notes",
    ],
  ];
  for (const c of contacts) {
    const st = statusOf(c);
    rows.push([
      c.sector,
      c.name,
      c.contactName,
      c.phone,
      c.mobile ? "Mobile" : "Fixe",
      directory[c.id] ? "Oui" : "Non",
      st.state,
      st.date || "",
      st.note || "",
    ]);
  }
  download(
    "EPG_Suivi_Stages_Fes_V10.csv",
    "\uFEFF" + rows.map((r) => r.map(csvCell).join(";")).join("\r\n"),
    "text/csv;charset=utf-8",
  );
}
document
  .querySelectorAll(".lang")
  .forEach((b) =>
    b.addEventListener("click", () => setLanguage(b.dataset.lang)),
  );
for (const box of [$("cards"), $("panel")])
  box.addEventListener("click", (e) => {
    const action = e.target.closest("button[data-action]");
    const sel = e.target.closest("button[data-select]");
    if (action) {
      const c = contacts.find((c) => c.id === Number(action.dataset.action));
      if (c) openedMessage(c);
    } else if (sel) choose(Number(sel.dataset.select));
  });
$("cards").addEventListener("keydown", (e) => {
  const way = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  const all = [...document.querySelectorAll("[data-select]")];
  const next = all[all.indexOf(e.target) + way];
  if (!way || !all.includes(e.target) || !next) return;
  e.preventDefault();
  if (narrow.matches) next.focus();
  else choose(Number(next.dataset.select));
});
$("wall").addEventListener("click", (e) => {
  const id = Number(e.target.dataset?.id);
  if (id && visible().some((c) => c.id === id)) choose(id);
});
window.addEventListener("popstate", () => {
  if (!document.body.classList.contains("reading")) return;
  document.body.classList.remove("reading");
  scrollTo(0, listScroll);
  document.querySelector(`[data-select="${selected}"]`)?.focus({
    preventScroll: true,
  });
});
// The panel ends where the window ends, so its save buttons are always in view.
const fit = () => {
  const top = $("panel").parentElement.getBoundingClientRect().top + 20;
  $("panel").style.maxHeight =
    Math.max(420, innerHeight - Math.max(16, top) - 16) + "px";
};
addEventListener("scroll", fit, { passive: true });
addEventListener("resize", fit);
$("files").addEventListener("click", () => {
  const open = $("fileTools").classList.toggle("open");
  $("files").setAttribute("aria-expanded", String(open));
});
$("sound").addEventListener("click", () => {
  sound = !sound;
  $("sound").textContent = t(sound ? "soundOn" : "soundOff");
  if (sound) clicks(2);
});
$("search").addEventListener("input", (e) => {
  search = e.target.value;
  renderAll();
  const el = $("search");
  el.focus();
  el.setSelectionRange(search.length, search.length);
});
$("resetFilters").addEventListener("click", () => {
  search = sector = "";
  filter = "all";
  renderAll();
  $("search").focus();
});
$("sector").addEventListener("change", (e) => {
  sector = e.target.value;
  renderAll();
});
$("filter").addEventListener("change", (e) => {
  filter = e.target.value;
  renderAll();
});
$("export").addEventListener("click", exportCsv);
$("backup").addEventListener("click", () =>
  download(
    "EPG_Suivi_Stages_Fes_V10.json",
    JSON.stringify({ version: 10, demo, state, directory, drafts }, null, 2),
    "application/json",
  ),
);
$("restoreButton").addEventListener("click", () => $("restoreFile").click());
$("restoreFile").addEventListener("change", async (e) => {
  try {
    const f = e.target.files?.[0];
    if (!f) return;
    const d = JSON.parse(await f.text());
    validateBackup(d);
    if (confirm(t("confirmRestore"))) {
      state = d.state || {};
      directory = d.directory || {};
      drafts = d.drafts || {};
      for (const id in pending) delete pending[id];
      migrateSavedNames();
      persist();
      renderAll();
      toast(t("toastBackup"));
    }
  } catch (err) {
    toast(t("toastInvalid"));
  }
  e.target.value = "";
});
$("notice").open = !narrow.matches;
renderAll();
fit();
document.fonts?.ready.then(fit);
