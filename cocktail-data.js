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
    cocktail("americano", "Americano"),
    cocktail("negroni", "Negroni"),
    cocktail("negroni-sbagliato", "Negroni sbagliato"),
    cocktail("cuba-libre", "Cuba Libre"),
    cocktail("long-island", "Long Island"),
    cocktail("japanese-ice-tea", "Japanese Ice Tea"),
    cocktail("margarita", "Margarita"),
    cocktail("mojito", "Mojito"),
    cocktail("moscow-mule", "Moscow Mule"),
    cocktail("sex-on-the-beach", "Sex on the beach"),
    cocktail("caipiroska", "Caipiroska"),
    cocktail("caipirinha", "Caipirinha"),
    cocktail("black-russian", "Black Russian"),
    cocktail("jack-and-cola", "Jack&Cola"),
    cocktail("whiskey-sour", "Whiskey Sour"),
    cocktail("gin-tonic-base", "Gin Tonic Base", 5.00, undefined, ginChoice),
    cocktail("gin-lemon-base", "Gin Lemon Base", 5.00, undefined, ginChoice),
    cocktail("aperol-spritz", "Aperol Spritz"),
    cocktail("campari-spritz", "Campari Spritz"),
    cocktail("hugo-spritz", "Hugo Spritz"),
    cocktail("vodka-tonic", "Vodka Tonic", 5.00, undefined, vodkaChoice),
    cocktail("vodka-lemon", "Vodka Lemon", 5.00, undefined, vodkaChoice),
    cocktail("paci-cocktail", "PACI COCKTAIL", 6.00, {
      it: "Gin, vodka red bull",
      en: "Gin, vodka and Red Bull"
    })
  ]
});
