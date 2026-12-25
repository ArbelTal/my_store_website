export const CATEGORIES = [
  {
    "id": "all",
    "name": "כל המוצרים והשירותים",
    "nameEn": "All Products & Services"
  },
  {
    "id": "plugins",
    "name": "תוספי Revit (Add-ins)",
    "nameEn": "Revit Add-ins",
    "icon": "Cpu"
  },
  {
    "id": "pyrevit",
    "name": "אוטומציות pyRevit",
    "nameEn": "pyRevit Automations",
    "icon": "Code"
  },
  {
    "id": "templates-families",
    "name": "משפחות Revit",
    "nameEn": "Revit Families",
    "icon": "Box"
  },
  {
    "id": "services",
    "name": "שירותים מקצועיים",
    "nameEn": "Professional Services",
    "icon": "Layers"
  }
];

export const PRODUCTS = [
  {
    "id": "revit-export-manager",
    "title": "Revit Export Manager",
    "titleEn": "Revit Export Manager",
    "category": "plugins",
    "categoryName": "תוספי Revit",
    "categoryNameEn": "Revit Add-ins",
    "badge": "ניסיון חינם 14 יום",
    "badgeEn": "14-day free trial",
    "badgeColor": "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
    "price": 150,
    "currency": "₪",
    "isService": false,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "תוסף C#",
    "typeEn": "C# Add-in",
    "shortDescription": "ייצוא גיליונות מ-Revit בבת אחת לקבצי PDF, DWF ו-DWG, בלי לעבור גיליון גיליון.",
    "shortDescriptionEn": "Export Revit sheets in one go to PDF, DWF and DWG, without going sheet by sheet.",
    "description": "תוסף שמייצא גיליונות מ-Revit בבת אחת, וחוסך את העבודה הידנית של ייצוא גיליון אחר גיליון. כבר עובד במשרדי אדריכלות והנדסה בישראל.",
    "descriptionEn": "An add-in that exports Revit sheets in one go and saves the manual work of exporting one sheet at a time. Already in use at architecture and engineering offices in Israel.",
    "features": [
      "ייצוא גיליונות רבים בפעולה אחת",
      "ייצוא ל-PDF, DWF ו-DWG",
      "ניסיון חינם ל-14 יום",
      "רישיון שנתי לכל משתמש"
    ],
    "featuresEn": [
      "Export many sheets in one action",
      "Export to PDF, DWF and DWG",
      "14-day free trial",
      "Annual license per user"
    ],
    "systemRequirements": "Autodesk Revit על Windows",
    "systemRequirementsEn": "Autodesk Revit on Windows",
    "image": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "Export",
      "PDF",
      "DWG",
      "DWF"
    ],
    "downloadUrl": "#",
    "pricePeriod": "לשנה",
    "pricePeriodEn": "/ year"
  },
  {
    "id": "easy-views",
    "title": "Easy Views",
    "titleEn": "Easy Views",
    "category": "plugins",
    "categoryName": "תוספי Revit",
    "categoryNameEn": "Revit Add-ins",
    "badge": "תוסף",
    "badgeEn": "Add-in",
    "badgeColor": "bg-cyan-500/20 text-cyan-400 border-cyan-500/40",
    "price": 100,
    "currency": "₪",
    "isService": false,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "תוסף Revit",
    "typeEn": "Revit Add-in",
    "shortDescription": "יצירת חתכים ומבטי תלת־ממד ב-Revit בקלות.",
    "shortDescriptionEn": "Create sections and 3D views in Revit with ease.",
    "description": "תוסף שמקל על יצירת חתכים ומבטי תלת־ממד במודל Revit.",
    "descriptionEn": "An add-in that makes it easy to create sections and 3D views in a Revit model.",
    "features": [
      "יצירת חתכים בקלות",
      "יצירת מבטי תלת־ממד בקלות",
      "רישיון שנתי לכל משתמש"
    ],
    "featuresEn": [
      "Create sections easily",
      "Create 3D views easily",
      "Annual license per user"
    ],
    "systemRequirements": "Autodesk Revit על Windows",
    "systemRequirementsEn": "Autodesk Revit on Windows",
    "image": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "Views",
      "Sections",
      "3D"
    ],
    "downloadUrl": "#",
    "pricePeriod": "לשנה",
    "pricePeriodEn": "/ year"
  },
  {
    "id": "revit-ai-assistant",
    "title": "Revit AI Assistant",
    "titleEn": "Revit AI Assistant",
    "category": "plugins",
    "categoryName": "תוספי Revit",
    "categoryNameEn": "Revit Add-ins",
    "badge": "AI",
    "badgeEn": "AI",
    "badgeColor": "bg-purple-500/20 text-purple-400 border-purple-500/40",
    "price": 300,
    "currency": "₪",
    "isService": false,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "תוסף C#",
    "typeEn": "C# Add-in",
    "shortDescription": "עוזר בינה מלאכותית בתוך Revit, למידול ולפעולות שחוזרות על עצמן.",
    "shortDescriptionEn": "An AI assistant inside Revit for modeling and repetitive tasks.",
    "description": "עוזר מבוסס בינה מלאכותית שעובד בתוך Revit ועוזר במידול ובאוטומציה של פעולות שחוזרות על עצמן. דורש מפתח API משלך לשירות הבינה המלאכותית. המפתח לא כלול במחיר, והשימוש בו מחויב ישירות אצל הספק שלו.",
    "descriptionEn": "An AI-based assistant that works inside Revit and helps with modeling and automating repetitive tasks. Requires your own API key for the AI service. The key is not included in the price, and its usage is billed directly by its provider.",
    "features": [
      "עזרה במידול בתוך Revit",
      "אוטומציה של פעולות חוזרות",
      "רישיון שנתי לכל משתמש",
      "דורש מפתח API משלך (לא כלול)"
    ],
    "featuresEn": [
      "Modeling help inside Revit",
      "Automation of repetitive tasks",
      "Annual license per user",
      "Requires your own API key (not included)"
    ],
    "systemRequirements": "Autodesk Revit על Windows · מפתח API משלך",
    "systemRequirementsEn": "Autodesk Revit on Windows · your own API key",
    "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "AI",
      "Automation"
    ],
    "downloadUrl": "#",
    "pricePeriod": "לשנה",
    "pricePeriodEn": "/ year"
  },
  {
    "id": "pyrevit-scripts",
    "title": "סקריפטים ל-pyRevit",
    "titleEn": "pyRevit Scripts",
    "category": "pyrevit",
    "categoryName": "אוטומציות pyRevit",
    "categoryNameEn": "pyRevit Automations",
    "badge": "pyRevit",
    "badgeEn": "pyRevit",
    "badgeColor": "bg-amber-500/20 text-amber-300 border-amber-500/50",
    "price": 200,
    "currency": "₪",
    "isService": false,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "הרחבת pyRevit",
    "typeEn": "pyRevit Extension",
    "shortDescription": "כלים שרצים מסרגל pyRevit, כמו בדיקת מודל חשמל עם דוח שמקשר לאלמנטים.",
    "shortDescriptionEn": "Tools that run from the pyRevit toolbar, such as an electrical model check with a report linked to elements.",
    "description": "סקריפטים ל-pyRevit לעבודה שחוזרת על עצמה. לדוגמה, בדיקת מודל חשמל שמוצאת אלמנטים שלא שויכו למעגל, שמות לוחות לא תקינים, חריגות עומס ובעיות חיבור, ומוציאה דוח עם קישור לאלמנטים במודל.",
    "descriptionEn": "pyRevit scripts for repetitive work. For example, an electrical model check that finds elements not assigned to a circuit, invalid panel names, load threshold issues and connection problems, and produces a report linked to model elements.",
    "features": [
      "בדיקת מודל חשמל",
      "דוח HTML עם קישור לאלמנטים במודל",
      "תשלום חד-פעמי",
      "ללא עדכונים ותחזוקה של הכלים"
    ],
    "featuresEn": [
      "Electrical model check",
      "HTML report linked to model elements",
      "One-time payment",
      "No updates or maintenance included"
    ],
    "systemRequirements": "pyRevit מותקן (חינמי) ו-Autodesk Revit",
    "systemRequirementsEn": "pyRevit installed (free) and Autodesk Revit",
    "image": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "pyRevit",
      "Python",
      "Electrical"
    ],
    "downloadUrl": "#",
    "pricePeriod": "חד-פעמי",
    "pricePeriodEn": "one-time"
  },
  {
    "id": "ai-family-builder",
    "title": "Family Studio - בונה משפחות עם בינה מלאכותית",
    "titleEn": "Family Studio - AI Family Builder",
    "category": "templates-families",
    "categoryName": "משפחות Revit",
    "categoryNameEn": "Revit Families",
    "badge": "AI",
    "badgeEn": "AI",
    "badgeColor": "bg-purple-500/20 text-purple-400 border-purple-500/40",
    "price": 450,
    "currency": "₪",
    "isService": false,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "תוכנה",
    "typeEn": "Software",
    "shortDescription": "Family Studio בונה משפחות בעזרת בינה מלאכותית ומייצא אותן כקבצי משפחה ל-Revit.",
    "shortDescriptionEn": "Family Studio builds families with AI and exports them as Revit family files.",
    "description": "Family Studio היא תוכנה שבונה משפחות Revit בעזרת בינה מלאכותית, ומייצאת אותן כקבצי משפחה שאפשר לטעון ישר לפרויקט. דורש מפתח API משלך לשירות הבינה המלאכותית. המפתח לא כלול במחיר, והשימוש בו מחויב ישירות אצל הספק שלו.",
    "descriptionEn": "Family Studio is software that builds Revit families with AI and exports them as family files you can load straight into a project. Requires your own API key for the AI service. The key is not included in the price, and its usage is billed directly by its provider.",
    "features": [
      "בניית משפחות בעזרת בינה מלאכותית",
      "ייצוא קבצי משפחה ל-Revit",
      "דורש מפתח API משלך (לא כלול)",
      "רישיון שנתי לכל משתמש"
    ],
    "featuresEn": [
      "Build families with AI",
      "Export family files for Revit",
      "Requires your own API key (not included)",
      "Annual license per user"
    ],
    "systemRequirements": "Autodesk Revit · מפתח API משלך",
    "systemRequirementsEn": "Autodesk Revit · your own API key",
    "image": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "Families",
      "RFA",
      "AI"
    ],
    "downloadUrl": "#",
    "pricePeriod": "לשנה",
    "pricePeriodEn": "/ year"
  },
  {
    "id": "electrical-families-service",
    "title": "משפחות Revit לחשמל ותאורה",
    "titleEn": "Electrical & Lighting Revit Families",
    "category": "templates-families",
    "categoryName": "משפחות Revit",
    "categoryNameEn": "Revit Families",
    "badge": "שירות",
    "badgeEn": "Service",
    "badgeColor": "bg-cyan-500/20 text-cyan-400 border-cyan-500/40",
    "price": null,
    "priceLabel": "לפי משפחה או חבילה",
    "priceLabelEn": "Per family or package",
    "currency": "₪",
    "isService": true,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "שירות",
    "typeEn": "Service",
    "shortDescription": "משפחות פרמטריות לגופי תאורה, שקעים, לוחות וציוד חשמלי, עם פרמטרים וסימבולים.",
    "shortDescriptionEn": "Parametric families for light fixtures, outlets, panels and electrical equipment, with parameters and symbols.",
    "description": "בניית משפחות Revit פרמטריות לחשמל ותאורה, למשרדי תכנון ולספקי ציוד שרוצים משפחות למוצרים שלהם.",
    "descriptionEn": "Building parametric Revit families for electrical and lighting, for design offices and for equipment suppliers who want families for their products.",
    "features": [
      "משפחות פרמטריות עם סימבולים",
      "גופי תאורה, שקעים, לוחות וציוד",
      "מתאים גם לספקי ציוד"
    ],
    "featuresEn": [
      "Parametric families with symbols",
      "Fixtures, outlets, panels and equipment",
      "Also for equipment suppliers"
    ],
    "systemRequirements": "לפי צורך הלקוח",
    "systemRequirementsEn": "Per client needs",
    "image": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "Families",
      "Lighting",
      "Electrical"
    ],
    "downloadUrl": "#"
  },
  {
    "id": "electrical-modeling-service",
    "title": "מידול ושרטוט חשמל ב-Revit",
    "titleEn": "Electrical Modeling & Drafting in Revit",
    "category": "services",
    "categoryName": "שירותים מקצועיים",
    "categoryNameEn": "Professional Services",
    "badge": "שירות",
    "badgeEn": "Service",
    "badgeColor": "bg-cyan-500/20 text-cyan-400 border-cyan-500/40",
    "price": null,
    "priceLabel": "לפי הצעת מחיר",
    "priceLabelEn": "Custom Quote",
    "currency": "₪",
    "isService": true,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "שירות",
    "typeEn": "Service",
    "shortDescription": "תוכניות ומודל חשמל: לוחות, מעגלים, גיליונות והפקה, בתבניות של המשרד.",
    "shortDescriptionEn": "Electrical plans and models: panels, circuits, sheets and output, in your office templates.",
    "description": "מידול ושרטוט חשמל ב-Revit על ידי מהנדס חשמל. עבודה בתבניות ובסטנדרטים של המשרד, ותיאום מול המודל האדריכלי ומודלי המערכות האחרות. מתאים ליועצי חשמל ותאורה בתקופות עומס, ולאדריכלים שצריכים תוכנית חשמל שנכנסת ישר למודל.",
    "descriptionEn": "Electrical modeling and drafting in Revit by an electrical engineer. Work in your office templates and standards, coordinated with the architectural and other systems models. For electrical and lighting consultants at busy times, and architects who need an electrical plan that goes straight into their model.",
    "features": [
      "הזנת מודל, לוחות ומעגלים",
      "גיליונות והפקה",
      "עבודה בתבניות של המשרד",
      "תיאום מול אדריכלות ומערכות"
    ],
    "featuresEn": [
      "Model setup, panels and circuits",
      "Sheets and output",
      "Work in your office templates",
      "Coordination with architecture and systems"
    ],
    "systemRequirements": "לפי פרויקט",
    "systemRequirementsEn": "Per project",
    "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "Electrical",
      "BIM",
      "Revit"
    ],
    "downloadUrl": "#"
  },
  {
    "id": "custom-automation-service",
    "title": "אוטומציות וכלי AI בהזמנה",
    "titleEn": "Custom Automations & AI Tools",
    "category": "services",
    "categoryName": "שירותים מקצועיים",
    "categoryNameEn": "Professional Services",
    "badge": "פיתוח בהזמנה",
    "badgeEn": "Custom Development",
    "badgeColor": "bg-amber-500/20 text-amber-300 border-amber-500/50",
    "price": null,
    "priceLabel": "לפי שעות / פיתוח",
    "priceLabelEn": "Hourly / Per project",
    "currency": "₪",
    "isService": true,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "שירות פיתוח",
    "typeEn": "Development Service",
    "shortDescription": "סקריפטים ל-pyRevit ותוספי C# שפותרים משימה שחוזרת אצלכם.",
    "shortDescriptionEn": "pyRevit scripts and C# add-ins that solve a recurring task in your office.",
    "description": "פיתוח כלים שעושים בשבילכם את העבודה שחוזרת על עצמה: ייצוא, מספור, טבלאות ובדיקות. ספרו לי מה גוזל לכם זמן כל שבוע, ואגיד לכם אם אפשר לאטמט אותו.",
    "descriptionEn": "Building tools that do your repetitive work: exports, numbering, schedules and checks. Tell me what takes your time every week, and I will tell you if it can be automated.",
    "features": [
      "סקריפטים ל-pyRevit",
      "תוספי C# מול Revit API",
      "כלים עם בינה מלאכותית"
    ],
    "featuresEn": [
      "pyRevit scripts",
      "C# add-ins on the Revit API",
      "AI-based tools"
    ],
    "systemRequirements": "לפי פרויקט",
    "systemRequirementsEn": "Per project",
    "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "Custom Code",
      "Python",
      "Revit API"
    ],
    "downloadUrl": "#"
  },
  {
    "id": "bim-support-service",
    "title": "ליווי BIM והדרכת Revit",
    "titleEn": "BIM Support & Revit Training",
    "category": "services",
    "categoryName": "שירותים מקצועיים",
    "categoryNameEn": "Professional Services",
    "badge": "שירות",
    "badgeEn": "Service",
    "badgeColor": "bg-cyan-500/20 text-cyan-400 border-cyan-500/40",
    "price": null,
    "priceLabel": "לפי שעה או בנק שעות",
    "priceLabelEn": "Hourly or hours bank",
    "currency": "₪",
    "isService": true,
    "versionText": "Autodesk Revit",
    "revitVersions": [],
    "type": "שירות",
    "typeEn": "Service",
    "shortDescription": "ליווי שוטף לעבודה במודל ושיעורים פרטיים ב-Revit, לפי שעה או בבנק שעות.",
    "shortDescriptionEn": "Ongoing model support and private Revit lessons, hourly or with a prepaid hours bank.",
    "description": "ליווי שוטף לעבודה במודל Revit: מבטים, מפלסים וסנכרון מול האדריכלות ויועצי המערכות. לפי שעה או בבנק שעות, וגם שיעורים פרטיים ב-Revit.",
    "descriptionEn": "Ongoing support for work in the Revit model: views, levels and syncing with architecture and systems consultants. Hourly or with a prepaid hours bank, plus private Revit lessons.",
    "features": [
      "ליווי שוטף בפרויקט",
      "בנק שעות",
      "שיעורים פרטיים ב-Revit"
    ],
    "featuresEn": [
      "Ongoing project support",
      "Prepaid hours bank",
      "Private Revit lessons"
    ],
    "systemRequirements": "לפי צורך הלקוח",
    "systemRequirementsEn": "Per client needs",
    "image": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
    "tags": [
      "BIM",
      "Training",
      "Support"
    ],
    "downloadUrl": "#"
  }
];

// Stats and testimonials are left empty until there are real figures and approved quotes.
export const STATS = [];

export const TESTIMONIALS = [];
