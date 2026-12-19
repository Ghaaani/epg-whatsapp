/* Operates only on explicitly opened EPG contact links, via visible UI.
   No private WhatsApp APIs, no message composer interaction, no data transmission by the extension. */
(() => {
  "use strict";
  const params = new URL(location.href).searchParams;
  const phone = (params.get("phone") || "").replace(/\D/g, "");
  const desired = EPG_CONTACT_NAMES[phone];
  if (params.get("epg_save_contact") !== "1" || !desired) return;
  const clean = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  const hasV2 = (s) => /\bV2\b/i.test(String(s || ""));
  const digits = (s) => String(s || "").replace(/\D/g, "");
  const hasPhone = (s) => {
    const parts =
      String(s || "").match(
        /(?:\+?212|0)[\s().\-]*[567](?:[\s().\-]*\d){8}/g,
      ) || [];
    return parts.some((v) => {
      let d = digits(v);
      return (d.startsWith("0") ? "212" + d.slice(1) : d) === phone;
    });
  };
  const vis = (e) =>
    !!e &&
    e.isConnected &&
    e.getClientRects().length > 0 &&
    getComputedStyle(e).visibility !== "hidden" &&
    getComputedStyle(e).display !== "none";
  const all = (root, sel) => [...root.querySelectorAll(sel)].filter(vis);
  const label = (e) =>
    clean(
      [
        e.getAttribute("aria-label"),
        e.getAttribute("title"),
        e.getAttribute("data-icon"),
        e.textContent?.trim().slice(0, 120),
      ]
        .filter(Boolean)
        .join("|"),
    );
  const exact = (e, names) =>
    label(e)
      .split("|")
      .some((t) => names.includes(t));
  const actionable = (e) =>
    e.closest('button,[role=button],[tabindex="0"]') || e;
  const wait = async (fn, ms = 12000) => {
    const end = Date.now() + ms;
    while (Date.now() < end) {
      const v = fn();
      if (v) return v;
      await new Promise((r) => setTimeout(r, 240));
    }
    return null;
  };
  const chatHeader = () => document.querySelector("#main header");
  const headerName = () => {
    const h = chatHeader();
    if (!h) return null;
    const candidates = all(
      h,
      'span[title],span[dir="auto"],div[dir="auto"]',
    ).filter(
      (e) =>
        !e.closest("button") &&
        clean(e.textContent) &&
        !exact(e, ["ajouter a la liste", "add to list"]),
    );
    return (
      candidates.find(
        (e) =>
          hasPhone(e.textContent) || clean(e.textContent) === clean(desired),
      ) || candidates[0]
    );
  };
  const displayed = () => headerName()?.textContent?.trim() || "";
  const controlSelector =
    "button,[role=button],[aria-label],[title],[data-icon]";
  const buttonNamed = (root, names) => {
    if (!root) return null;
    const candidates = all(root, controlSelector)
      .filter((e) => exact(e, names))
      .map(actionable)
      .filter(vis);
    const unique = [...new Set(candidates)];
    return unique.length === 1 ? unique[0] : null;
  };
  const infoNames = [
    "infos du contact",
    "info du contact",
    "informations du contact",
    "contact info",
    "contact information",
    "معلومات جهة الاتصال",
  ];
  const addNames = [
    "ajouter",
    "add",
    "ajouter un contact",
    "add contact",
    "enregistrer le contact",
    "save contact",
    "إضافة",
    "إضافة جهة اتصال",
    "person-add",
    "add-contact",
  ];
  const editNames = [
    "modifier",
    "modifier le contact",
    "edit",
    "edit contact",
    "تعديل",
    "تعديل جهة الاتصال",
    "pencil",
    "edit-pencil",
    "edit-contact",
    "pencil-refreshed",
  ];
  const saveNames = [
    "enregistrer",
    "save",
    "terminer",
    "done",
    "valider",
    "confirmer",
    "confirm",
    "حفظ",
    "تم",
    "checkmark",
    "checkmark-medium",
    "checkmark-large",
    "checkmark-filled",
    "checkmark-solid",
    "check",
  ];
  // Find only an identifiable contact-info side panel, never the chat composer.
  function infoPane() {
    const heads = all(
      document,
      'header,h1,h2,h3,[role=heading],span[dir="auto"]',
    ).filter(
      (e) =>
        e !== chatHeader() &&
        !e.closest("#main") &&
        (infoNames.some((x) => clean(e.textContent).includes(x)) ||
          exact(e, infoNames)),
    );
    for (const h of heads) {
      for (
        let p = h.parentElement, i = 0;
        p && i < 5;
        p = p.parentElement, i++
      ) {
        if (p === document.body || p.id === "app" || p.contains(chatHeader()))
          break;
        if (
          (hasPhone(p.innerText) || hasPhone(displayed())) &&
          (buttonNamed(p, addNames) || buttonNamed(p, editNames))
        )
          return p;
      }
    }
    return null;
  }
  const firstLabels = [
    "prenom",
    "first name",
    "given name",
    "nom du contact",
    "contact name",
    "اسم",
    "الاسم الاول",
    "الاسم الأول",
    "الاسم الشخصي",
  ];
  const lastLabels = [
    "nom de famille",
    "last name",
    "surname",
    "family name",
    "nom",
    "اسم العائله",
    "اسم العائلة",
  ];
  const editorTitle = [
    "nouveau contact",
    "ajouter un contact",
    "ajouter le contact",
    "modifier le contact",
    "modifier contact",
    "modifier un contact",
    "ajouter contact",
    "nouveau contact",
    "new contact",
    "add contact",
    "edit contact",
    "إضافة جهة اتصال",
    "جهة اتصال جديدة",
    "تعديل جهة الاتصال",
  ];
  const fieldLabel = (e) =>
    clean(
      [
        e.getAttribute("aria-label"),
        e.getAttribute("placeholder"),
        e.getAttribute("name"),
        e.getAttribute("autocomplete"),
        e.id,
        ...Array.from(e.labels || []).map((x) => x.textContent),
        e
          .getAttribute("aria-labelledby")
          ?.split(" ")
          .map((id) => document.getElementById(id)?.textContent)
          .join(" "),
        e.parentElement?.querySelector("label")?.textContent,
      ]
        .filter(Boolean)
        .join("|"),
    );
  const isField = (e, arr) =>
    fieldLabel(e)
      .split("|")
      .some((x) => arr.map(clean).includes(x));
  const candidates = (root) =>
    all(
      root,
      'input:not([type=hidden]):not([type=checkbox]):not([type=radio]),[contenteditable="true"][role=textbox]',
    ).filter((e) => !e.closest("#main") && !e.readOnly && !e.disabled);
  function editor() {
    for (const first of candidates(document).filter((e) =>
      isField(e, firstLabels.concat(["given-name", "firstname", "first_name"])),
    )) {
      for (
        let p = first.parentElement, i = 0;
        p && i < 9;
        p = p.parentElement, i++
      ) {
        if (p === document.body || p.id === "app" || p.contains(chatHeader()))
          break;
        const txt = clean(p.innerText || "");
        const save = buttonNamed(p, saveNames);
        if (
          !save ||
          (!editorTitle.some((v) => txt.includes(clean(v))) &&
            !editorTitle.some((v) =>
              all(p, "header,h1,h2,[role=heading]").some((h) =>
                clean(h.textContent).includes(clean(v)),
              ),
            ))
        )
          continue;
        const last = candidates(p).filter(
          (e) =>
            e !== first &&
            isField(
              e,
              lastLabels.concat(["family-name", "lastname", "last_name"]),
            ),
        );
        if (last.length > 1) continue;
        return { root: p, first, last: last[0], save };
      }
    }
    return null;
  }
  const getValue = (e) =>
    e instanceof HTMLInputElement ? e.value : e.innerText;
  const setValue = (e, v) => {
    e.focus();
    if (e instanceof HTMLInputElement) {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      ).set.call(e, v);
    } else {
      e.textContent = v;
    }
    e.dispatchEvent(
      new InputEvent("input", {
        bubbles: true,
        inputType: "insertText",
        data: v,
      }),
    );
    e.dispatchEvent(new Event("change", { bubbles: true }));
    e.blur();
  };
  let box;
  function status(message, kind = "info") {
    if (!box) {
      box = document.createElement("div");
      box.id = "epg-whatsapp-contact-status";
      box.setAttribute("role", "status");
      Object.assign(box.style, {
        position: "fixed",
        zIndex: "2147483647",
        bottom: "86px",
        right: "16px",
        maxWidth: "360px",
        padding: "14px",
        borderRadius: "12px",
        color: "#fff",
        background: "#1f2937",
        font: "14px/1.5 Arial,sans-serif",
        boxShadow: "0 4px 18px #0006",
      });
      document.body.append(box);
    }
    box.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = "EPG · " + desired;
    box.append(
      title,
      document.createElement("br"),
      document.createTextNode(message),
    );
    box.style.background =
      kind === "ok" ? "#08704e" : kind === "error" ? "#8b4513" : "#1f2937";
    const row = document.createElement("div");
    row.style.marginTop = "10px";
    for (const [text, fn] of [
      [
        "Copier le nom",
        () =>
          navigator.clipboard
            .writeText(desired)
            .then(() => {
              status("Nom copié. Collez-le dans la fiche du contact.", kind);
            })
            .catch(() => {}),
      ],
      ["Fermer", () => box.remove()],
    ]) {
      let b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      Object.assign(b.style, {
        marginRight: "8px",
        padding: "7px",
        border: "0",
        borderRadius: "5px",
        cursor: "pointer",
      });
      b.addEventListener("click", fn);
      row.append(b);
    }
    box.append(row);
  }
  async function run() {
    await wait(() => document.body, 20000);
    status("Recherche de la conversation…");
    const h = await wait(() => chatHeader() && headerName(), 25000);
    if (!h) {
      status(
        "Conversation non disponible. Vérifiez que le numéro utilise WhatsApp et que vous êtes connecté.",
        "error",
      );
      return;
    }
    const initial = displayed(),
      verifiedHeader = hasPhone(initial);
    if (clean(initial) === clean(desired)) {
      status("Ce nom est déjà affiché dans la conversation.", "ok");
      return;
    }
    // The contact information panel is the only permitted route.
    h.click();
    let pane = await wait(infoPane, 4500);
    if (!pane) {
      // Safe menu alternative, from the chat header only.
      const menu = buttonNamed(chatHeader(), [
        "menu",
        "plus",
        "more",
        "more options",
        "menu de discussion",
        "menu chat",
        "menu-chat",
      ]);
      if (menu) {
        menu.click();
        const item = await wait(() => buttonNamed(document, infoNames), 3500);
        if (item) {
          item.click();
          pane = await wait(infoPane, 6000);
        }
      }
    }
    if (!pane) {
      status(
        "Fiche de contact non reconnue. Ouvrez Infos du contact, puis Ajouter ou Modifier.",
        "error",
      );
      return;
    }
    if (!hasPhone(pane.innerText) && !verifiedHeader) {
      status(
        "Numéro non vérifié : aucune modification effectuée. Vérifiez le contact et collez le nom manuellement.",
        "error",
      );
      return;
    }
    if (displayed() !== initial) {
      status("Conversation changée : opération annulée.", "error");
      return;
    }
    const editAction = buttonNamed(pane, editNames);
    const addAction = buttonNamed(pane, addNames);
    if (editAction && addAction && editAction !== addAction) {
      status("Fiche ambiguë : aucun changement effectué.", "error");
      return;
    }
    const action = editAction || addAction;
    if (!action) {
      status(
        "Bouton Ajouter/Modifier introuvable. Copiez le nom et utilisez la fiche de contact.",
        "error",
      );
      return;
    }
    // An existing named WhatsApp contact without a V2 token is protected.
    if (editAction && !hasPhone(initial) && !hasV2(initial)) {
      status(
        "Contact existant conservé : " +
          initial +
          ". Aucun renommage (sans V2). Vous pouvez envoyer le message.",
        "ok",
      );
      return;
    }
    action.click();
    const ed = await wait(editor, 8000);
    if (!ed) {
      status(
        "Formulaire non reconnu. Copiez le nom et terminez dans WhatsApp.",
        "error",
      );
      return;
    }
    // If a phone input is present, validate it too. Never edit the phone.
    const phoneFields = candidates(ed.root).filter(
      (x) =>
        x.getAttribute("type") === "tel" ||
        /telephone|phone|numero|رقم/.test(fieldLabel(x)),
    );
    if (
      phoneFields.some(
        (e) =>
          getValue(e) &&
          !hasPhone(getValue(e)) &&
          digits(getValue(e)) !== phone.slice(3),
      )
    ) {
      status(
        "Numéro différent dans le formulaire : opération annulée.",
        "error",
      );
      return;
    }
    if (displayed() !== initial) {
      status("Conversation changée : opération annulée.", "error");
      return;
    }
    // Re-check the actual stored name in the editor before mutating anything.
    // If we cannot read a V2 name for an existing contact, fail closed.
    if (editAction) {
      const existingName = [
        getValue(ed.first),
        ed.last ? getValue(ed.last) : "",
      ]
        .filter(Boolean)
        .join(" ")
        .trim();
      if (!hasV2(existingName)) {
        status(
          "Contact existant conservé" +
            (existingName ? " : " + existingName : "") +
            ". Aucun renommage (sans V2). Fermez la fiche sans enregistrer.",
          "ok",
        );
        return;
      }
    }
    setValue(ed.first, desired);
    if (ed.last) setValue(ed.last, "");
    const updated = editor();
    if (
      !updated ||
      getValue(updated.first) !== desired ||
      (updated.last && getValue(updated.last) !== "")
    ) {
      status(
        "Nom non validé par le formulaire. Vérifiez-le et enregistrez manuellement.",
        "error",
      );
      return;
    }
    // Only a uniquely identified save button inside the contact editor is clicked.
    if (
      !vis(updated.save) ||
      updated.save.disabled ||
      updated.save.getAttribute("aria-disabled") === "true"
    ) {
      status(
        "Bouton Enregistrer indisponible. Vérifiez le formulaire.",
        "error",
      );
      return;
    }
    updated.save.click();
    const confirmed = await wait(
      () => clean(displayed()) === clean(desired),
      12000,
    );
    status(
      confirmed
        ? "Contact enregistré ou renommé. Vérifiez le message puis envoyez-le vous-même."
        : "Enregistrement non confirmé. Vérifiez le nom dans WhatsApp avant d’envoyer. ",
      confirmed ? "ok" : "error",
    );
  }
  if (document.readyState === "loading")
    document.addEventListener(
      "DOMContentLoaded",
      () =>
        run().catch(() =>
          status(
            "Erreur : aucun autre clic automatique. Vérifiez le contact.",
            "error",
          ),
        ),
      { once: true },
    );
  else run().catch(() => status("Erreur : vérifiez le contact.", "error"));
})();
