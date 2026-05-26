const defaultVehicles = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla Hybrid",
    year: 2022,
    price: 118000,
    size: "family",
    useCase: ["family", "long"],
    powertrain: "hybrid",
    priority: ["economy", "comfort"],
    region: "center",
    blurb: "משפחתית אמינה וחסכונית שמתאימה ליומיום ולנסיעות ארוכות.",
    dealerId: 1,
  },
  {
    id: 2,
    make: "Kia",
    model: "Picanto",
    year: 2021,
    price: 69000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "center",
    blurb: "פתרון עירוני נוח, קל לחניה ומתאים במיוחד לרוכש ראשון.",
    dealerId: 2,
  },
  {
    id: 3,
    make: "Hyundai",
    model: "Kona Hybrid",
    year: 2023,
    price: 142000,
    size: "suv",
    useCase: ["family", "city"],
    powertrain: "hybrid",
    priority: ["space", "economy"],
    region: "north",
    blurb: "קרוסאובר פופולרי עם ישיבה גבוהה ואבזור שמרגיש פרימיום.",
    dealerId: 3,
  },
  {
    id: 4,
    make: "Tesla",
    model: "Model 3",
    year: 2022,
    price: 198000,
    size: "family",
    useCase: ["long", "city"],
    powertrain: "electric",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "חשמלית מתקדמת עם ביצועים טובים ותדמית חזקה.",
    dealerId: 4,
  },
  {
    id: 5,
    make: "Skoda",
    model: "Octavia",
    year: 2021,
    price: 109000,
    size: "family",
    useCase: ["family", "work", "long"],
    powertrain: "petrol",
    priority: ["space", "comfort"],
    region: "jerusalem",
    blurb: "תא מטען גדול ונוחות מצוינת למי שמחפש משפחתית שימושית.",
    dealerId: 5,
  },
  {
    id: 6,
    make: "BYD",
    model: "Atto 3",
    year: 2024,
    price: 164000,
    size: "suv",
    useCase: ["family", "city"],
    powertrain: "electric",
    priority: ["space", "comfort"],
    region: "south",
    blurb: "קרוסאובר חשמלי עם מרחב פנימי מרשים וטכנולוגיה מתקדמת.",
    dealerId: 6,
  },
  {
    id: 7,
    make: "Suzuki",
    model: "Swift",
    year: 2020,
    price: 68000,
    size: "small",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "north",
    blurb: "סופר-מיני זריזה, חסכונית ונגישה מאוד למחיר.",
    dealerId: 3,
  },
  {
    id: 8,
    make: "Nissan",
    model: "Qashqai",
    year: 2022,
    price: 149000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["space", "comfort"],
    region: "center",
    blurb: "SUV משפחתי מאוזן עם גודל, נוחות ונוכחות.",
    dealerId: 1,
  },
  {
    id: 9,
    make: "MG",
    model: "ZS EV",
    year: 2023,
    price: 138000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "electric",
    priority: ["price", "economy"],
    region: "south",
    blurb: "חשמלית נגישה יחסית למי שרוצה לעבור לעולם EV.",
    dealerId: 6,
  },
  {
    id: 10,
    make: "Mazda",
    model: "3",
    year: 2021,
    price: 116000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["comfort"],
    region: "jerusalem",
    blurb: "קומפקטית איכותית עם עיצוב טוב וחוויית נהיגה מהנה.",
    dealerId: 5,
  },
  {
    id: 11,
    make: "Mitsubishi",
    model: "ASX",
    year: 2020,
    price: 97000,
    size: "suv",
    useCase: ["family", "work"],
    powertrain: "petrol",
    priority: ["price", "space"],
    region: "south",
    blurb: "SUV בתקציב סביר עם שימושיות טובה.",
    dealerId: 2,
  },
  {
    id: 12,
    make: "Geely",
    model: "Geometry C",
    year: 2023,
    price: 146000,
    size: "family",
    useCase: ["city", "long"],
    powertrain: "electric",
    priority: ["economy", "comfort"],
    region: "center",
    blurb: "משפחתית חשמלית מודרנית עם טווח טוב ונראות עדכנית.",
    dealerId: 4,
  },
  {
    id: 13,
    make: "Hyundai",
    model: "i10",
    year: 2020,
    price: 59000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "center",
    blurb: "מכונית קטנה ופשוטה שמכוונת לעיר ולתקציב נמוך.",
    dealerId: 2,
  },
  {
    id: 14,
    make: "Renault",
    model: "Clio",
    year: 2019,
    price: 64000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "jerusalem",
    blurb: "האצ'בק חסכונית עם קצת יותר תחושת רכב מלא.",
    dealerId: 5,
  },
  {
    id: 15,
    make: "Seat",
    model: "Ibiza",
    year: 2020,
    price: 66000,
    size: "compact",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "center",
    blurb: "קומפקטית צעירה שמתאימה לעיר ולשימוש כללי.",
    dealerId: 1,
  },
  {
    id: 16,
    make: "Toyota",
    model: "Yaris",
    year: 2021,
    price: 70000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["economy", "price"],
    region: "center",
    blurb: "קטנה, אמינה וחסכונית במיוחד לנהיגה עירונית.",
    dealerId: 1,
  },
  {
    id: 17,
    make: "Toyota",
    model: "C-HR Hybrid",
    year: 2022,
    price: 148000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "hybrid",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "קרוסאובר היברידי עם עיצוב בולט וצריכת דלק טובה.",
    dealerId: 1,
  },
  {
    id: 18,
    make: "Toyota",
    model: "Camry Hybrid",
    year: 2021,
    price: 158000,
    size: "family",
    useCase: ["long", "family"],
    powertrain: "hybrid",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "סדאן מרווחת ונעימה לנסיעות ארוכות.",
    dealerId: 1,
  },
  {
    id: 19,
    make: "Kia",
    model: "Rio",
    year: 2020,
    price: 67000,
    size: "compact",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "south",
    blurb: "קומפקטית פרקטית ונוחה לשימוש יום-יומי.",
    dealerId: 2,
  },
  {
    id: 20,
    make: "Kia",
    model: "Niro Hybrid",
    year: 2022,
    price: 144000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "hybrid",
    priority: ["economy", "space"],
    region: "center",
    blurb: "SUV היברידי חסכוני עם שימושיות מעולה למשפחה.",
    dealerId: 2,
  },
  {
    id: 21,
    make: "Kia",
    model: "Sportage",
    year: 2021,
    price: 139000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["space", "comfort"],
    region: "south",
    blurb: "ג'יפון משפחתי פופולרי עם מרחב ואבזור טובים.",
    dealerId: 2,
  },
  {
    id: 22,
    make: "Hyundai",
    model: "i20",
    year: 2021,
    price: 73000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "north",
    blurb: "סופר-מיני מודרנית עם אבזור טוב ותחזוקה נוחה.",
    dealerId: 3,
  },
  {
    id: 23,
    make: "Hyundai",
    model: "Elantra",
    year: 2022,
    price: 121000,
    size: "family",
    useCase: ["family", "long"],
    powertrain: "hybrid",
    priority: ["economy", "comfort"],
    region: "north",
    blurb: "משפחתית חסכונית ומרווחת עם נוכחות יפה על הכביש.",
    dealerId: 3,
  },
  {
    id: 24,
    make: "Hyundai",
    model: "Tucson",
    year: 2023,
    price: 149000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "hybrid",
    priority: ["space", "comfort"],
    region: "north",
    blurb: "SUV משפחתי חדשני עם תא נוסעים מרווח ונוחות גבוהה.",
    dealerId: 3,
  },
  {
    id: 25,
    make: "Tesla",
    model: "Model Y",
    year: 2023,
    price: 219000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "electric",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "חשמלית מרווחת ומבוקשת עם טכנולוגיה מתקדמת.",
    dealerId: 4,
  },
  {
    id: 26,
    make: "Tesla",
    model: "Model 3 SR",
    year: 2021,
    price: 189000,
    size: "family",
    useCase: ["city", "long"],
    powertrain: "electric",
    priority: ["economy", "comfort"],
    region: "center",
    blurb: "גרסה נגישה יותר של Model 3 עם חוויית EV חזקה.",
    dealerId: 4,
  },
  {
    id: 27,
    make: "Geely",
    model: "Geometry EX5",
    year: 2024,
    price: 152000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "electric",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "חשמלית מרווחת עם חבילת אבזור אטרקטיבית.",
    dealerId: 4,
  },
  {
    id: 28,
    make: "Skoda",
    model: "Kamiq",
    year: 2021,
    price: 113000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "space"],
    region: "jerusalem",
    blurb: "קרוסאובר קומפקטי עם שימושיות טובה למשפחה קטנה.",
    dealerId: 5,
  },
  {
    id: 29,
    make: "Skoda",
    model: "Superb",
    year: 2020,
    price: 129000,
    size: "family",
    useCase: ["long", "work"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "jerusalem",
    blurb: "סדאן/ליפטבק גדולה ומפנקת עם תא מטען ענק.",
    dealerId: 5,
  },
  {
    id: 30,
    make: "Mazda",
    model: "CX-30",
    year: 2022,
    price: 137000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "jerusalem",
    blurb: "קרוסאובר מעוצב עם איכות חומרים גבוהה.",
    dealerId: 5,
  },
  {
    id: 31,
    make: "BYD",
    model: "Dolphin",
    year: 2024,
    price: 135000,
    size: "compact",
    useCase: ["city", "family"],
    powertrain: "electric",
    priority: ["economy", "comfort"],
    region: "south",
    blurb: "חשמלית קומפקטית עם חבילה מודרנית ואטרקטיבית.",
    dealerId: 6,
  },
  {
    id: 32,
    make: "BYD",
    model: "Seal",
    year: 2024,
    price: 199000,
    size: "family",
    useCase: ["long", "city"],
    powertrain: "electric",
    priority: ["comfort", "economy"],
    region: "south",
    blurb: "סדאן חשמלית מתקדמת עם ביצועים ועיצוב חזק.",
    dealerId: 6,
  },
  {
    id: 33,
    make: "MG",
    model: "HS",
    year: 2021,
    price: 118000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["space", "price"],
    region: "south",
    blurb: "SUV מרווח ונגיש יחסית עם תמורה טובה למחיר.",
    dealerId: 6,
  },
  {
    id: 34,
    make: "Suzuki",
    model: "Baleno",
    year: 2019,
    price: 61000,
    size: "compact",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["economy", "price"],
    region: "north",
    blurb: "קומפקטית חסכונית עם תא מטען טוב יחסית.",
    dealerId: 3,
  },
  {
    id: 35,
    make: "Suzuki",
    model: "Vitara",
    year: 2021,
    price: 112000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "space"],
    region: "north",
    blurb: "קרוסאובר פשוט ואמין עם תחזוקה קלה.",
    dealerId: 3,
  },
  {
    id: 36,
    make: "Nissan",
    model: "Micra",
    year: 2020,
    price: 62000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "center",
    blurb: "קטנה עירונית נוחה לשימוש בסיסי וזול.",
    dealerId: 1,
  },
  {
    id: 37,
    make: "Nissan",
    model: "Sentra",
    year: 2021,
    price: 108000,
    size: "family",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["comfort", "price"],
    region: "center",
    blurb: "משפחתית נוחה עם תא נוסעים מכובד.",
    dealerId: 1,
  },
  {
    id: 38,
    make: "Renault",
    model: "Captur",
    year: 2021,
    price: 98000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "jerusalem",
    blurb: "קרוסאובר קומפקטי עם עיצוב אירופי נעים.",
    dealerId: 5,
  },
  {
    id: 39,
    make: "Renault",
    model: "Megane",
    year: 2020,
    price: 89000,
    size: "family",
    useCase: ["long", "work"],
    powertrain: "diesel",
    priority: ["economy", "comfort"],
    region: "jerusalem",
    blurb: "משפחתית אירופית נוחה עם תחושת כביש טובה.",
    dealerId: 5,
  },
  {
    id: 40,
    make: "Seat",
    model: "Arona",
    year: 2021,
    price: 101000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["comfort", "price"],
    region: "center",
    blurb: "קרוסאובר צעיר עם עיצוב נעים ושימושיות יומיומית.",
    dealerId: 1,
  },
  {
    id: 41,
    make: "Seat",
    model: "Leon",
    year: 2022,
    price: 117000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "האצ'בק מאוזנת עם אופי מעט ספורטיבי.",
    dealerId: 1,
  },
  {
    id: 42,
    make: "Peugeot",
    model: "208",
    year: 2020,
    price: 68000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "north",
    blurb: "סופר-מיני מעוצבת עם תא נוסעים מיוחד.",
    dealerId: 3,
  },
  {
    id: 43,
    make: "Peugeot",
    model: "2008",
    year: 2022,
    price: 119000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "north",
    blurb: "קרוסאובר מעוצב ומאובזר עם תחושה צעירה.",
    dealerId: 3,
  },
  {
    id: 44,
    make: "Peugeot",
    model: "3008",
    year: 2021,
    price: 142000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "north",
    blurb: "SUV משפחתי מרשים עם קבינה איכותית.",
    dealerId: 3,
  },
  {
    id: 45,
    make: "Volkswagen",
    model: "Polo",
    year: 2020,
    price: 71000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "קטנה איכותית עם תחושת רכב בוגרת.",
    dealerId: 2,
  },
  {
    id: 46,
    make: "Volkswagen",
    model: "Golf",
    year: 2021,
    price: 109000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "האצ'בק איכותית ונעימה מאוד לנהיגה יומיומית.",
    dealerId: 2,
  },
  {
    id: 47,
    make: "Volkswagen",
    model: "T-Roc",
    year: 2022,
    price: 145000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "קרוסאובר איכותי עם נראות עדכנית ומרחב טוב.",
    dealerId: 2,
  },
  {
    id: 48,
    make: "Honda",
    model: "Jazz",
    year: 2020,
    price: 74000,
    size: "small",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["space", "economy"],
    region: "jerusalem",
    blurb: "קטנה חכמה עם שימושיות פנימית מעולה.",
    dealerId: 5,
  },
  {
    id: 49,
    make: "Honda",
    model: "Civic",
    year: 2021,
    price: 113000,
    size: "family",
    useCase: ["long", "city"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "jerusalem",
    blurb: "משפחתית איכותית עם אמינות חזקה מאוד.",
    dealerId: 5,
  },
  {
    id: 50,
    make: "Honda",
    model: "HR-V",
    year: 2022,
    price: 147000,
    size: "suv",
    useCase: ["family", "city"],
    powertrain: "hybrid",
    priority: ["economy", "space"],
    region: "jerusalem",
    blurb: "קרוסאובר היברידי שימושי עם תכנון פנימי חכם.",
    dealerId: 5,
  },
  {
    id: 51,
    make: "Mitsubishi",
    model: "Space Star",
    year: 2020,
    price: 56000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "south",
    blurb: "פתרון בסיסי וזול למי שמחפש תחבורה פשוטה.",
    dealerId: 6,
  },
  {
    id: 52,
    make: "Mitsubishi",
    model: "Eclipse Cross",
    year: 2021,
    price: 126000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["space", "comfort"],
    region: "south",
    blurb: "SUV משפחתי עם נראות ייחודית ומרחב טוב.",
    dealerId: 6,
  },
  {
    id: 53,
    make: "Subaru",
    model: "Impreza",
    year: 2020,
    price: 83000,
    size: "family",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "north",
    blurb: "משפחתית סולידית ויציבה לשימוש מגוון.",
    dealerId: 3,
  },
  {
    id: 54,
    make: "Subaru",
    model: "XV",
    year: 2021,
    price: 118000,
    size: "suv",
    useCase: ["family", "work"],
    powertrain: "petrol",
    priority: ["space", "comfort"],
    region: "north",
    blurb: "קרוסאובר עם ישיבה גבוהה ואופי קשוח.",
    dealerId: 3,
  },
  {
    id: 55,
    make: "Ford",
    model: "Fiesta",
    year: 2019,
    price: 58000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "center",
    blurb: "קטנה זריזה עם תחושת נהיגה מוצלחת.",
    dealerId: 2,
  },
  {
    id: 56,
    make: "Ford",
    model: "Focus",
    year: 2020,
    price: 86000,
    size: "family",
    useCase: ["family", "work"],
    powertrain: "petrol",
    priority: ["comfort", "price"],
    region: "center",
    blurb: "משפחתית נוחה ומאוזנת עם הרבה ערך.",
    dealerId: 2,
  },
  {
    id: 57,
    make: "Ford",
    model: "Puma",
    year: 2022,
    price: 127000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "hybrid",
    priority: ["economy", "comfort"],
    region: "center",
    blurb: "קרוסאובר צעיר עם תא מטען שימושי מאוד.",
    dealerId: 2,
  },
  {
    id: 58,
    make: "Opel",
    model: "Corsa",
    year: 2020,
    price: 63000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["economy", "price"],
    region: "south",
    blurb: "סופר-מיני אירופית נוחה ונעימה לעיר.",
    dealerId: 6,
  },
  {
    id: 59,
    make: "Opel",
    model: "Mokka",
    year: 2022,
    price: 116000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "south",
    blurb: "קרוסאובר קומפקטי עם עיצוב מודרני.",
    dealerId: 6,
  },
  {
    id: 60,
    make: "Citroen",
    model: "C3",
    year: 2019,
    price: 57000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["comfort", "price"],
    region: "jerusalem",
    blurb: "קטנה רכה ונוחה עם אופי צרפתי.",
    dealerId: 5,
  },
  {
    id: 61,
    make: "Citroen",
    model: "C4",
    year: 2021,
    price: 99000,
    size: "family",
    useCase: ["long", "family"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "jerusalem",
    blurb: "משפחתית נוחה עם תחושת נסיעה רכה.",
    dealerId: 5,
  },
  {
    id: 62,
    make: "Citroen",
    model: "C5 Aircross",
    year: 2022,
    price: 141000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "jerusalem",
    blurb: "SUV גדול ונוח מאוד עם מרחב למשפחה.",
    dealerId: 5,
  },
  {
    id: 63,
    make: "Dacia",
    model: "Sandero",
    year: 2021,
    price: 62000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "south",
    blurb: "פשוטה, נגישה וזולה לתחזוקה.",
    dealerId: 6,
  },
  {
    id: 64,
    make: "Dacia",
    model: "Duster",
    year: 2021,
    price: 108000,
    size: "suv",
    useCase: ["family", "work"],
    powertrain: "petrol",
    priority: ["space", "price"],
    region: "south",
    blurb: "SUV קשוח ופשוט עם עלות רכישה נוחה.",
    dealerId: 6,
  },
  {
    id: 65,
    make: "BMW",
    model: "118i",
    year: 2020,
    price: 132000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "האצ'בק פרימיום עם איכות ועיצוב חזקים.",
    dealerId: 1,
  },
  {
    id: 66,
    make: "BMW",
    model: "X1",
    year: 2021,
    price: 179000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "SUV פרימיום שימושי עם מרחב ותדמית חזקה.",
    dealerId: 1,
  },
  {
    id: 67,
    make: "Audi",
    model: "A3",
    year: 2021,
    price: 144000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "קומפקטית פרימיום מעוצבת ונעימה מאוד.",
    dealerId: 1,
  },
  {
    id: 68,
    make: "Audi",
    model: "Q2",
    year: 2022,
    price: 171000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "קרוסאובר פרימיום קומפקטי עם איכות גבוהה.",
    dealerId: 1,
  },
  {
    id: 69,
    make: "Mercedes",
    model: "A180",
    year: 2020,
    price: 149000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "קומפקטית יוקרתית עם תא נוסעים מרשים.",
    dealerId: 1,
  },
  {
    id: 70,
    make: "Mercedes",
    model: "GLA",
    year: 2021,
    price: 198000,
    size: "suv",
    useCase: ["family", "city"],
    powertrain: "petrol",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "SUV יוקרתי קטן עם נוכחות ואבזור.",
    dealerId: 1,
  },
  {
    id: 71,
    make: "Volvo",
    model: "XC40",
    year: 2022,
    price: 186000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "hybrid",
    priority: ["comfort", "space"],
    region: "north",
    blurb: "SUV סקנדינבי בטיחותי ונעים מאוד לנסיעה.",
    dealerId: 3,
  },
  {
    id: 72,
    make: "Volvo",
    model: "S60",
    year: 2021,
    price: 173000,
    size: "family",
    useCase: ["long", "work"],
    powertrain: "hybrid",
    priority: ["comfort", "economy"],
    region: "north",
    blurb: "סדאן אלגנטית עם נוחות ובטיחות גבוהות.",
    dealerId: 3,
  },
  {
    id: 73,
    make: "Chery",
    model: "Tiggo 7 Pro",
    year: 2023,
    price: 132000,
    size: "suv",
    useCase: ["family", "city"],
    powertrain: "petrol",
    priority: ["space", "price"],
    region: "south",
    blurb: "SUV חדש יחסית עם אבזור נדיב ותמחור אגרסיבי.",
    dealerId: 6,
  },
  {
    id: 74,
    make: "Chery",
    model: "Tiggo 8",
    year: 2023,
    price: 149000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "petrol",
    priority: ["space", "comfort"],
    region: "south",
    blurb: "SUV גדול ומרווח מאוד למשפחה.",
    dealerId: 6,
  },
  {
    id: 75,
    make: "JAC",
    model: "e-JS4",
    year: 2023,
    price: 139000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "electric",
    priority: ["economy", "space"],
    region: "south",
    blurb: "חשמלית מרווחת עם גישה נגישה לעולם EV.",
    dealerId: 6,
  },
  {
    id: 76,
    make: "Chevrolet",
    model: "Spark",
    year: 2019,
    price: 52000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["price", "economy"],
    region: "center",
    blurb: "קטנה בסיסית וזולה מאוד למי שמחפש מינימום עלות.",
    dealerId: 2,
  },
  {
    id: 77,
    make: "Chevrolet",
    model: "Trailblazer",
    year: 2021,
    price: 114000,
    size: "suv",
    useCase: ["family", "city"],
    powertrain: "petrol",
    priority: ["space", "price"],
    region: "center",
    blurb: "קרוסאובר משפחתי עם מרחב טוב ותג מחיר נוח יחסית.",
    dealerId: 2,
  },
  {
    id: 78,
    make: "Fiat",
    model: "500",
    year: 2020,
    price: 65000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["comfort", "price"],
    region: "jerusalem",
    blurb: "קטנה אורבנית עם אופי ועיצוב בולטים.",
    dealerId: 5,
  },
  {
    id: 79,
    make: "Fiat",
    model: "Tipo",
    year: 2021,
    price: 83000,
    size: "family",
    useCase: ["family", "work"],
    powertrain: "petrol",
    priority: ["price", "space"],
    region: "jerusalem",
    blurb: "משפחתית מרווחת בתקציב נוח יחסית.",
    dealerId: 5,
  },
  {
    id: 80,
    make: "Mini",
    model: "Cooper",
    year: 2020,
    price: 118000,
    size: "small",
    useCase: ["city"],
    powertrain: "petrol",
    priority: ["comfort", "economy"],
    region: "center",
    blurb: "קטנה פרימיום עם סטייל חזק מאוד.",
    dealerId: 1,
  },
  {
    id: 81,
    make: "Mini",
    model: "Countryman",
    year: 2021,
    price: 169000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "hybrid",
    priority: ["comfort", "space"],
    region: "center",
    blurb: "קרוסאובר פרימיום עם עיצוב מיוחד ותחושה איכותית.",
    dealerId: 1,
  },
  {
    id: 82,
    make: "Lexus",
    model: "CT200h",
    year: 2019,
    price: 109000,
    size: "compact",
    useCase: ["city", "long"],
    powertrain: "hybrid",
    priority: ["economy", "comfort"],
    region: "north",
    blurb: "היברידית פרימיום קומפקטית עם אמינות גבוהה.",
    dealerId: 3,
  },
  {
    id: 83,
    make: "Lexus",
    model: "NX300h",
    year: 2021,
    price: 198000,
    size: "suv",
    useCase: ["family", "long"],
    powertrain: "hybrid",
    priority: ["comfort", "space"],
    region: "north",
    blurb: "SUV יוקרתי היברידי עם שקט ונוחות גבוהים.",
    dealerId: 3,
  },
  {
    id: 84,
    make: "Toyota",
    model: "Prius",
    year: 2020,
    price: 94000,
    size: "family",
    useCase: ["work", "city"],
    powertrain: "hybrid",
    priority: ["economy", "price"],
    region: "center",
    blurb: "היברידית קלאסית למי שמחפש חסכון אמיתי.",
    dealerId: 1,
  },
  {
    id: 85,
    make: "Kia",
    model: "Stonic",
    year: 2021,
    price: 99000,
    size: "suv",
    useCase: ["city", "family"],
    powertrain: "petrol",
    priority: ["price", "comfort"],
    region: "south",
    blurb: "קרוסאובר קטן ונגיש עם עיצוב צעיר.",
    dealerId: 2,
  },
  ];

const defaultDealers = [
  { id: 1, name: "איתי כהן | Auto Select", phone: "052-4123456", area: "מרכז", city: "פתח תקווה" },
  { id: 2, name: "מאיה לוי | City Cars", phone: "054-6234567", area: "מרכז ודרום", city: "ראשון לציון" },
  { id: 3, name: "יוסי חדד | North Drive", phone: "050-7345678", area: "צפון", city: "חיפה" },
  { id: 4, name: "נועה רז | Electric House", phone: "053-8456789", area: "מרכז", city: "תל אביב" },
  { id: 5, name: "אלון ברק | Capital Motors", phone: "058-9567890", area: "ירושלים והסביבה", city: "ירושלים" },
  { id: 6, name: "דניאל פרץ | South Mobility", phone: "055-2678901", area: "דרום", city: "באר שבע" },
];

const defaultDealerReviews = [
  {
    id: 1,
    dealerId: 1,
    buyerName: "Dana",
    rating: 5,
    text: "Seller was fast, transparent, and very helpful through the full process.",
    createdAt: "2026-02-11T10:15:00.000Z",
  },
  {
    id: 2,
    dealerId: 1,
    buyerName: "Omer",
    rating: 4,
    text: "Great communication and clear details about the car condition.",
    createdAt: "2026-02-28T09:40:00.000Z",
  },
  {
    id: 3,
    dealerId: 2,
    buyerName: "Shira",
    rating: 5,
    text: "Very patient service and quick response to all my questions.",
    createdAt: "2026-03-01T14:25:00.000Z",
  },
  {
    id: 4,
    dealerId: 3,
    buyerName: "Avi",
    rating: 4,
    text: "Good experience overall, fair price and accurate listing information.",
    createdAt: "2026-02-20T08:00:00.000Z",
  },
  {
    id: 5,
    dealerId: 4,
    buyerName: "Noa",
    rating: 5,
    text: "Professional seller with excellent follow-up after the first call.",
    createdAt: "2026-03-08T16:30:00.000Z",
  },
  {
    id: 6,
    dealerId: 5,
    buyerName: "Lior",
    rating: 4,
    text: "Reliable and organized. I received all documents and full history.",
    createdAt: "2026-03-14T12:00:00.000Z",
  },
];

const questions = [
  {
    id: "budget",
    title: "מה התקציב המקסימלי של הלקוח?",
    options: [
      { value: "70000", title: "עד 70,000 ש\"ח", description: "רכבים קטנים וקומפקטיים בתקציב נמוך" },
      { value: "110000", title: "עד 110,000 ש\"ח", description: "יותר אפשרויות יד שנייה ומשפחתיות" },
      { value: "150000", title: "עד 150,000 ש\"ח", description: "כולל משפחתיות חדשות וקרוסאוברים" },
      { value: "220000", title: "עד 220,000 ש\"ח", description: "כולל רכבים מתקדמים וחשמליים" },
    ],
  },
  {
    id: "useCase",
    title: "איך הרכב ישמש בעיקר?",
    options: [
      { value: "city", title: "נסיעות עירוניות", description: "עדיפות לקומפקטיות וחיסכון" },
      { value: "family", title: "משפחה ויומיום", description: "נוחות, מקום ושימושיות" },
      { value: "long", title: "נסיעות ארוכות", description: "נוחות, יציבות וחיסכון" },
      { value: "work", title: "עבודה ונסועה גבוהה", description: "עמידות ושימוש יומי אינטנסיבי" },
    ],
  },
  {
    id: "vehicleStyle",
    title: "איזה אופי רכב מתאים ללקוח?",
    options: [
      { value: "small", title: "קטן", description: "עירוני, חסכוני וקל לחניה" },
      { value: "medium", title: "בינוני", description: "איזון טוב בין נוחות, גודל ויומיום" },
      { value: "large", title: "גדול", description: "יותר מרחב למשפחה ולנסיעות" },
      { value: "4x4", title: "4X4 / ג'יפ", description: "ישיבה גבוהה, נוכחות ושימושיות קשוחה יותר" },
    ],
  },
  {
    id: "powertrain",
    type: "multi",
    title: "איזה סוג הנעה מועדף?",
    options: [
      { value: "petrol", title: "בנזין", description: "קלאסי ופשוט" },
      { value: "hybrid", title: "היברידי", description: "חיסכון עם מעבר חלק" },
      { value: "electric", title: "חשמלי", description: "חדשני וחסכוני באנרגיה" },
      { value: "diesel", title: "דיזל", description: "מתאים יותר לנסועה גבוהה" },
      { value: "any", title: "לא משנה", description: "תנו למערכת להחליט" },
    ],
  },
  {
    id: "transmission",
    title: "איזה סוג גיר מתאים ללקוח?",
    options: [
      { value: "automatic", title: "אוטומט", description: "הבחירה הנפוצה והנוחה ביותר" },
      { value: "manual", title: "ידני", description: "למי שמעדיף שליטה ועלות נמוכה יותר" },
      { value: "any", title: "לא משנה", description: "אין העדפה מיוחדת" },
    ],
  },
  {
    id: "priority",
    title: "מה הכי חשוב ללקוח?",
    options: [
      { value: "price", title: "מחיר נגיש", description: "להישאר קרוב לתקציב" },
      { value: "economy", title: "חיסכון בדלק", description: "עלות שימוש נמוכה" },
      { value: "space", title: "מרחב למשפחה", description: "תא נוסעים ותא מטען" },
      { value: "comfort", title: "נוחות ואבזור", description: "חוויית נהיגה ואבזור" },
    ],
  },
  {
    id: "maintenanceBudget",
    title: "איזו הוצאה חודשית הלקוח מוכן לספוג מעבר לדלק?",
    options: [
      { value: "low", title: "נמוכה | עד 1,400 ש\"ח", description: "מעדיף ביטוח, טסט ומוסך כמה שיותר זולים" },
      { value: "medium", title: "בינונית | עד 2,200 ש\"ח", description: "מוכן לאחזקה סבירה עבור רכב טוב" },
      { value: "high", title: "גבוהה | עד 3,200 ש\"ח", description: "מוכן להשקיע יותר בתחזוקה עבור התאמה טובה" },
      { value: "flexible", title: "גמיש | ללא תקרה ברורה", description: "האחזקה החודשית פחות קריטית" },
    ],
  },
  {
    id: "region",
    type: "multi",
    title: "באיזה אזור נוח לקבל שירות?",
    options: [
      { value: "center", title: "מרכז", description: "תל אביב, פתח תקווה, ראשון" },
      { value: "north", title: "צפון", description: "חיפה והסביבה" },
      { value: "south", title: "דרום", description: "באר שבע והסביבה" },
      { value: "jerusalem", title: "ירושלים והסביבה", description: "אזור הבירה" },
      { value: "any", title: "לא משנה | כל הארץ", description: "פתוח להצעות מכל אזור" },
    ],
  },
];

const makeMaintenanceFactor = {
  Toyota: 0.9,
  Kia: 1,
  Hyundai: 1,
  Tesla: 0.95,
  Skoda: 1.05,
  BYD: 0.95,
  Suzuki: 0.9,
  Nissan: 1,
  MG: 1.05,
  Mazda: 1,
  Mitsubishi: 1.05,
  Geely: 1,
  Renault: 1.2,
  Seat: 1.02,
  Peugeot: 1.18,
  Volkswagen: 1.08,
  Honda: 1,
  Subaru: 1.08,
  Ford: 1.08,
  Opel: 1.12,
  Citroen: 1.22,
  Dacia: 1.05,
  BMW: 1.35,
  Audi: 1.38,
  Mercedes: 1.45,
  Volvo: 1.32,
  Chery: 1.05,
  JAC: 1.03,
  Chevrolet: 1.08,
  Fiat: 1.12,
  Mini: 1.28,
  Lexus: 1.3,
};

const vehicleStyleCompatibility = {
  small: ["small", "medium"],
  medium: ["medium", "small", "large"],
  large: ["large", "medium", "4x4"],
  "4x4": ["4x4", "large"],
};

const regionLabels = {
  center: "מרכז",
  north: "צפון",
  south: "דרום",
  jerusalem: "ירושלים והסביבה",
};

const answerLabels = {
  budget: {
    70000: "עד 70,000 ש\"ח",
    110000: "עד 110,000 ש\"ח",
    150000: "עד 150,000 ש\"ח",
    220000: "עד 220,000 ש\"ח",
  },
  useCase: { city: "נסיעות עירוניות", family: "משפחה ויומיום", long: "נסיעות ארוכות", work: "עבודה ונסועה גבוהה" },
  vehicleStyle: { small: "קטן", medium: "בינוני", large: "גדול", "4x4": "4X4 / ג'יפ" },
  powertrain: { petrol: "בנזין", hybrid: "היברידי", electric: "חשמלי", diesel: "דיזל", any: "לא משנה" },
  transmission: { automatic: "אוטומט", manual: "ידני", any: "לא משנה" },
  priority: { price: "מחיר", economy: "חיסכון", space: "מרחב", comfort: "נוחות" },
  maintenanceBudget: { low: "אחזקה נמוכה", medium: "אחזקה בינונית", high: "אחזקה גבוהה", flexible: "אחזקה גמישה" },
  region: { ...regionLabels, any: "כל הארץ" },
};

const storageKeys = {
  vehicles: "bcarVehicles",
  dealers: "bcarDealers",
  dealerReviews: "bcarDealerReviews",
  systemMessages: "bcarSystemMessages",
  systemLeads: "bcarSystemLeads",
  enterpriseLeads: "bcarEnterpriseLeads",
  agentAccounts: "bcarAgentAccounts",
};

let vehicles = loadPersistedCollection(storageKeys.vehicles, defaultVehicles).map((vehicle) => enrichVehicle(vehicle));
let dealers = loadPersistedCollection(storageKeys.dealers, defaultDealers);
let dealerReviews = loadPersistedCollection(storageKeys.dealerReviews, defaultDealerReviews);

const screens = {
  landing: document.querySelector("#landing-screen"),
  role: document.querySelector("#role-screen"),
  sellerType: document.querySelector("#seller-type-screen"),
  privateSellerAuth: document.querySelector("#private-seller-auth-screen"),
  identityVerification: document.querySelector("#identity-verification-screen"),
  auth: document.querySelector("#auth-screen"),
  agentAuth: document.querySelector("#agent-auth-screen"),
  enterpriseInfo: document.querySelector("#enterprise-info-screen"),
  agentRegister: document.querySelector("#agent-register-screen"),
  agentLogin: document.querySelector("#agent-login-screen"),
  quiz: document.querySelector("#quiz-screen"),
  results: document.querySelector("#results-screen"),
  agentDashboard: document.querySelector("#agent-dashboard-screen"),
};

const questionTitle = document.querySelector("#question-title");
const progressCopy = document.querySelector("#progress-copy");
const progressFill = document.querySelector("#progress-fill");
const questionOptions = document.querySelector("#question-options");
const answerSummary = document.querySelector("#answer-summary");
const backBtn = document.querySelector("#back-btn");
const nextBtn = document.querySelector("#next-btn");
const questionForm = document.querySelector("#question-form");
const resultsSummary = document.querySelector("#results-summary");
const resultsGrid = document.querySelector("#results-grid");
const vehicleCardTemplate = document.querySelector("#vehicle-card-template");
const userChip = document.querySelector("#user-chip");
const authContinueBtn = document.querySelector("#auth-continue-btn");
const buyerAuthForm = document.querySelector("#buyer-auth-form");
const plansGrid = document.querySelector("#plans-grid");
const agentVehicleForm = document.querySelector("#agent-vehicle-form");
const agentVehiclesList = document.querySelector("#agent-vehicles-list");
const agentLeadsList = document.querySelector("#agent-leads-list");
const agentMessagesList = document.querySelector("#agent-messages-list");
const agentReviewsList = document.querySelector("#agent-reviews-list");
const agentRatingSummary = document.querySelector("#agent-rating-summary");
const agentDashboardTitle = document.querySelector("#agent-dashboard-title");
const agentPlanCopy = document.querySelector("#agent-plan-copy");
const statDay = document.querySelector("#stat-day");
const statWeek = document.querySelector("#stat-week");
const statMonth = document.querySelector("#stat-month");
const agentRegisterForm = document.querySelector("#agent-register-form");
const agentLoginForm = document.querySelector("#agent-login-form");
const privateSellerForm = document.querySelector("#private-seller-form");
const enterpriseLeadForm = document.querySelector("#enterprise-lead-form");
const verificationTitle = document.querySelector("#verification-title");
const verificationCopy = document.querySelector("#verification-copy");
const verificationTarget = document.querySelector("#verification-target");
const verificationStatus = document.querySelector("#verification-status");
const verificationCodeInput = document.querySelector("#verification-code-input");
const sendVerificationCodeBtn = document.querySelector("#send-verification-code-btn");
const confirmVerificationBtn = document.querySelector("#confirm-verification-btn");
const agentVehicleDescription = document.querySelector("#agent-vehicle-description");
const agentDescriptionCounter = document.querySelector("#agent-description-counter");
const agentVehicleImagesInput = document.querySelector("#agent-vehicle-images");
const agentImagePreview = document.querySelector("#agent-image-preview");
const sellerProfileModal = document.querySelector("#seller-profile-modal");
const sellerProfileCloseBtn = document.querySelector("#seller-profile-close-btn");
const sellerProfileTitle = document.querySelector("#seller-profile-title");
const sellerProfileMeta = document.querySelector("#seller-profile-meta");
const sellerProfileRatingValue = document.querySelector("#seller-profile-rating-value");
const sellerProfileRatingCount = document.querySelector("#seller-profile-rating-count");
const sellerProfileReviews = document.querySelector("#seller-profile-reviews");
const sellerReviewForm = document.querySelector("#seller-review-form");

let currentQuestionIndex = 0;
let answers = {};
let user = JSON.parse(localStorage.getItem("bcarUser") || "null");
let selectedRole = "buyer";
let selectedPlan = "starter";
let agentSession = JSON.parse(localStorage.getItem("bcarAgentSession") || "null");
let systemMessages = JSON.parse(localStorage.getItem(storageKeys.systemMessages) || "[]");
let systemLeads = JSON.parse(localStorage.getItem(storageKeys.systemLeads) || "[]");
let enterpriseLeads = JSON.parse(localStorage.getItem(storageKeys.enterpriseLeads) || "[]");
let agentAccounts = JSON.parse(localStorage.getItem(storageKeys.agentAccounts) || "[]");
let pendingVerification = null;
let activeSellerProfileDealerId = null;

const planCatalog = {
  privateSeller: { name: "מוכר פרטי", price: 0, vehicleLimit: 5, priorityBoost: 0 },
  starter: { name: "Starter", price: 299, vehicleLimit: 15, priorityBoost: 0 },
  growth: { name: "Growth", price: 599, vehicleLimit: 40, priorityBoost: 6 },
  pro: { name: "Pro", price: 1190, vehicleLimit: 100, priorityBoost: 12 },
};

const MAX_AGENT_IMAGES = 4;
const MAX_AGENT_IMAGE_SIZE_BYTES = 1.5 * 1024 * 1024;
const VERIFICATION_CODE_LENGTH = 6;
const MIN_REVIEW_TEXT_LENGTH = 8;
const API_BASE_URL = (() => {
  if (typeof window === "undefined" || !window.location) {
    return "";
  }

  const { protocol, hostname, port } = window.location;
  if (protocol === "file:") {
    return "http://localhost:3000";
  }

  const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1";
  if (isLocalhost && port && port !== "3000") {
    return `${protocol}//${hostname}:3000`;
  }

  return "";
})();
const API_AUTH_SEND_ENDPOINT = `${API_BASE_URL}/api/auth/send-otp`;
const API_AUTH_VERIFY_ENDPOINT = `${API_BASE_URL}/api/auth/verify-otp`;
const API_DATA_BOOTSTRAP_ENDPOINT = `${API_BASE_URL}/api/data/bootstrap`;
const API_SEARCH_VEHICLES_ENDPOINT = `${API_BASE_URL}/api/search/vehicles`;

function apiCollectionEndpoint(collectionName) {
  return `${API_BASE_URL}/api/data/${collectionName}`;
}

if (verificationCodeInput) {
  verificationCodeInput.setAttribute("maxlength", String(VERIFICATION_CODE_LENGTH));
  verificationCodeInput.setAttribute("inputmode", "numeric");
}

function loadPersistedCollection(storageKey, fallbackCollection) {
  const storedValue = localStorage.getItem(storageKey);
  if (!storedValue) {
    return fallbackCollection.map((item) => ({ ...item }));
  }

  try {
    const parsed = JSON.parse(storedValue);
    if (!Array.isArray(parsed)) {
      throw new Error("Storage value must be an array");
    }
    return parsed;
  } catch (error) {
    console.warn(`Failed to parse ${storageKey}, falling back to defaults.`, error);
    return fallbackCollection.map((item) => ({ ...item }));
  }
}

function saveVehicles() {
  try {
    localStorage.setItem(storageKeys.vehicles, JSON.stringify(vehicles));
    scheduleCollectionSync("vehicles", vehicles);
  } catch (error) {
    window.alert("שמירת הרכב נכשלה כי נפח האחסון המקומי התמלא. נסו להעלות פחות תמונות או קבצים קטנים יותר.");
    throw error;
  }
}

function saveDealers() {
  localStorage.setItem(storageKeys.dealers, JSON.stringify(dealers));
  scheduleCollectionSync("dealers", dealers);
}

function saveDealerReviews() {
  localStorage.setItem(storageKeys.dealerReviews, JSON.stringify(dealerReviews));
  scheduleCollectionSync("dealerReviews", dealerReviews);
}

function saveSystemMessages() {
  localStorage.setItem(storageKeys.systemMessages, JSON.stringify(systemMessages));
  scheduleCollectionSync("systemMessages", systemMessages);
}

function saveSystemLeads() {
  localStorage.setItem(storageKeys.systemLeads, JSON.stringify(systemLeads));
  scheduleCollectionSync("systemLeads", systemLeads);
}

function saveEnterpriseLeads() {
  localStorage.setItem(storageKeys.enterpriseLeads, JSON.stringify(enterpriseLeads));
  scheduleCollectionSync("enterpriseLeads", enterpriseLeads);
}

function saveAgentAccounts() {
  localStorage.setItem(storageKeys.agentAccounts, JSON.stringify(agentAccounts));
  scheduleCollectionSync("agentAccounts", agentAccounts);
}

async function initializePersistentState() {
  if (!API_BASE_URL) {
    return;
  }

  try {
    const response = await fetch(API_DATA_BOOTSTRAP_ENDPOINT);
    const responseBody = await readApiResponse(response);
    if (!response.ok) {
      throw new Error(responseBody.error || `Failed to load bootstrap data (${response.status})`);
    }

    vehicles = Array.isArray(responseBody.vehicles) ? responseBody.vehicles.map((vehicle) => enrichVehicle(vehicle)) : vehicles;
    dealers = Array.isArray(responseBody.dealers) ? responseBody.dealers : dealers;
    dealerReviews = Array.isArray(responseBody.dealerReviews) ? responseBody.dealerReviews : dealerReviews;
    systemMessages = Array.isArray(responseBody.systemMessages) ? responseBody.systemMessages : systemMessages;
    systemLeads = Array.isArray(responseBody.systemLeads) ? responseBody.systemLeads : systemLeads;
    enterpriseLeads = Array.isArray(responseBody.enterpriseLeads) ? responseBody.enterpriseLeads : enterpriseLeads;
    agentAccounts = Array.isArray(responseBody.agentAccounts) ? responseBody.agentAccounts : agentAccounts;

    localStorage.setItem(storageKeys.vehicles, JSON.stringify(vehicles));
    localStorage.setItem(storageKeys.dealers, JSON.stringify(dealers));
    localStorage.setItem(storageKeys.dealerReviews, JSON.stringify(dealerReviews));
    localStorage.setItem(storageKeys.systemMessages, JSON.stringify(systemMessages));
    localStorage.setItem(storageKeys.systemLeads, JSON.stringify(systemLeads));
    localStorage.setItem(storageKeys.enterpriseLeads, JSON.stringify(enterpriseLeads));
    localStorage.setItem(storageKeys.agentAccounts, JSON.stringify(agentAccounts));

    syncDealersFromAccounts();
    clearLegacyAgentState();
    if (
      agentSession &&
      !agentAccounts.some((account) => account.dealerId === agentSession.dealerId && account.email === agentSession.email)
    ) {
      agentSession = null;
      localStorage.removeItem("bcarAgentSession");
    }

    syncAuthUI();
    if (agentSession) {
      renderAgentDashboard();
    }
  } catch (error) {
    console.warn("Failed to load database state, continuing with local fallback.", error);
  }
}

async function syncCollectionToDatabase(collectionName, records) {
  if (!API_BASE_URL) {
    return;
  }

  const response = await fetch(apiCollectionEndpoint(collectionName), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ records }),
  });

  if (!response.ok) {
    const responseBody = await readApiResponse(response);
    throw new Error(responseBody.error || `Failed to sync ${collectionName}`);
  }
}

