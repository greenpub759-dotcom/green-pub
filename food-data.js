/* Food catalog extension: append items using the shared catalog contract. */
window.GreenPubCatalog.extensions.push({
  owner: "food",
  items: [
    { id: "piadina-01", category: "piadine", name: { it: "01 Speck e funghi", en: "01 Speck and mushroom" }, price: 4.00, details: { it: "Speck, funghi, rucola, scaglie", en: "Speck, mushrooms, rocket, shavings" } },
    { id: "piadina-02", category: "piadine", name: { it: "02 Salmone e rucola", en: "02 Smoked salmon and rocket" }, price: 5.00, frozen: true, details: { it: "Salmone affumicato, rucola, scaglie", en: "Smoked salmon, rocket, shavings" } },
    { id: "piadina-03", category: "piadine", name: { it: "03 Mozzarella e melanzane", en: "03 Mozzarella and aubergine" }, price: 4.00, details: { it: "Pomodoro, mozzarella, melanzane grigliate, uovo, scaglie", en: "Tomato, mozzarella, grilled aubergine, egg, shavings" } },
    { id: "piadina-04", category: "piadine", name: { it: "04 Prosciutto crudo e emmenthal", en: "04 Cured ham and Emmental" }, price: 4.00, details: { it: "Prosciutto crudo, emmenthal, pomodoro, mais", en: "Cured ham, Emmental, tomato, sweetcorn" } },
    { id: "piadina-05", category: "piadine", name: { it: "05 Tonno, uovo e prosciutto", en: "05 Tuna, egg and ham" }, price: 4.00, details: { it: "Uovo, tonno, prosciutto cotto, maionese, lattuga", en: "Egg, tuna, cooked ham, mayonnaise, lettuce" } },
    { id: "piadina-06", category: "piadine", name: { it: "06 Salsiccia e salsa barbecue", en: "06 Sausage and barbecue sauce" }, price: 5.00, details: { it: "Salsiccia, lattuga, cipolla, salsa barbecue", en: "Sausage, lettuce, onion, barbecue sauce" } },
    { id: "piadina-07", category: "piadine", name: { it: "07 Pollo panato e salsa tartara", en: "07 Breaded chicken and tartare sauce" }, price: 5.00, details: { it: "Petto di pollo panato, lattuga, pomodoro, salsa tartara", en: "Breaded chicken breast, lettuce, tomato, tartare sauce" } },

    { id: "piatti-unici-01", category: "piatti-unici", name: { it: "01 Pollo panato con mozzarella", en: "01 Breaded chicken with mozzarella" }, price: 6.00, frozen: true, details: { it: "Petto di pollo panato, mozzarella, lattuga, pomodoro", en: "Breaded chicken breast, mozzarella, lettuce, tomato" } },
    { id: "piatti-unici-02", category: "piatti-unici", name: { it: "02 Salsiccia e pollo con patate", en: "02 Sausage and chicken with fries" }, price: 6.50, frozen: true, details: { it: "Salsiccia, petto di pollo panato, pomodoro, lattuga, patate fritte", en: "Sausage, breaded chicken breast, tomato, lettuce, fried potatoes" } },
    { id: "piatti-unici-03", category: "piatti-unici", name: { it: "03 Hamburger, salsiccia e würstel", en: "03 Hamburger, sausage and frankfurter" }, price: 6.50, frozen: true, details: { it: "Hamburger, salsiccia, würstel, patate fritte", en: "Hamburger, sausage, frankfurter, fried potatoes" } },

    { id: "insalata-01", category: "insalate", name: { it: "01 Al tonno", en: "01 Tuna" }, price: 5.00, frozen: true, details: { it: "Tonno, pomodoro, uovo, maionese", en: "Tuna, tomato, egg, mayonnaise" } },
    { id: "insalata-02", category: "insalate", name: { it: "02 Allo speck", en: "02 Speck" }, price: 5.00, details: { it: "Speck, lattuga, carote, mais, uovo, senape", en: "Speck, lettuce, carrots, sweetcorn, egg, mustard" } },
    { id: "insalata-03", category: "insalate", name: { it: "03 Rucola", en: "03 Rocket" }, price: 5.00, details: { it: "Rucola, scaglie di grana, limone, bresaola, olio, sale, pepe", en: "Rocket, Grana cheese shavings, lemon, bresaola, oil, salt, pepper" } },
    { id: "insalata-04", category: "insalate", name: { it: "04 Ortolana", en: "04 Vegetable" }, price: 5.00, details: { it: "Funghi, mozzarella, carote, melanzane grigliate, pomodorino ciliegino", en: "Mushrooms, mozzarella, carrots, grilled aubergine, cherry tomatoes" } },
    { id: "insalata-05", category: "insalate", name: { it: "05 Caprese", en: "05 Caprese" }, price: 4.00, details: { it: "Pomodoro, mozzarella, olio, sale, origano", en: "Tomato, mozzarella, oil, salt, oregano" } },

    { id: "stuzzichini-patate-piccole", category: "stuzzichini", name: { it: "Patate fritte (piccole)", en: "French fries (small)" }, price: 3.50, frozen: true, details: { it: "Porzione piccola", en: "Small portion" } },
    { id: "stuzzichini-patate-grandi", category: "stuzzichini", name: { it: "Patate fritte (grandi)", en: "French fries (large)" }, price: 7.00, frozen: true, details: { it: "Porzione grande", en: "Large portion" } },
    { id: "stuzzichini-fritto-misto-piccolo", category: "stuzzichini", name: { it: "Fritto misto piccolo", en: "Small mixed fry" }, price: 3.50, frozen: true, details: { it: "Crocchette di patate, mozzarelle, panelle", en: "Potato croquettes, mozzarella, panelle" } },
    { id: "stuzzichini-fritto-misto-grande", category: "stuzzichini", name: { it: "Fritto misto grande", en: "Large mixed fry" }, price: 7.00, frozen: true, details: { it: "Crocchette di patate, mozzarelline, patate", en: "Potato croquettes, mozzarella bites, potatoes" } },
    { id: "stuzzichini-toast-1", category: "stuzzichini", name: { it: "Toast 1", en: "Toast 1" }, price: 2.00, details: { it: "Prosciutto cotto, sottiletta", en: "Cooked ham, cheese slice" } },
    { id: "stuzzichini-toast-2", category: "stuzzichini", name: { it: "Toast 2", en: "Toast 2" }, price: 2.00, details: { it: "Salame piccante, sottiletta", en: "Spicy salami, cheese slice" } },
    { id: "stuzzichini-nuggets-piccoli", category: "stuzzichini", name: { it: "Nuggets (piccoli)", en: "Nuggets (small)" }, price: 3.00, frozen: true, details: { it: "Porzione piccola", en: "Small portion" } },
    { id: "stuzzichini-nuggets-grandi", category: "stuzzichini", name: { it: "Nuggets (grandi)", en: "Nuggets (large)" }, price: 6.00, frozen: true, details: { it: "Porzione grande", en: "Large portion" } },

    { id: "tagliere-apericena", category: "apericena", name: { it: "Tagliere apericena", en: "Aperitivo platter" }, price: 8.00, frozen: true }
  ]
});
