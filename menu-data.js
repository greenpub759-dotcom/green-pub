/* Shared catalog contract: names, details and choice labels use { it, en } pairs.
   This file owns the Panini catalog and the canonical list of menu sections.
   Later food, beverage and cocktail modules append items to their owner extension.
   Each item has a stable id, category id, localized name, numeric base price, and optional
   localized details, badges and choices. Choices have a stable id, localized label,
   optional localized note, options [{ id, label: { it, en }, price? }], and priceMode:
   "informational" or "replace". A replacement option price becomes the item's final price.
*/
window.GreenPubCatalog = {
  categories: [
    { id: "panini", name: { it: "Panini", en: "Sandwiches" }, available: true },
    { id: "piadine", name: { it: "Piadine", en: "Flatbread wraps" } },
    { id: "piatti-unici", name: { it: "Piatti unici", en: "Main dishes" } },
    { id: "insalate", name: { it: "Insalate", en: "Salads" } },
    { id: "stuzzichini", name: { it: "Stuzzichini", en: "Snacks" } },
    { id: "apericena", name: { it: "Apericena", en: "Aperitivo platters" } },
    { id: "cocktail", name: { it: "Cocktail", en: "Cocktails" } },
    { id: "birre", name: { it: "Birre", en: "Beer" } },
    { id: "soft-drink", name: { it: "Soft drink", en: "Soft drinks" } },
    { id: "rum", name: { it: "Rum", en: "Rum" } },
    { id: "whiskey", name: { it: "Whiskey", en: "Whiskey" } },
    { id: "caffetteria", name: { it: "Caffetteria", en: "Coffee" } }
  ],
  extensions: [],
  items: [
    { id: "green", category: "panini", name: { it: "01 Green", en: "01 Green" }, price: 3.50, allergens: { it: "Glutine, latte", en: "Gluten, milk" }, details: { it: "Speck, crema di carciofi, funghi, fontina", en: "Speck, artichoke cream, mushrooms, Fontina cheese" } },
    { id: "red", category: "panini", name: { it: "02 Red", en: "02 Red" }, price: 4.00, allergens: { it: "Glutine", en: "Gluten" }, details: { it: "Salsiccia, lattuga, salsa piccante, pomodoro", en: "Sausage, lettuce, spicy sauce, tomato" } },
    { id: "blue", category: "panini", name: { it: "03 Blue", en: "03 Blue" }, price: 4.00, allergens: { it: "Glutine, latte", en: "Gluten, milk" }, details: { it: "Bresaola, scaglie di grana, rucola", en: "Bresaola, Grana cheese shavings, rocket" } },
    { id: "azure", category: "panini", name: { it: "04 Azure", en: "04 Azure" }, price: 3.50, spicy: true, allergens: { it: "Glutine, latte, pesce", en: "Gluten, milk, fish" }, details: { it: "Salame piccante, fontina, tonno, paté d’olive, tabasco", en: "Spicy salami, Fontina cheese, tuna, olive pâté, Tabasco" } },
    { id: "orange", category: "panini", name: { it: "05 Orange", en: "05 Orange" }, price: 3.50, allergens: { it: "Glutine, uova, pesce", en: "Gluten, egg, fish" }, details: { it: "Uovo, lattuga, pomodoro, salsa tonnata", en: "Egg, lettuce, tomato, tuna sauce" } },
    { id: "hot-dog", category: "panini", name: { it: "06 Hot Dog", en: "06 Hot Dog" }, price: 3.00, frozen: true, allergens: { it: "Glutine", en: "Gluten" }, details: { it: "Wurstel, patate", en: "Frankfurter, potatoes" } },
    { id: "fantasy", category: "panini", name: { it: "07 Fantasy", en: "07 Fantasy" }, price: 4.00, frozen: true, allergens: { it: "Glutine, uova, latte", en: "Gluten, egg, milk" }, details: { it: "Wurstel, uovo, prosciutto cotto, fontina, patate", en: "Frankfurter, egg, cooked ham, Fontina cheese, potatoes" } },
    { id: "petto-di-pollo", category: "panini", name: { it: "08 Petto di pollo", en: "08 Chicken breast" }, price: 4.00, frozen: true, allergens: { it: "Glutine, uova, latte", en: "Gluten, egg, milk" }, details: { it: "Petto di pollo panato, lattuga, pomodoro, uovo, mozzarella", en: "Breaded chicken breast, lettuce, tomato, egg, mozzarella" } },
    { id: "hamburger", category: "panini", name: { it: "09 Hamburger", en: "09 Hamburger" }, price: 4.50, allergens: { it: "Glutine, latte", en: "Gluten, milk" }, details: { it: "Hamburger, pomodoro, sottiletta, lattuga", en: "Hamburger patty, tomato, cheese slice, lettuce" } },
    { id: "hamburger-patate", category: "panini", name: { it: "10 Hamburger e patate", en: "10 Hamburger and potatoes" }, price: 4.00, frozen: true, allergens: { it: "Glutine, latte", en: "Gluten, milk" } },
    { id: "doppio-hamburger", category: "panini", name: { it: "11 Doppio Hamburger", en: "11 Double Hamburger" }, price: 6.00, allergens: { it: "Glutine, latte", en: "Gluten, milk" }, details: { it: "2 hamburger, pomodoro, lattuga, sottiletta", en: "2 hamburger patties, tomato, lettuce, cheese slice" } },
    { id: "green-grey", category: "panini", name: { it: "12 Green Grey", en: "12 Green Grey" }, price: 3.50, spicy: true, allergens: { it: "Glutine, latte, uova", en: "Gluten, milk, egg" }, details: { it: "Salame piccante, lattuga, sottiletta, maionese", en: "Spicy salami, lettuce, cheese slice, mayonnaise" } },
    { id: "panino-patate", category: "panini", name: { it: "13 Panino e patate", en: "13 Sandwich and potatoes" }, price: 3.00, frozen: true, allergens: { it: "Glutine", en: "Gluten" } },
    { id: "panino-panelle", category: "panini", name: { it: "14 Panino e panelle", en: "14 Panelle sandwich" }, price: 2.50, frozen: true, allergens: { it: "Glutine", en: "Gluten" } },
    { id: "hamburger-speciale", category: "panini", name: { it: "15 Hamburger Speciale", en: "15 Hamburger Speciale" }, price: 8.00, frozen: true, allergens: { it: "Glutine, latte", en: "Gluten, milk" }, details: { it: "Cheddar, pomodoro, lattuga, bacon, cipolla, patate (contorno)", en: "Cheddar, tomato, lettuce, bacon, onion, potatoes (side)" }, choices: { id: "meat", priceMode: "informational", label: { it: "Scegli la carne (scelta consultativa)", en: "Choose your meat (for information only)" }, options: [{ id: "angus", label: { it: "Angus", en: "Angus" } }, { id: "cervo", label: { it: "Cervo", en: "Venison" } }, { id: "scottona", label: { it: "Scottona", en: "Young beef" } }, { id: "bufalo", label: { it: "Bufalo", en: "Buffalo" } }], note: { it: "La scelta non modifica il prezzo e non invia un ordine.", en: "Your choice does not change the price or place an order." } } }
  ]
};
