/* Cocktail catalog extension: append items using the shared catalog/choice contract. */
const ginChoice = {
  id: "gin",
  label: { it: "Scegli il gin", en: "Choose a gin" },
  priceMode: "replace",
  note: {
    it: "La scelta è consultativa e non invia un ordine.",
    en: "This choice is for information only and does not place an order."
  },
  options: [
    { id: "malfy", label: { it: "Malfy", en: "Malfy" }, price: 7.50 },
    { id: "malfy-limone", label: { it: "Malfy Limone", en: "Malfy Limone" }, price: 7.50 },
    { id: "malfy-pompelmo", label: { it: "Malfy Pompelmo", en: "Malfy Pompelmo" }, price: 7.50 },
    { id: "mazzetti", label: { it: "Mazzetti", en: "Mazzetti" }, price: 8.00 },
    { id: "nordes", label: { it: "Nordes", en: "Nordes" }, price: 8.00 },
    { id: "mare", label: { it: "Mare", en: "Mare" }, price: 8.00 },
    { id: "hendricks", label: { it: "Hendrick’s", en: "Hendrick’s" }, price: 8.00 },
    { id: "ionico", label: { it: "Ionico", en: "Ionico" }, price: 8.00 },
    { id: "botanist", label: { it: "Botanist", en: "Botanist" }, price: 8.00 },
    { id: "bulldog", label: { it: "Bulldog", en: "Bulldog" }, price: 8.00 }
  ]
};

const vodkaChoice = {
  id: "vodka",
  label: { it: "Scegli la vodka", en: "Choose a vodka" },
  priceMode: "replace",
  note: {
    it: "La scelta è consultativa e non invia un ordine.",
    en: "This choice is for information only and does not place an order."
  },
  options: [
    { id: "absolut", label: { it: "Absolut", en: "Absolut" }, price: 7.00 },
    { id: "belvedere", label: { it: "Belvedere", en: "Belvedere" }, price: 8.00 },
    { id: "grey-goose", label: { it: "Grey Goose", en: "Grey Goose" }, price: 8.00 }
  ]
};

const cocktail = (id, name, price = 5.00, details, choices) => ({
  id,
  category: "cocktail",
  name: { it: name, en: name },
  price,
  ...(details ? { details } : {}),
  ...(choices ? { choices } : {})
});

window.GreenPubCatalog.extensions.push({
  owner: "cocktail",
  items: [
    cocktail("americano", "Americano", 5.00, {
      it: "Campari, vermouth rosso, soda",
      en: "Campari, sweet red vermouth, soda water"
    }),
    cocktail("negroni", "Negroni", 5.00, {
      it: "Gin, Campari, vermouth rosso",
      en: "Gin, Campari, sweet red vermouth"
    }),
    cocktail("negroni-sbagliato", "Negroni sbagliato", 5.00, {
      it: "Campari, vermouth rosso, prosecco",
      en: "Campari, sweet red vermouth, prosecco"
    }),
    cocktail("cuba-libre", "Cuba Libre", 5.00, {
      it: "Rum bianco, cola, succo di lime",
      en: "White rum, cola, lime juice"
    }),
    cocktail("long-island", "Long Island", 5.00, {
      it: "Vodka, tequila, rum bianco, gin, Cointreau, succo di limone, sciroppo di zucchero, cola",
      en: "Vodka, tequila, white rum, gin, Cointreau, lemon juice, sugar syrup, cola"
    }),
    cocktail("japanese-ice-tea", "Japanese Ice Tea", 5.00, {
      it: "Vodka, gin, rum bianco, Midori, succo di limone, soda al limone",
      en: "Vodka, gin, white rum, Midori, lemon juice, lemon soda"
    }),
    cocktail("margarita", "Margarita", 5.00, {
      it: "Tequila, triple sec, succo di lime",
      en: "Tequila, triple sec, lime juice"
    }),
    cocktail("mojito", "Mojito", 5.00, {
      it: "Rum bianco, lime, menta, zucchero di canna, soda",
      en: "White rum, lime, mint, cane sugar, soda water"
    }),
    cocktail("moscow-mule", "Moscow Mule", 5.00, {
      it: "Vodka, ginger beer, succo di lime",
      en: "Vodka, ginger beer, lime juice"
    }),
    cocktail("sex-on-the-beach", "Sex on the beach", 5.00, {
      it: "Vodka, liquore alla pesca, succo d'arancia, succo di mirtillo rosso",
      en: "Vodka, peach schnapps, orange juice, cranberry juice"
    }),
    cocktail("caipiroska", "Caipiroska", 5.00, {
      it: "Vodka, lime, zucchero di canna",
      en: "Vodka, lime, cane sugar"
    }),
    cocktail("caipirinha", "Caipirinha", 5.00, {
      it: "Cachaça, lime, zucchero di canna",
      en: "Cachaça, lime, cane sugar"
    }),
    cocktail("black-russian", "Black Russian", 5.00, {
      it: "Vodka, liquore al caffè",
      en: "Vodka, coffee liqueur"
    }),
    cocktail("jack-and-cola", "Jack&Cola", 5.00, {
      it: "Jack Daniel's, cola",
      en: "Jack Daniel's, cola"
    }),
    cocktail("whiskey-sour", "Whiskey Sour", 5.00, {
      it: "Bourbon, succo di limone, sciroppo di zucchero, albume (facoltativo)",
      en: "Bourbon, lemon juice, sugar syrup, egg white (optional)"
    }),
    cocktail("gin-tonic-base", "Gin Tonic Base", 5.00, {
      it: "Gin (a scelta), acqua tonica, limone o lime",
      en: "Gin (your choice), tonic water, lemon or lime"
    }, ginChoice),
    cocktail("gin-lemon-base", "Gin Lemon Base", 5.00, {
      it: "Gin (a scelta), soda al limone",
      en: "Gin (your choice), lemon soda"
    }, ginChoice),
    cocktail("aperol-spritz", "Aperol Spritz", 5.00, {
      it: "Prosecco, Aperol, soda, arancia",
      en: "Prosecco, Aperol, soda water, orange"
    }),
    cocktail("campari-spritz", "Campari Spritz", 5.00, {
      it: "Prosecco, Campari, soda, arancia",
      en: "Prosecco, Campari, soda water, orange"
    }),
    cocktail("hugo-spritz", "Hugo Spritz", 5.00, {
      it: "Prosecco, sciroppo di fiori di sambuco, soda, menta, lime",
      en: "Prosecco, elderflower syrup, soda water, mint, lime"
    }),
    cocktail("vodka-tonic", "Vodka Tonic", 5.00, {
      it: "Vodka (a scelta), acqua tonica, limone o lime",
      en: "Vodka (your choice), tonic water, lemon or lime"
    }, vodkaChoice),
    cocktail("vodka-lemon", "Vodka Lemon", 5.00, {
      it: "Vodka (a scelta), soda al limone",
      en: "Vodka (your choice), lemon soda"
    }, vodkaChoice),
    cocktail("paci-cocktail", "PACI COCKTAIL", 6.00, {
      it: "Gin, vodka, Red Bull",
      en: "Gin, vodka, Red Bull"
    })
  ]
});