function scheduleCollectionSync(collectionName, records) {
  void syncCollectionToDatabase(collectionName, records).catch((error) => {
    console.error(`Failed to sync ${collectionName} to the database.`, error);
  });
}

async function fetchVehicleMatches(preferences) {
  if (!API_BASE_URL) {
    return findMatches(preferences);
  }

  try {
    const response = await fetch(API_SEARCH_VEHICLES_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ preferences }),
    });
    const responseBody = await readApiResponse(response);
    if (!response.ok) {
      throw new Error(responseBody.error || `Search request failed (${response.status})`);
    }

    return Array.isArray(responseBody.matches) ? responseBody.matches : [];
  } catch (error) {
    console.warn("Falling back to client-side matching.", error);
    return findMatches(preferences);
  }
}

function syncAgentDescriptionCounter() {
  if (!agentVehicleDescription || !agentDescriptionCounter) {
    return;
  }

  agentDescriptionCounter.textContent = `${agentVehicleDescription.value.length} / 400`;
}

function renderAgentImagePreview(files) {
  if (!agentImagePreview) {
    return;
  }

  agentImagePreview.innerHTML = "";
  files.forEach((file) => {
    const item = document.createElement("div");
    item.className = "image-preview-item";
    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = file.name;
    item.appendChild(image);
    agentImagePreview.appendChild(item);
  });
}

