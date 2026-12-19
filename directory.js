// Fictional, non-dialable examples. Run tools/build_private.py to create a separate working copy.
const EPG_DIRECTORY = (() => {
  const sectors = [
    "Réparation des téléphones",
    "Mécanique automobile",
    "Diagnostic automobile",
    "Froid et climatisation",
    "Électricité de bâtiment",
    "Stylisme – Modélisme",
    "Pâtisserie et boulangerie",
    "Plomberie",
    "Génie électrique",
    "Génie industriel",
    "Énergies renouvelables",
    "Conducteur de travaux publics",
  ];
  const contacts = sectors.map((sector, i) => {
    const name = "Atelier Démo " + String(i + 1).padStart(2, "0");
    return {
      id: 9001 + i,
      sector,
      name,
      activity: sector,
      address: "Fès · Démonstration",
      phone: "—",
      digits: "",
      mobile: i % 3 !== 0,
      source: "",
      contactName: sector + " V2 1",
      message: `السلام عليكم ورحمة الله وبركاته،

السادة المسؤولون في مؤسسة «${name}» المحترمون،

نتواصل معكم باسم École Polytechnique des Génies (EPG) بمدينة فاس للاستفسار عن إمكانية استقبال طلبتنا في شعبة «${sector}» لإجراء تدريب ميداني لديكم.

يمكننا تزويدكم باتفاقية التدريب وتفاصيل المدة والتواريخ المقترحة. هل يمكنكم إخبارنا بعدد المتدربين الذين يمكنكم استقبالهم؟

شكراً لكم على وقتكم وتعاونكم.
École Polytechnique des Génies (EPG)
https://epg.ma/index.php`,
    };
  });
  return { demo: true, schoolPhones: "", contacts };
})();
