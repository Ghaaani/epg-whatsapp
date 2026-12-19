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
    title: "Stage outreach · Fès",
    subtitle:
      "{count} workshops, companies and organizations · Arabic stage request · WhatsApp Web confirmation",
    total: "Organizations",
    mobile: "Mobile numbers",
    fixed: "Landlines",
    saved: "Saved in EPG directory",
    sent: "Marked as sent",
    introTitle: "One action per company",
    intro:
      "Click “Save & Send”. The company name and number are saved in this local EPG dashboard, and WhatsApp Web opens with its Arabic message already prepared for review.",
    limitations:
      "Install the included EPG Chrome extension to attempt saving or renaming the actual WhatsApp contact. Check the extension’s result in WhatsApp. The dashboard saves locally; only WhatsApp confirms a real contact save. You must send the message yourself.",
    waHome: "Open WhatsApp Web ↗",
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
    send: "Save & Send ↗",
    notContacted: "Not contacted",
    chatOpened: "Chat opened",
    sentState: "Sent (confirmed)",
    noWhatsapp: "No WhatsApp",
    positive: "Positive response",
    negative: "Negative response",
    called: "Phone call",
    epgSaved: "Saved in EPG dashboard",
    epgNotSaved: "Not yet saved locally",
    fixedCaution: "Landline — WhatsApp not guaranteed",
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
    confirmReset: "Restore the original Arabic message for this company?",
    confirmRestore: "Replace tracking data with the selected backup?",
    footer:
      "Data gathered for EPG stage outreach in Fès · Contact numbers and WhatsApp availability should be verified · Respect requests not to receive further messages.",
    select: "Select company",
    notePhone: "Phone number",
    sourceLabel: "Source ↗",
  },
  fr: {
    title: "Prospection des stages · Fès",
    subtitle:
      "{count} ateliers, entreprises et organismes · Demande de stage en arabe · Confirmation via WhatsApp Web",
    total: "Établissements",
    mobile: "Numéros mobiles",
    fixed: "Lignes fixes",
    saved: "Enregistrés dans le répertoire EPG",
    sent: "Marqués comme envoyés",
    introTitle: "Une action par établissement",
    intro:
      "Cliquez sur « Enregistrer et envoyer ». Le nom et le numéro sont enregistrés dans le tableau EPG local, et WhatsApp Web s’ouvre avec le message arabe prérempli à vérifier.",
    limitations:
      "Installez l’extension Chrome EPG incluse pour tenter l’enregistrement ou le renommage dans WhatsApp Web. Vérifiez le résultat affiché par l’extension dans WhatsApp. Le tableau enregistre localement ; seul WhatsApp confirme l’enregistrement réel. Envoyez le message vous-même.",
    waHome: "Ouvrir WhatsApp Web ↗",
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
    send: "Enregistrer et envoyer ↗",
    notContacted: "Non contacté",
    chatOpened: "Conversation ouverte",
    sentState: "Envoyé (confirmé)",
    noWhatsapp: "Sans WhatsApp",
    positive: "Réponse positive",
    negative: "Réponse négative",
    called: "Appel effectué",
    epgSaved: "Enregistré dans EPG",
    epgNotSaved: "Non enregistré localement",
    fixedCaution: "Ligne fixe — WhatsApp non garanti",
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
    confirmReset: "Rétablir le message arabe initial pour cet établissement ?",
    confirmRestore: "Remplacer le suivi actuel par la sauvegarde ?",
    footer:
      "Données collectées pour les démarches de stage EPG à Fès · Vérifiez les numéros et WhatsApp · Respectez les refus de contact.",
    select: "Sélectionner",
    notePhone: "Numéro de téléphone",
    sourceLabel: "Source ↗",
  },
  ar: {
    title: "طلبات التدريب · فاس",
    subtitle:
      "{count} ورشة وشركة ومؤسسة · طلب التدريب بالعربية · التأكيد عبر WhatsApp Web",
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
    waHome: "فتح WhatsApp Web ↗",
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
    send: "حفظ وإرسال ↗",
    notContacted: "لم تُرسل",
    chatOpened: "فُتحت المحادثة",
    sentState: "تم الإرسال (مؤكد)",
    noWhatsapp: "لا يوجد واتساب",
    positive: "رد إيجابي",
    negative: "رد سلبي",
    called: "اتصال هاتفي",
    epgSaved: "محفوظة في دليل EPG",
    epgNotSaved: "غير محفوظة محلياً",
    fixedCaution: "رقم ثابت — واتساب غير مؤكد",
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
    confirmReset: "استرجاع الرسالة العربية الأصلية لهذه المؤسسة؟",
    confirmRestore: "هل تريد استبدال بيانات المتابعة الحالية بالنسخة؟",
    footer:
      "لائحة أولية للتواصل حول تدريب طلبة EPG بفاس · يجب تأكيد الأرقام ووجود WhatsApp · يُرجى احترام رغبة الجهات التي ترفض التواصل.",
    select: "اختيار مؤسسة",
    notePhone: "رقم الهاتف",
    sourceLabel: "المصدر ↗",
  },
};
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
function toast(msg) {
  let el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 4600);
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
    $("message").focus();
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
function renderAll() {
  $("waHome").hidden = demo;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = "EPG · " + t("title");
  document.querySelectorAll(".lang").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  $("pageTitle").textContent = t("title");
  $("pageSubtitle").textContent = t("subtitle").replace(
    "{count}",
    contacts.length,
  );
  $("labelTotal").textContent = t("total");
  $("labelMobile").textContent = t("mobile");
  $("labelFixed").textContent = t("fixed");
  $("labelSaved").textContent = t("saved");
  $("labelSent").textContent = t("sent");
  $("statTotal").textContent = contacts.length;
  $("statMobile").textContent = contacts.filter((c) => c.mobile).length;
  $("statFixed").textContent = contacts.filter((c) => !c.mobile).length;
  $("statSaved").textContent = contacts.filter((c) => directory[c.id]).length;
  $("statSent").textContent = contacts.filter((c) =>
    ["Envoyé (confirmé)", "Réponse positive"].includes(statusOf(c).state),
  ).length;
  $("introTitle").textContent = t("introTitle");
  $("introText").textContent = t("intro");
  $("limitations").textContent = t("limitations");
  $("waHome").textContent = t("waHome");
  $("resetFilters").textContent = t("resetFilters");
  $("resetFilters").disabled = !search && !sector && filter === "all";
  $("search").placeholder = t("search");
  $("search").value = search;
  $("sector").innerHTML =
    '<option value="">' +
    esc(t("allSectors")) +
    "</option>" +
    [...new Set(contacts.map((c) => c.sector))]
      .map(
        (s) =>
          '<option value="' +
          esc(s) +
          '"' +
          (sector === s ? " selected" : "") +
          ">" +
          esc(s) +
          "</option>",
      )
      .join("");
  $("filter").innerHTML = filterChoices
    .map(
      ([code, label]) =>
        '<option value="' +
        code +
        '"' +
        (filter === code ? " selected" : "") +
        ">" +
        esc(t(label)) +
        "</option>",
    )
    .join("");
  $("export").textContent = t("export");
  $("backup").textContent = t("backup");
  $("restoreButton").textContent = t("restore");
  $("footer").innerHTML =
    esc(t("footer")) +
    '<br><a href="https://epg.ma/index.php" target="_blank" rel="noopener">École Polytechnique des Génies (EPG)</a>' +
    (schoolPhones
      ? ' · <span class="phones" dir="ltr">' + esc(schoolPhones) + "</span>"
      : "");
  const arr = visible();
  if (arr.length && !arr.some((c) => c.id === selected)) selected = arr[0].id;
  $("panel").hidden = !arr.length;
  $("counter").textContent = arr.length + " " + t("results");
  $("cards").innerHTML =
    arr
      .map((c) => {
        const st = statusOf(c);
        return (
          '<article class="card ' +
          (selected === c.id ? "current " : "") +
          (!c.mobile ? "fixed" : "") +
          '"><div><button type="button" class="card-title" data-select="' +
          c.id +
          '" aria-label="' +
          esc(t("select")) +
          " " +
          esc(c.name) +
          '">' +
          esc(c.name) +
          '</button><div class="category">' +
          esc(c.sector) +
          '</div><div class="details" dir="ltr" style="text-align:start;font-weight:700">' +
          esc(c.contactName) +
          '</div><div class="details"><span class="phone">' +
          esc(c.phone) +
          "</span> · " +
          esc(c.address) +
          '</div><div class="pills"><span class="pill ' +
          (st.state === "Envoyé (confirmé)"
            ? "good"
            : st.state === "Lien ouvert"
              ? "warn"
              : "") +
          '">' +
          esc(t(statusLabels[st.state] || "notContacted")) +
          '</span><span class="pill ' +
          (directory[c.id] ? "good" : "") +
          '">' +
          esc(t(directory[c.id] ? "epgSaved" : "epgNotSaved")) +
          "</span>" +
          (!c.mobile
            ? '<span class="pill warn">' + esc(t("fixedCaution")) + "</span>"
            : "") +
          '</div></div><button type="button" class="primary action" data-action="' +
          c.id +
          '">' +
          esc(t("send")) +
          "</button></article>"
        );
      })
      .join("") || '<div class="empty">' + esc(t("notFound")) + "</div>";
  if (arr.length) renderPanel();
}
function renderPanel() {
  const c = contacts.find((c) => c.id === selected) || contacts[0],
    st = statusOf(c);
  $("panel").innerHTML =
    "<h2>" +
    esc(c.name) +
    '</h2><div class="meta">' +
    esc(c.sector) +
    '<br><span class="phone">' +
    esc(c.phone) +
    "</span><br>" +
    esc(c.address) +
    (c.source
      ? '<br><a href="' +
        esc(c.source) +
        '" target="_blank" rel="noopener">' +
        esc(t("sourceLabel")) +
        "</a>"
      : "") +
    "</div>" +
    "<label>" +
    esc(t("contactName")) +
    '</label><div class="contactname" id="contactName">' +
    esc(c.contactName) +
    '</div><div class="panel-actions"><button type="button" class="pale sm" id="copyName">' +
    esc(t("copyName")) +
    "</button></div><small>" +
    esc(t("renameHint")) +
    "</small>" +
    '<label for="message">' +
    esc(t("msgTitle")) +
    '</label><textarea id="message" dir="rtl" spellcheck="true">' +
    esc(messageOf(c)) +
    '</textarea><div class="panel-actions"><button type="button" class="pale sm" id="copyMsg">' +
    esc(t("copy")) +
    '</button><button type="button" class="outline sm" id="resetMsg">' +
    esc(t("reset")) +
    "</button></div>" +
    '<label for="status">' +
    esc(t("status")) +
    '</label><select id="status">' +
    statusCodes
      .map(
        (code) =>
          '<option value="' +
          esc(code) +
          '"' +
          (st.state === code ? " selected" : "") +
          ">" +
          esc(t(statusLabels[code])) +
          "</option>",
      )
      .join("") +
    "</select>" +
    '<label for="notes">' +
    esc(t("notes")) +
    '</label><textarea id="notes" class="notes" placeholder="' +
    esc(t("notesHint")) +
    '">' +
    esc(st.note || "") +
    '</textarea><div class="panel-actions"><button type="button" class="secondary sm" id="saveFollowUp">' +
    esc(t("record")) +
    "</button></div><small>" +
    esc(t("panelHint")) +
    "</small>";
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
  $("message").addEventListener("input", () => {
    drafts[c.id] = $("message").value;
    persist();
  });
  $("copyMsg").addEventListener("click", async () => {
    const value = $("message").value;
    try {
      await navigator.clipboard.writeText(value);
      toast(t("toastCopied"));
    } catch (e) {
      try {
        const ta = $("message");
        ta.focus();
        ta.select();
        document.execCommand("copy");
        toast(t("toastCopied"));
      } catch (err) {
        toast(t("toastCopyError"));
      }
    }
  });
  $("resetMsg").addEventListener("click", () => {
    if (confirm(t("confirmReset"))) {
      delete drafts[c.id];
      persist();
      renderPanel();
    }
  });
  $("saveFollowUp").addEventListener("click", () => {
    const status = $("status").value;
    state[c.id] = {
      state: status,
      date:
        status === "À contacter" ? "" : new Date().toISOString().slice(0, 10),
      note: $("notes").value,
    };
    persist();
    renderAll();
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
$("cards").addEventListener("click", (e) => {
  const action = e.target.closest("button[data-action]");
  if (action) {
    const c = contacts.find((c) => c.id === Number(action.dataset.action));
    if (c) openedMessage(c);
    return;
  }
  const sel = e.target.closest("button[data-select]");
  if (sel) {
    selected = Number(sel.dataset.select);
    renderAll();
  }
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
renderAll();