function handleAgentImagesPreview() {
  const files = Array.from(agentVehicleImagesInput?.files || []).slice(0, MAX_AGENT_IMAGES);
  renderAgentImagePreview(files);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

async function collectAgentVehicleImages() {
  const files = Array.from(agentVehicleImagesInput?.files || []);

  if (files.length > MAX_AGENT_IMAGES) {
    window.alert(`אפשר להעלות עד ${MAX_AGENT_IMAGES} תמונות לכל רכב.`);
    return null;
  }

  const oversizedFile = files.find((file) => file.size > MAX_AGENT_IMAGE_SIZE_BYTES);
  if (oversizedFile) {
    window.alert(`התמונה ${oversizedFile.name} גדולה מדי. יש להעלות קבצים עד 1.5MB לכל תמונה.`);
    return null;
  }

  return Promise.all(files.map((file) => readFileAsDataUrl(file)));
}

document.querySelector("#landing-start-btn").addEventListener("click", goToRoleChoice);
document.querySelector("#start-header-btn").addEventListener("click", goToRoleChoice);
document.querySelector("#choose-buyer-btn").addEventListener("click", () => {
  selectedRole = "buyer";
  goToAuth();
});
document.querySelector("#choose-seller-btn").addEventListener("click", () => {
  selectedRole = "seller";
  goToSellerType();
});
document.querySelector("#choose-private-seller-btn").addEventListener("click", goToPrivateSellerAuth);
document.querySelector("#choose-agent-seller-btn").addEventListener("click", goToAgentAuth);
document.querySelector("#choose-enterprise-seller-btn").addEventListener("click", () => showScreen("enterpriseInfo"));
document.querySelector("#back-role-btn").addEventListener("click", () => showScreen("landing"));
document.querySelector("#back-seller-type-btn").addEventListener("click", () => showScreen("role"));
document.querySelector("#back-private-seller-btn").addEventListener("click", () => showScreen("sellerType"));
document.querySelector("#back-to-landing-btn").addEventListener("click", () => showScreen("landing"));
document.querySelector("#back-agent-auth-btn").addEventListener("click", () => showScreen("sellerType"));
document.querySelector("#back-enterprise-info-btn").addEventListener("click", () => showScreen("sellerType"));
document.querySelector("#back-verification-btn").addEventListener("click", backFromVerification);
document.querySelector("#back-agent-register-btn").addEventListener("click", () => showScreen("agentAuth"));
document.querySelector("#back-agent-login-btn").addEventListener("click", () => showScreen("agentAuth"));
authContinueBtn.addEventListener("click", startQuizFlow);
document.querySelector("#restart-btn").addEventListener("click", resetQuiz);
backBtn.addEventListener("click", goBackQuestion);
questionForm.addEventListener("submit", handleQuestionSubmit);
document.querySelector("#agent-register-btn").addEventListener("click", () => {
  syncPlanUI();
  showScreen("agentRegister");
});
document.querySelector("#agent-login-btn").addEventListener("click", () => showScreen("agentLogin"));
plansGrid.addEventListener("click", handlePlanSelection);
agentVehicleForm.addEventListener("submit", handleAgentVehicleSubmit);
agentRegisterForm.addEventListener("submit", handleAgentRegisterSubmit);
agentLoginForm.addEventListener("submit", handleAgentLoginSubmit);
buyerAuthForm?.addEventListener("submit", handleBuyerAuthSubmit);
privateSellerForm?.addEventListener("submit", handlePrivateSellerSubmit);
enterpriseLeadForm?.addEventListener("submit", handleEnterpriseLeadSubmit);
sendVerificationCodeBtn?.addEventListener("click", sendVerificationCode);
confirmVerificationBtn?.addEventListener("click", confirmVerificationCode);
verificationCodeInput?.addEventListener("input", () => {
  verificationCodeInput.value = verificationCodeInput.value.replace(/\D/g, "").slice(0, VERIFICATION_CODE_LENGTH);
});
agentVehicleDescription?.addEventListener("input", syncAgentDescriptionCounter);
agentVehicleImagesInput?.addEventListener("change", handleAgentImagesPreview);
sellerProfileCloseBtn?.addEventListener("click", closeSellerProfile);
sellerReviewForm?.addEventListener("submit", handleSellerReviewSubmit);
sellerProfileModal?.addEventListener("click", (event) => {
  if (event.target === sellerProfileModal) {
    closeSellerProfile();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !sellerProfileModal?.classList.contains("hidden")) {
    closeSellerProfile();
  }
});

syncDealersFromAccounts();
clearLegacyAgentState();
if (
  agentSession &&
  !agentAccounts.some((account) => account.dealerId === agentSession.dealerId && account.email === agentSession.email)
) {
  agentSession = null;
  localStorage.removeItem("bcarAgentSession");
}

syncAuthUI();
syncAgentDescriptionCounter();
showScreen("landing");
void initializePersistentState();

function showScreen(screenName) {
  if (screenName !== "results") {
    closeSellerProfile();
  }

  Object.entries(screens).forEach(([name, element]) => {
    element.classList.toggle("active", name === screenName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToRoleChoice() {
  showScreen("role");
}

function goToSellerType() {
  showScreen("sellerType");
}

function goToPrivateSellerAuth() {
  showScreen("privateSellerAuth");
}

function goToAuth() {
  prefillBuyerAuthForm();
  syncAuthUI();
  showScreen("auth");
}

function goToAgentAuth() {
  syncPlanUI();
  showScreen("agentAuth");
}

function syncAuthUI() {
  if (!user) {
    userChip.classList.add("hidden");
    authContinueBtn.classList.add("hidden");
    return;
  }

  userChip.textContent = `${user.name} | ${user.email}`;
  userChip.classList.remove("hidden");
  authContinueBtn.classList.add("hidden");
}

function prefillBuyerAuthForm() {
  if (!buyerAuthForm || !user) {
    return;
  }

  const fullNameInput = buyerAuthForm.querySelector('input[name="fullName"]');
  const emailInput = buyerAuthForm.querySelector('input[name="email"]');
  const phoneInput = buyerAuthForm.querySelector('input[name="phone"]');

  if (fullNameInput && !fullNameInput.value) {
    fullNameInput.value = user.name || "";
  }
  if (emailInput && !emailInput.value) {
    emailInput.value = user.email || "";
  }
  if (phoneInput && !phoneInput.value) {
    phoneInput.value = user.phone || "";
  }
}

function startQuizFlow() {
  currentQuestionIndex = 0;
  answers = {};
  renderQuestion();
  showScreen("quiz");
}

function handlePlanSelection(event) {
  const planButton = event.target.closest(".plan-card");
  if (!planButton) {
    return;
  }

  selectedPlan = planButton.dataset.plan;
  syncPlanUI();
}

function syncPlanUI() {
  document.querySelectorAll(".plan-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.plan === selectedPlan);
  });
}

function renderQuestion() {
  const question = questions[currentQuestionIndex];
  questionTitle.textContent = question.title;
  progressCopy.textContent = `שאלה ${currentQuestionIndex + 1} מתוך ${questions.length}`;
  progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;
  nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? "הצג תוצאות" : "המשך";
  backBtn.disabled = currentQuestionIndex === 0;
  questionOptions.innerHTML = "";

  const selectedValue = answers[question.id];

  question.options.forEach((option) => {
    const label = document.createElement("label");
    label.className = "option-card";
    const inputType = question.type === "multi" ? "checkbox" : "radio";
    const isChecked = question.type === "multi"
      ? Array.isArray(selectedValue) && selectedValue.includes(option.value)
      : selectedValue === option.value;
    label.innerHTML = `
      <input type="${inputType}" name="${question.id}" value="${option.value}" ${isChecked ? "checked" : ""} />
      <span>
        <strong>${option.title}</strong>
        <small>${option.description}</small>
      </span>
    `;
    questionOptions.appendChild(label);
  });

  if (question.type === "multi") {
    const multiInputs = questionOptions.querySelectorAll(`input[name="${question.id}"]`);
    multiInputs.forEach((input) => {
      input.addEventListener("change", () => handleMultiSelectChange(question.id, input.value));
    });
  }

  renderAnswerSummary();
}

function renderAnswerSummary() {
  answerSummary.innerHTML = "";
  Object.entries(answers).forEach(([key, value]) => {
    const values = Array.isArray(value) ? value : [value];
    values.forEach((singleValue) => {
      const pill = document.createElement("span");
      pill.className = "summary-pill";
      pill.textContent = answerLabels[key][singleValue];
      answerSummary.appendChild(pill);
    });
  });
}

async function handleQuestionSubmit(event) {
  event.preventDefault();
  const question = questions[currentQuestionIndex];
  if (question.type === "multi") {
    const selectedValues = Array.from(questionForm.querySelectorAll(`input[name="${question.id}"]:checked`)).map(
      (input) => input.value
    );
    if (!selectedValues.length) {
      return;
    }
    answers[question.id] = normalizeMultiAnswer(selectedValues);
  } else {
    const selected = questionForm.querySelector(`input[name="${question.id}"]:checked`);
    if (!selected) {
      return;
    }
    answers[question.id] = selected.value;
  }

  if (currentQuestionIndex === questions.length - 1) {
    await renderResults();
    showScreen("results");
    return;
  }

  currentQuestionIndex += 1;
  renderQuestion();
}

function goBackQuestion() {
  if (currentQuestionIndex === 0) {
    return;
  }

  currentQuestionIndex -= 1;
  renderQuestion();
}

function resetQuiz() {
  currentQuestionIndex = 0;
  answers = {};
  renderQuestion();
  showScreen("quiz");
}

function handleMultiSelectChange(questionId, changedValue) {
  const inputs = Array.from(questionOptions.querySelectorAll(`input[name="${questionId}"]`));
  const anyInput = inputs.find((input) => input.value === "any");

  if (changedValue === "any" && anyInput?.checked) {
    inputs.forEach((input) => {
      if (input.value !== "any") {
        input.checked = false;
      }
    });
    return;
  }

  if (changedValue !== "any" && anyInput) {
    anyInput.checked = false;
  }
}

function normalizeMultiAnswer(values) {
  return values.includes("any") ? ["any"] : values;
}

async function renderResults() {
  const preferences = {
    ...answers,
    budget: Number(answers.budget),
    powertrain: Array.isArray(answers.powertrain) ? answers.powertrain : [answers.powertrain],
    region: Array.isArray(answers.region) ? answers.region : [answers.region],
  };
  const matches = await fetchVehicleMatches(preferences);
  resultsGrid.innerHTML = "";

  if (!matches.length) {
    resultsSummary.textContent = `לא מצאנו כרגע רכבים שעומדים בתקציב של ${preferences.budget.toLocaleString(
      "he-IL"
    )} ש"ח ומתאימים לשאר ההעדפות.`;

    const emptyCard = document.createElement("article");
    emptyCard.className = "vehicle-card";
    emptyCard.innerHTML = `
      <p class="match-chip">אין התאמה כרגע</p>
      <h3 class="vehicle-name">כדאי להרחיב מעט את התקציב או את האזור</h3>
      <p class="vehicle-copy">במערכת הזאת אנחנו מקפידים לא להציג רכב שעולה מעל התקציב שנבחר.</p>
    `;
    resultsGrid.appendChild(emptyCard);
    return;
  }

  resultsSummary.textContent = `מצאנו ${matches.length} רכבים שעומדים בתקציב הקנייה שבחרת, ומתאימים בצורה הטובה ביותר לשימוש, לאופי הרכב, לעלויות האחזקה, להנעה ולאזור שביקשת.`;

  matches.forEach(({ vehicle, dealer, score }) => {
    const card = vehicleCardTemplate.content.cloneNode(true);
    const vehicleMedia = card.querySelector(".vehicle-media");
    const vehicleImage = card.querySelector(".vehicle-image");
    card.querySelector(".match-chip").textContent = `${score}% התאמה`;
    card.querySelector(".vehicle-name").textContent = `${vehicle.make} ${vehicle.model}`;
    card.querySelector(".vehicle-price").textContent = `${vehicle.price.toLocaleString("he-IL")} ש"ח`;
    card.querySelector(".vehicle-meta").textContent = `${vehicle.year} | ${powertrainLabel(vehicle.powertrain)} | ${transmissionLabel(
      vehicle.transmission
    )} | ${vehicleStyleLabel(vehicle.vehicleStyle)} | תחזוקה חודשית משוערת: ${vehicle.monthlyMaintenanceEstimate.toLocaleString(
      "he-IL"
    )} ש"ח`;
    card.querySelector(".vehicle-copy").textContent = `${vehicle.blurb} רמת אחזקה: ${maintenanceLevelLabel(
      vehicle.maintenanceLevel
    )}.`;
    card.querySelector(".dealer-name").textContent = dealer.name;
    card.querySelector(".dealer-meta").textContent = `${dealer.city} | אזור פעילות: ${dealer.area} | ${dealer.phone}`;
    const dealerRatingSummary = getDealerRatingSummary(dealer.id);
    card.querySelector(".dealer-rating-chip").textContent = formatDealerRatingSummary(dealerRatingSummary);
    card.querySelector(".seller-profile-btn").addEventListener("click", () => openSellerProfile(dealer.id));

    if (vehicle.images?.length) {
      vehicleImage.src = vehicle.images[0];
      vehicleImage.alt = `${vehicle.make} ${vehicle.model}`;
      vehicleMedia.classList.remove("hidden");
    }

    const phoneLink = card.querySelector(".phone-btn");
    phoneLink.href = `tel:${dealer.phone.replace(/-/g, "")}`;

    const whatsappLink = card.querySelector(".whatsapp-btn");
    const message = encodeURIComponent(
      `שלום ${dealer.name}, ראיתי התאמה ב-Bcar עבור ${vehicle.make} ${vehicle.model} ואשמח לשמוע פרטים.`
    );
    whatsappLink.href = `https://wa.me/972${dealer.phone.replace(/\D/g, "").slice(1)}?text=${message}`;

    const messageButton = card.querySelector(".message-btn");
    messageButton.addEventListener("click", () => sendSystemMessage(vehicle, dealer));

    const tagsRow = card.querySelector(".tags-row");
    [
      vehicleStyleLabel(vehicle.vehicleStyle),
      priorityLabel(vehicle.priority[0]),
      regionLabels[vehicle.region],
      maintenanceShortLabel(vehicle.maintenanceLevel),
    ].forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      tagsRow.appendChild(span);
    });

    resultsGrid.appendChild(card);
  });
}

function getDealerReviews(dealerId) {
  return dealerReviews
    .filter((review) => review.dealerId === dealerId && Number.isFinite(Number(review.rating)))
    .sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime());
}

function getDealerRatingSummary(dealerId) {
  const reviews = getDealerReviews(dealerId);
  if (!reviews.length) {
    return { average: 0, count: 0 };
  }

  const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
  return {
    average: total / reviews.length,
    count: reviews.length,
  };
}

function formatDealerRatingSummary(summary) {
  if (!summary.count) {
    return "ללא דירוג עדיין";
  }

  return `${summary.average.toFixed(1)} / 5 (${summary.count} ביקורות)`;
}

function openSellerProfile(dealerId) {
  if (!sellerProfileModal) {
    return;
  }
  if (!screens.results?.classList.contains("active")) {
    return;
  }

  activeSellerProfileDealerId = dealerId;
  renderSellerProfile();
  sellerProfileModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
}

function closeSellerProfile() {
  if (!sellerProfileModal) {
    return;
  }

  sellerProfileModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  activeSellerProfileDealerId = null;
}

function renderSellerProfile() {
  if (
    !activeSellerProfileDealerId ||
    !sellerProfileTitle ||
    !sellerProfileMeta ||
    !sellerProfileRatingValue ||
    !sellerProfileRatingCount
  ) {
    return;
  }

  const dealer = dealers.find((entry) => entry.id === activeSellerProfileDealerId);
  if (!dealer) {
    closeSellerProfile();
    return;
  }

  const summary = getDealerRatingSummary(dealer.id);
  sellerProfileTitle.textContent = dealer.name;
  sellerProfileMeta.textContent = `${dealer.city} | אזור פעילות: ${dealer.area} | ${dealer.phone}`;
  sellerProfileRatingValue.textContent = summary.count ? `${summary.average.toFixed(1)} / 5` : "אין דירוג עדיין";
  sellerProfileRatingCount.textContent = summary.count ? `${summary.count} ביקורות` : "עדיין אין ביקורות למוכר הזה";
  renderSellerProfileReviews(dealer.id);

  if (sellerReviewForm) {
    const isBuyer = user?.role === "buyer";
    const submitButton = sellerReviewForm.querySelector('button[type="submit"]');
    const textField = sellerReviewForm.querySelector('textarea[name="reviewText"]');
    const ratingField = sellerReviewForm.querySelector('select[name="rating"]');
    sellerReviewForm.classList.toggle("is-disabled", !isBuyer);
    if (textField) {
      textField.disabled = !isBuyer;
    }
    if (ratingField) {
      ratingField.disabled = !isBuyer;
    }
    if (submitButton) {
      submitButton.disabled = !isBuyer;
      submitButton.textContent = isBuyer ? "הוסף ביקורת ודירוג" : "רק קונה מחובר יכול להוסיף ביקורת";
    }
  }
}

function renderSellerProfileReviews(dealerId) {
  if (!sellerProfileReviews) {
    return;
  }

  const reviews = getDealerReviews(dealerId);
  sellerProfileReviews.innerHTML = "";

  if (!reviews.length) {
    const emptyItem = document.createElement("div");
    emptyItem.className = "seller-review-item is-empty";
    emptyItem.innerHTML = "<strong>אין ביקורות עדיין</strong><p>תהיו הראשונים לדרג את המוכר.</p>";
    sellerProfileReviews.appendChild(emptyItem);
    return;
  }

  reviews.slice(0, 12).forEach((review) => {
    const item = document.createElement("article");
    item.className = "seller-review-item";
    const stars = "★".repeat(Math.max(1, Math.min(5, Number(review.rating) || 0)));
    const header = document.createElement("div");
    header.className = "seller-review-head";

    const title = document.createElement("strong");
    title.textContent = `${review.buyerName || "לקוח"} | ${stars}`;

    const date = document.createElement("span");
    date.textContent = formatReviewDate(review.createdAt);

    const body = document.createElement("p");
    body.textContent = review.text || "";

    header.appendChild(title);
    header.appendChild(date);
    item.appendChild(header);
    item.appendChild(body);
    sellerProfileReviews.appendChild(item);
  });
}

function handleSellerReviewSubmit(event) {
  event.preventDefault();

  if (!activeSellerProfileDealerId) {
    return;
  }

  if (user?.role !== "buyer") {
    window.alert("רק קונה מחובר יכול להוסיף ביקורת.");
    return;
  }

  const formData = new FormData(sellerReviewForm);
  const rating = Number(formData.get("rating"));
  const reviewText = String(formData.get("reviewText") || "").trim();

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    window.alert("יש לבחור דירוג בין 1 ל-5.");
    return;
  }

  if (reviewText.length < MIN_REVIEW_TEXT_LENGTH) {
    window.alert(`הביקורת קצרה מדי. יש לכתוב לפחות ${MIN_REVIEW_TEXT_LENGTH} תווים.`);
    return;
  }

  dealerReviews.unshift({
    id: Date.now(),
    dealerId: activeSellerProfileDealerId,
    buyerName: user.name || "לקוח",
    rating,
    text: reviewText,
    createdAt: new Date().toISOString(),
  });
  saveDealerReviews();
  sellerReviewForm.reset();
  const ratingField = sellerReviewForm.querySelector('select[name="rating"]');
  if (ratingField) {
    ratingField.value = "5";
  }

  if (agentSession?.dealerId === activeSellerProfileDealerId) {
    renderAgentDashboard();
  }

  renderSellerProfile();
  void renderResults();
  window.alert("הביקורת נשמרה בהצלחה.");
}

function formatReviewDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("he-IL");
}

function findMatches(preferences) {
  const budgetSafeVehicles = vehicles.filter((vehicle) => vehicle.price <= preferences.budget);
  const styleFilteredVehicles = filterVehiclesByStyle(budgetSafeVehicles, preferences.vehicleStyle);

  return styleFilteredVehicles
    .map((vehicle) => {
      const dealer = dealers.find((entry) => entry.id === vehicle.dealerId);
      return {
        vehicle,
        dealer,
        score: scoreVehicle(vehicle, preferences, dealer),
      };
    })
    .sort((first, second) => second.score - first.score)
    .slice(0, 5);
}

function filterVehiclesByStyle(candidateVehicles, requestedStyle) {
  const exactStyleMatches = candidateVehicles.filter((vehicle) => vehicle.vehicleStyle === requestedStyle);
  if (exactStyleMatches.length) {
    return exactStyleMatches;
  }

  const compatibleStyles = vehicleStyleCompatibility[requestedStyle] || [requestedStyle];
  const compatibleMatches = candidateVehicles.filter((vehicle) => compatibleStyles.includes(vehicle.vehicleStyle));
  return compatibleMatches;
}

function scoreVehicle(vehicle, preferences, dealer) {
  let score = 32;

  if (vehicle.useCase.includes(preferences.useCase)) {
    score += 22;
  }

  if (vehicleStyleCompatibility[preferences.vehicleStyle]?.includes(vehicle.vehicleStyle)) {
    score += vehicle.vehicleStyle === preferences.vehicleStyle ? 16 : 10;
  } else {
    score -= 26;
  }

  if (matchesPowertrain(vehicle, preferences.powertrain)) {
    score += preferences.powertrain.includes("any") ? 8 : 12;
  }

  if (preferences.transmission === "any") {
    score += 6;
  } else if (vehicle.transmission === preferences.transmission) {
    score += 12;
  }

  if (vehicle.priority.includes(preferences.priority)) {
    score += 10;
  }

  if (matchesMaintenanceBudget(vehicle, preferences.maintenanceBudget)) {
    score += 18;
  } else if (preferences.maintenanceBudget === "flexible") {
    score += 8;
  } else {
    score -= 10;
  }

  if (matchesRegion(vehicle, preferences.region)) {
    score += preferences.region.includes("any") ? 7 : 10;
  } else if (isNearbySelectedRegion(vehicle.region, preferences.region)) {
    score += 5;
  }

  const budgetHeadroom = preferences.budget - vehicle.price;
  if (budgetHeadroom > 0) {
    score += Math.min(10, Math.round(budgetHeadroom / 10000));
  }

  if (preferences.priority === "space" && (vehicle.vehicleStyle === "large" || vehicle.vehicleStyle === "4x4")) {
    score += 6;
  }

  if (preferences.useCase === "work" && vehicle.monthlyMaintenanceEstimate <= maintenanceBudgetCap(preferences.maintenanceBudget)) {
    score += 4;
  }

  score += getDealerPriorityBoost(dealer?.id);

  return Math.max(1, Math.min(99, Math.round(score)));
}

function getDealerPriorityBoost(dealerId) {
  if (!dealerId) {
    return 0;
  }

  if (agentSession?.dealerId === dealerId) {
    return planCatalog[agentSession.plan]?.priorityBoost || 0;
  }

  return 0;
}

function isNearbyRegion(vehicleRegion, selectedRegion) {
  const nearbyPairs = [
    ["center", "jerusalem"],
    ["center", "south"],
    ["center", "north"],
  ];

  return nearbyPairs.some(
    ([first, second]) =>
      (vehicleRegion === first && selectedRegion === second) ||
      (vehicleRegion === second && selectedRegion === first)
  );
}

function isNearbySelectedRegion(vehicleRegion, selectedRegions) {
  return selectedRegions.some((selectedRegion) => selectedRegion !== "any" && isNearbyRegion(vehicleRegion, selectedRegion));
}

function matchesPowertrain(vehicle, selectedPowertrains) {
  return selectedPowertrains.includes("any") || selectedPowertrains.includes(vehicle.powertrain);
}

function matchesRegion(vehicle, selectedRegions) {
  return selectedRegions.includes("any") || selectedRegions.includes(vehicle.region);
}

function powertrainLabel(value) {
  return {
    petrol: "בנזין",
    hybrid: "היברידי",
    electric: "חשמלי",
    diesel: "דיזל",
  }[value];
}

function transmissionLabel(value) {
  return {
    automatic: "אוטומט",
    manual: "ידני",
  }[value];
}

function sizeLabel(value) {
  return {
    small: "קטן",
    compact: "קומפקטי",
    family: "משפחתי",
    suv: "SUV",
  }[value];
}

function vehicleStyleLabel(value) {
  return {
    small: "קטן",
    medium: "בינוני",
    large: "גדול",
    "4x4": "4X4 / ג'יפ",
  }[value];
}

function maintenanceLevelLabel(value) {
  return {
    low: "נמוכה",
    medium: "בינונית",
    high: "גבוהה",
  }[value];
}

function maintenanceShortLabel(value) {
  return {
    low: "תחזוקה נמוכה",
    medium: "תחזוקה בינונית",
    high: "תחזוקה גבוהה",
  }[value];
}

function maintenanceBudgetCap(value) {
  return {
    low: 1400,
    medium: 2200,
    high: 3200,
    flexible: Number.POSITIVE_INFINITY,
  }[value];
}

function matchesMaintenanceBudget(vehicle, maintenanceBudget) {
  return vehicle.monthlyMaintenanceEstimate <= maintenanceBudgetCap(maintenanceBudget);
}

function enrichVehicle(vehicle) {
  const vehicleStyle = inferVehicleStyle(vehicle);
  const monthlyMaintenanceEstimate = estimateMonthlyMaintenance(vehicle, vehicleStyle);
  const transmission = vehicle.transmission || inferTransmission(vehicle);

  return {
    ...vehicle,
    transmission,
    vehicleStyle,
    monthlyMaintenanceEstimate,
    maintenanceLevel: monthlyMaintenanceEstimate <= 1400 ? "low" : monthlyMaintenanceEstimate <= 2200 ? "medium" : "high",
  };
}

function inferTransmission(vehicle) {
  const likelyManualModels = ["Spark", "Space Star", "C3", "Sandero", "Clio", "Picanto", "i10", "Micra", "Fiesta"];
  if (likelyManualModels.includes(vehicle.model) && vehicle.price <= 70000) {
    return "manual";
  }

  return "automatic";
}

function sendSystemMessage(vehicle, dealer) {
  const messageText = window.prompt(`כתוב הודעה ל-${dealer.name} לגבי ${vehicle.make} ${vehicle.model}`);
  if (!messageText) {
    return;
  }

  const message = {
    id: Date.now(),
    dealerId: dealer.id,
    vehicleId: vehicle.id,
    from: user?.name || "לקוח חדש",
    subject: `${vehicle.make} ${vehicle.model}`,
    body: messageText,
    createdAt: new Date().toISOString(),
  };

  systemMessages.unshift(message);
  systemLeads.unshift({
    id: Date.now() + 1,
    dealerId: dealer.id,
    buyerName: user?.name || "לקוח חדש",
    vehicleName: `${vehicle.make} ${vehicle.model}`,
    createdAt: new Date().toISOString(),
  });
  saveSystemMessages();
  saveSystemLeads();

  if (agentSession?.dealerId === dealer.id) {
    renderAgentDashboard();
  }

  window.alert("ההודעה נשלחה למוכר בתוך המערכת.");
}

function renderAgentDashboard() {
  if (!agentSession) {
    return;
  }

  const accountType = normalizeAccountType(agentSession);
  const isPrivateSeller = accountType === "privateSeller";
  const plan = planCatalog[agentSession.plan] || planCatalog.starter;
  const dealerVehicles = vehicles.filter((vehicle) => vehicle.dealerId === agentSession.dealerId);
  const dealerLeads = systemLeads.filter((lead) => lead.dealerId === agentSession.dealerId);
  const dealerMessages = systemMessages.filter((message) => message.dealerId === agentSession.dealerId);

  if (isPrivateSeller) {
    agentDashboardTitle.textContent = `דשבורד מוכר פרטי | ${agentSession.contactName}`;
    agentPlanCopy.textContent = `חשבון פרטי פעיל | עד ${plan.vehicleLimit} רכבים פעילים | העלאה עצמאית וניהול מהיר מהממשק`;
    statDay.textContent = Math.max(1, dealerVehicles.length);
    statWeek.textContent = Math.max(4, dealerVehicles.length * 2);
    statMonth.textContent = Math.max(12, dealerVehicles.length * 4);
  } else {
    agentDashboardTitle.textContent = `דשבורד | ${agentSession.dealerName}`;
    agentPlanCopy.textContent = `מסלול פעיל: ${plan.name} | ${plan.price} ש"ח לחודש | עד ${plan.vehicleLimit} רכבים | קדימות +${plan.priorityBoost}`;
    statDay.textContent = Math.max(3, Math.round(dealerVehicles.length * (1.5 + plan.priorityBoost / 10)));
    statWeek.textContent = Math.max(18, Math.round(dealerVehicles.length * (5 + plan.priorityBoost / 5)));
    statMonth.textContent = Math.max(72, Math.round(dealerVehicles.length * (12 + plan.priorityBoost / 3)));
  }

  renderAgentVehicles(dealerVehicles, plan, isPrivateSeller);
  renderAgentLeads(dealerLeads);
  renderAgentMessages(dealerMessages);
  renderAgentReviews(agentSession.dealerId);
}

function backFromVerification() {
  if (!pendingVerification) {
    showScreen("sellerType");
    return;
  }

  const sourceScreen = pendingVerification.sourceScreen || "sellerType";
  pendingVerification = null;
  if (verificationCodeInput) {
    verificationCodeInput.value = "";
  }
  if (verificationTarget) {
    verificationTarget.classList.add("hidden");
    verificationTarget.textContent = "";
  }
  setVerificationStatus("", "info");
  showScreen(sourceScreen);
}

function startIdentityVerification({ sourceScreen, flow, title, copy, email, phone, onSuccess }) {
  pendingVerification = {
    sourceScreen,
    flow,
    email,
    phone,
    otpRequestId: "",
    onSuccess,
  };

  if (verificationTitle) {
    verificationTitle.textContent = title;
  }
  if (verificationCopy) {
    verificationCopy.textContent = copy;
  }
  if (verificationCodeInput) {
    verificationCodeInput.value = "";
  }
  if (verificationTarget) {
    const hasEmail = Boolean(pendingVerification.email);
    verificationTarget.classList.toggle("hidden", !hasEmail);
    verificationTarget.textContent = hasEmail
      ? "הקוד יישלח אל: " + maskEmailTarget(pendingVerification.email)
      : "";
  }

  setVerificationStatus("לחצו על 'שלח קוד אימות' כדי לקבל קוד למייל.", "info");
  showScreen("identityVerification");
}

async function sendVerificationCode() {
  if (!pendingVerification) {
    return;
  }

  const targetValue = pendingVerification.email;
  if (!targetValue) {
    setVerificationStatus("לא נמצא אימייל תקין לצורך אימות.", "error");
    return;
  }

  const payload = {
    channel: "email",
    flow: pendingVerification.flow,
    email: pendingVerification.email,
  };

  sendVerificationCodeBtn?.setAttribute("disabled", "true");
  setVerificationStatus("שולחים קוד אימות למייל...", "info");

  try {
    const response = await fetch(API_AUTH_SEND_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const responseBody = await readApiResponse(response);
    if (!response.ok) {
      throw new Error(
        responseBody.error ||
          responseBody.details ||
          responseBody.rawText ||
          `לא הצלחנו לשלוח קוד אימות כרגע (שגיאה ${response.status}).`
      );
    }

    pendingVerification.otpRequestId = responseBody.otpId || "";
    setVerificationStatus("קוד האימות נשלח למייל.", "info");
    verificationCodeInput?.focus();
  } catch (error) {
    const message = getApiRequestErrorMessage(error, "אירעה שגיאה בשליחת קוד האימות למייל.");
    setVerificationStatus(message, "error");
  } finally {
    sendVerificationCodeBtn?.removeAttribute("disabled");
  }
}

async function confirmVerificationCode() {
  if (!pendingVerification) {
    return;
  }

  const enteredCode = String(verificationCodeInput?.value || "").trim();
  if (!pendingVerification.otpRequestId) {
    setVerificationStatus("צריך לשלוח קוד אימות לפני שמאשרים.", "error");
    return;
  }

  if (enteredCode.length !== VERIFICATION_CODE_LENGTH) {
    setVerificationStatus("קוד האימות חייב להכיל 6 ספרות.", "error");
    return;
  }

  confirmVerificationBtn?.setAttribute("disabled", "true");
  setVerificationStatus("מאמתים את הקוד...", "info");

  try {
    const response = await fetch(API_AUTH_VERIFY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        otpId: pendingVerification.otpRequestId,
        code: enteredCode,
      }),
    });
    const responseBody = await readApiResponse(response);
    if (!response.ok || !responseBody.verified) {
      throw new Error(responseBody.error || "קוד האימות לא תקין. נסו שוב.");
    }

    setVerificationStatus("האימות הושלם בהצלחה. ממשיכים...", "success");
    completeIdentityVerification();
  } catch (error) {
    const message = getApiRequestErrorMessage(error, "אירעה שגיאה במהלך האימות.");
    setVerificationStatus(message, "error");
  } finally {
    confirmVerificationBtn?.removeAttribute("disabled");
  }
}

function completeIdentityVerification() {
  if (!pendingVerification) {
    return;
  }

  const finalize = pendingVerification.onSuccess;
  pendingVerification = null;
  if (verificationCodeInput) {
    verificationCodeInput.value = "";
  }

  if (typeof finalize === "function") {
    finalize();
  }
}

function setVerificationStatus(message, type = "info") {
  if (!verificationStatus) {
    return;
  }

  verificationStatus.textContent = message;
  verificationStatus.classList.toggle("is-error", type === "error");
  verificationStatus.classList.toggle("is-success", type === "success");
}

async function readApiResponse(response) {
  try {
    return await response.json();
  } catch (error) {
    try {
      const rawText = await response.text();
      return rawText ? { rawText } : {};
    } catch (textError) {
      return {};
    }
  }
}

function getApiRequestErrorMessage(error, fallbackMessage) {
  if (error instanceof TypeError && /Failed to fetch|NetworkError|Load failed/i.test(error.message)) {
    return "לא ניתן להתחבר לשרת האימות. הפעילו npm run dev ופתחו את http://localhost:3000, או ודאו שהשרת רץ על פורט 3000.";
  }

  return error instanceof Error ? error.message : fallbackMessage;
}

function maskEmailTarget(value) {
  const [localPart = "", domain = ""] = String(value).split("@");
  if (!domain || localPart.length < 2) {
    return value;
  }

  return localPart[0] + "***" + localPart.slice(-1) + "@" + domain;
}

function handleBuyerAuthSubmit(event) {
  event.preventDefault();
  if (!buyerAuthForm) {
    return;
  }

  const formData = new FormData(buyerAuthForm);
  const buyerProfile = {
    name: String(formData.get("fullName")).trim(),
    email: String(formData.get("email")).trim().toLowerCase(),
    phone: String(formData.get("phone")).trim(),
  };

  if (!buyerProfile.name || !buyerProfile.email || !buyerProfile.phone) {
    window.alert("יש למלא שם, אימייל ומספר טלפון לפני שממשיכים.");
    return;
  }

  startIdentityVerification({
    sourceScreen: "auth",
    flow: "buyer_auth",
    title: "אימות קונה לפני התחלת התאמה",
    copy: "לפני תחילת השאלון יישלח קוד אימות חד-פעמי למייל.",
    email: buyerProfile.email,
    phone: buyerProfile.phone,
    onSuccess: () => {
      user = {
        ...user,
        name: buyerProfile.name,
        email: buyerProfile.email,
        phone: buyerProfile.phone,
        role: "buyer",
        verifiedAt: new Date().toISOString(),
      };

      localStorage.setItem("bcarUser", JSON.stringify(user));
      syncAuthUI();
      buyerAuthForm.reset();
      startQuizFlow();
    },
  });
}

function handlePrivateSellerSubmit(event) {
  event.preventDefault();
  const formData = new FormData(privateSellerForm);
  const email = String(formData.get("email")).trim().toLowerCase();
  const existingAccount = agentAccounts.find((account) => account.email === email);

  if (existingAccount && normalizeAccountType(existingAccount) !== "privateSeller") {
    window.alert("האימייל הזה כבר משויך לחשבון סוכן רכב. אפשר להשתמש במסלול הסוכן.");
    return;
  }

  const privateAccount = {
    dealerId: existingAccount?.dealerId || (dealers.length ? Math.max(...dealers.map((dealer) => dealer.id)) + 1 : 1),
    dealerName: "מוכר פרטי",
    contactName: String(formData.get("contactName")).trim(),
    email,
    phone: String(formData.get("phone")).trim(),
    city: String(formData.get("city")).trim(),
    area: "כל הארץ",
    plan: "privateSeller",
    accountType: "privateSeller",
  };

  startIdentityVerification({
    sourceScreen: "privateSellerAuth",
    flow: "private_seller",
    title: "אימות כניסה למוכר פרטי",
    copy: "לצורך אבטחת החשבון, נשלח קוד אימות חד-פעמי למייל שלך.",
    email: privateAccount.email,
    phone: privateAccount.phone,
    onSuccess: () => {
      if (existingAccount) {
        Object.assign(existingAccount, privateAccount);
      } else {
        agentAccounts.push(privateAccount);
      }

      saveAgentAccounts();
      syncDealersFromAccounts();
      openAgentSession(privateAccount);
      privateSellerForm.reset();
    },
  });
}

function handleEnterpriseLeadSubmit(event) {
  event.preventDefault();
  const formData = new FormData(enterpriseLeadForm);

  enterpriseLeads.unshift({
    id: Date.now(),
    companyName: String(formData.get("companyName")).trim(),
    contactName: String(formData.get("contactName")).trim(),
    phone: String(formData.get("phone")).trim(),
    email: String(formData.get("email")).trim().toLowerCase(),
    stockSize: String(formData.get("stockSize")).trim(),
    message: String(formData.get("message") || "").trim(),
    createdAt: new Date().toISOString(),
  });

  saveEnterpriseLeads();
  enterpriseLeadForm.reset();
  window.alert("תודה, הפרטים התקבלו. נציג מטעמנו יחזור אליכם בהקדם.");
}

function handleAgentRegisterSubmit(event) {
  event.preventDefault();
  const formData = new FormData(agentRegisterForm);
  const email = String(formData.get("email")).trim().toLowerCase();
  const existingAccount = agentAccounts.find((account) => account.email === email);

  if (existingAccount) {
    const existingAccountType = normalizeAccountType(existingAccount);
    window.alert(
      existingAccountType === "privateSeller"
        ? "האימייל הזה כבר משויך למוכר פרטי. אפשר להיכנס דרך המסלול של אדם פרטי."
        : "כבר קיים סוכן עם האימייל הזה."
    );
    return;
  }

  const dealerId = dealers.length ? Math.max(...dealers.map((dealer) => dealer.id)) + 1 : 1;
  const account = {
    dealerId,
    dealerName: String(formData.get("dealerName")).trim(),
    contactName: String(formData.get("contactName")).trim(),
    email,
    phone: String(formData.get("phone")).trim(),
    city: String(formData.get("city")).trim(),
    area: String(formData.get("area")).trim(),
    plan: selectedPlan,
    accountType: "agent",
  };

  startIdentityVerification({
    sourceScreen: "agentRegister",
    flow: "agent_register",
    title: "אימות הרשמה לסוכן רכב",
    copy: "לפני יצירת החשבון נשלח קוד אימות חד-פעמי למייל שלך.",
    email: account.email,
    phone: account.phone,
    onSuccess: () => {
      agentAccounts.push(account);
      saveAgentAccounts();
      syncDealersFromAccounts();
      openAgentSession(account);
      agentRegisterForm.reset();
    },
  });
}

function handleAgentLoginSubmit(event) {
  event.preventDefault();
  const formData = new FormData(agentLoginForm);
  const email = String(formData.get("email")).trim().toLowerCase();
  const account = agentAccounts.find((entry) => entry.email === email && normalizeAccountType(entry) === "agent");

  if (!account) {
    window.alert("לא נמצא סוכן עם האימייל הזה. קודם יש לבצע הרשמה.");
    return;
  }

  startIdentityVerification({
    sourceScreen: "agentLogin",
    flow: "agent_login",
    title: "אימות כניסה לסוכן רכב",
    copy: "לפני הכניסה נשלח קוד אימות חד-פעמי למייל שלך.",
    email: account.email,
    phone: account.phone,
    onSuccess: () => {
      openAgentSession(account);
      agentLoginForm.reset();
    },
  });
}

function openAgentSession(account) {
  const accountType = normalizeAccountType(account);
  agentSession = {
    dealerId: account.dealerId,
    dealerName: account.dealerName,
    contactName: account.contactName,
    email: account.email,
    phone: account.phone,
    city: account.city || (accountType === "privateSeller" ? "מוכר פרטי" : "דשבורד סוכן"),
    area: account.area || "כל הארץ",
    plan: account.plan || (accountType === "privateSeller" ? "privateSeller" : "starter"),
    accountType,
  };
  localStorage.setItem("bcarAgentSession", JSON.stringify(agentSession));
  renderAgentDashboard();
  showScreen("agentDashboard");
}

function syncDealersFromAccounts() {
  agentAccounts.forEach((account) => {
    const accountType = normalizeAccountType(account);
    const dealerName = accountType === "privateSeller" ? "מוכר פרטי" : account.dealerName;

    const dealerPayload = {
      id: account.dealerId,
      name: `${account.contactName} | ${dealerName}`,
      phone: account.phone,
      area: account.area || "כל הארץ",
      city: account.city || (accountType === "privateSeller" ? "מוכר פרטי" : "דשבורד סוכן"),
    };
    const existingDealer = dealers.find((dealer) => dealer.id === account.dealerId);

    if (existingDealer) {
      Object.assign(existingDealer, dealerPayload);
      return;
    }

    dealers.push(dealerPayload);
  });

  saveDealers();
}

function clearLegacyAgentState() {
  const legacySession =
    agentSession &&
    agentSession.dealerId === 1 &&
    !agentSession.email &&
    !agentSession.contactName;

  if (legacySession) {
    agentSession = null;
    localStorage.removeItem("bcarAgentSession");
  }
}

function normalizeAccountType(account) {
  return account?.accountType || "agent";
}

function renderAgentVehicles(dealerVehicles, plan, isPrivateSeller = false) {
  agentVehiclesList.innerHTML = "";
  const intro = document.createElement("div");
  intro.className = "list-item";
  intro.innerHTML = isPrivateSeller
    ? `<strong>${dealerVehicles.length} מתוך ${plan.vehicleLimit} רכבים פעילים</strong><p>אפשר להעלות ולעדכן רכבים עצמאית עם אותם פרמטרים של מסך ההעלאה הקיים.</p>`
    : `<strong>${dealerVehicles.length} מתוך ${plan.vehicleLimit} רכבים במסלול</strong><p>במסלולים גבוהים יותר אפשר להעלות יותר רכבים ולקבל קדימות הופעה.</p>`;
  agentVehiclesList.appendChild(intro);

  dealerVehicles.forEach((vehicle) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${vehicle.make} ${vehicle.model}</strong>
      <p>${vehicle.price.toLocaleString("he-IL")} ש"ח | ${vehicle.year} | ${powertrainLabel(vehicle.powertrain)} | ${transmissionLabel(vehicle.transmission)}${
      vehicle.images?.length ? ` | ${vehicle.images.length} תמונות` : ""
    }</p>
      <p>${vehicle.blurb}</p>
    `;
    const removeButton = document.createElement("button");
    removeButton.className = "ghost-btn";
    removeButton.type = "button";
    removeButton.textContent = "הסר רכב";
    removeButton.addEventListener("click", () => removeAgentVehicle(vehicle.id));
    item.appendChild(removeButton);
    agentVehiclesList.appendChild(item);
  });
}

function renderAgentLeads(dealerLeads) {
  agentLeadsList.innerHTML = "";
  if (!dealerLeads.length) {
    agentLeadsList.innerHTML = `<div class="list-item"><strong>אין לידים עדיין</strong><p>כשלקוח ישאיר פנייה או ישלח הודעה, היא תופיע כאן.</p></div>`;
    return;
  }

  dealerLeads.forEach((lead) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `<strong>${lead.buyerName}</strong><p>מתעניין ב-${lead.vehicleName}</p>`;
    agentLeadsList.appendChild(item);
  });
}

function renderAgentMessages(dealerMessages) {
  agentMessagesList.innerHTML = "";
  if (!dealerMessages.length) {
    agentMessagesList.innerHTML = `<div class="list-item"><strong>תיבת ההודעות ריקה</strong><p>הודעות מלקוחות למערכת יופיעו כאן.</p></div>`;
    return;
  }

  dealerMessages.forEach((message) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `<strong>${message.from} | ${message.subject}</strong><p>${message.body}</p>`;
    agentMessagesList.appendChild(item);
  });
}

function renderAgentReviews(dealerId) {
  if (!agentReviewsList || !agentRatingSummary) {
    return;
  }

  const summary = getDealerRatingSummary(dealerId);
  const reviews = getDealerReviews(dealerId);

  if (!summary.count) {
    agentRatingSummary.innerHTML = `<strong>אין דירוג עדיין</strong><span>0 ביקורות</span>`;
    agentReviewsList.innerHTML = `<div class="list-item"><strong>עדיין אין ביקורות</strong><p>ברגע שקונים יוסיפו דירוג וביקורת, זה יופיע כאן.</p></div>`;
    return;
  }

  agentRatingSummary.innerHTML = `<strong>${summary.average.toFixed(1)} / 5</strong><span>${summary.count} ביקורות</span>`;
  agentReviewsList.innerHTML = "";

  reviews.slice(0, 8).forEach((review) => {
    const item = document.createElement("div");
    item.className = "list-item seller-dashboard-review";
    const stars = "★".repeat(Math.max(1, Math.min(5, Number(review.rating) || 0)));
    item.innerHTML = `
      <strong>${review.buyerName || "לקוח"} | ${stars}</strong>
      <p>${review.text || ""}</p>
      <span class="seller-review-date">${formatReviewDate(review.createdAt)}</span>
    `;
    agentReviewsList.appendChild(item);
  });
}

async function handleAgentVehicleSubmit(event) {
  event.preventDefault();
  if (!agentSession) {
    return;
  }

  const plan = planCatalog[agentSession.plan] || planCatalog.starter;
  const dealerVehicles = vehicles.filter((vehicle) => vehicle.dealerId === agentSession.dealerId);
  if (dealerVehicles.length >= plan.vehicleLimit) {
    window.alert("הגעת למגבלת הרכבים של המסלול שלך.");
    return;
  }

  const formData = new FormData(agentVehicleForm);
  const description = String(formData.get("description") || "").trim();
  const uploadedImages = await collectAgentVehicleImages();
  if (uploadedImages === null) {
    return;
  }

  const newVehicle = enrichVehicle({
    id: vehicles.length ? Math.max(...vehicles.map((vehicle) => vehicle.id)) + 1 : 1,
    make: formData.get("make"),
    model: formData.get("model"),
    year: Number(formData.get("year")),
    price: Number(formData.get("price")),
    size: formData.get("size"),
    useCase: ["family", "city"],
    powertrain: formData.get("powertrain"),
    transmission: formData.get("transmission"),
    priority: ["comfort", "space"],
    region: formData.get("region"),
    blurb: description || (normalizeAccountType(agentSession) === "privateSeller"
      ? "רכב שהוזן על ידי מוכר פרטי דרך הדשבורד."
      : "רכב שהוזן על ידי הסוכן דרך הדשבורד."),
    images: uploadedImages,
    dealerId: agentSession.dealerId,
  });

  vehicles.unshift(newVehicle);
  saveVehicles();
  agentVehicleForm.reset();
  agentImagePreview.innerHTML = "";
  syncAgentDescriptionCounter();
  renderAgentDashboard();
}

function removeAgentVehicle(vehicleId) {
  vehicles = vehicles.filter((vehicle) => vehicle.id !== vehicleId);
  saveVehicles();
  renderAgentDashboard();
}

function inferVehicleStyle(vehicle) {
  const offRoadModels = ["Duster", "XV", "ASX", "Eclipse Cross", "Trailblazer", "Tiggo 8"];
  if (offRoadModels.includes(vehicle.model)) {
    return "4x4";
  }

  if (vehicle.size === "small") {
    return "small";
  }

  if (vehicle.size === "compact") {
    return "medium";
  }

  if (vehicle.size === "family") {
    return vehicle.price >= 150000 ? "large" : "medium";
  }

  if (vehicle.size === "suv") {
    return vehicle.price >= 160000 ? "4x4" : "large";
  }

  return "medium";
}

function estimateMonthlyMaintenance(vehicle, vehicleStyle) {
  const baseByStyle = {
    small: 950,
    medium: 1250,
    large: 1650,
    "4x4": 2200,
  };

  const powertrainFactor = {
    petrol: 1,
    hybrid: 1.05,
    electric: 0.9,
    diesel: 1.1,
  };

  const makeFactor = makeMaintenanceFactor[vehicle.make] || 1;
  const ageFactor = vehicle.year >= 2023 ? 0.95 : vehicle.year >= 2021 ? 1 : 1.08;
  const yearlyTestFactor = vehicleStyle === "4x4" ? 1.12 : vehicleStyle === "large" ? 1.06 : 1;
  const insuranceFactor = vehicle.price >= 170000 ? 1.2 : vehicle.price >= 120000 ? 1.08 : 1;

  const estimate =
    baseByStyle[vehicleStyle] *
    (powertrainFactor[vehicle.powertrain] || 1) *
    makeFactor *
    ageFactor *
    yearlyTestFactor *
    insuranceFactor;

  return Math.round(estimate / 10) * 10;
}

function priorityLabel(value) {
  return {
    price: "מחיר",
    economy: "חיסכון",
    space: "מרחב",
    comfort: "נוחות",
  }[value];
}
