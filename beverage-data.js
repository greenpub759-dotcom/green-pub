/* Beverage catalog extension: append items using the shared catalog contract.
   Covers Birre, Soft drink, Rum, Whiskey and Caffetteria from the supplied screenshots.
   Half and full spirit measures are kept as distinct products. */
window.GreenPubCatalog.extensions.push({
  owner: "beverage",
  items: [
    { id: "beer-nastro-azzurro", category: "birre", name: { it: "Nastro Azzurro", en: "Nastro Azzurro" }, price: 2.50 },
    { id: "beer-heineken", category: "birre", name: { it: "Heineken", en: "Heineken" }, price: 2.50 },
    { id: "beer-becks", category: "birre", name: { it: "Beck's", en: "Beck's" }, price: 2.50 },
    { id: "beer-ceres", category: "birre", name: { it: "Ceres", en: "Ceres" }, price: 4.00 },
    { id: "beer-birra-dello-stretto", category: "birre", name: { it: "Birra dello Stretto", en: "Birra dello Stretto" }, price: 2.50 },
    { id: "beer-corona", category: "birre", name: { it: "Corona", en: "Corona" }, price: 3.50 },
    { id: "beer-messina-cristalli-di-sale", category: "birre", name: { it: "Messina Cristalli di Sale", en: "Messina Cristalli di Sale" }, price: 3.50 },
    { id: "beer-ichnusa", category: "birre", name: { it: "Ichnusa", en: "Ichnusa" }, price: 3.00 },

    { id: "soft-acqua-minerale", category: "soft-drink", name: { it: "Acqua minerale", en: "Mineral water" }, price: 1.00, details: { it: "Frizzante, naturale.", en: "Sparkling, still." } },
    { id: "soft-coca-cola", category: "soft-drink", name: { it: "Coca Cola", en: "Coca Cola" }, price: 2.00 },
    { id: "soft-coca-cola-zero", category: "soft-drink", name: { it: "Coca Cola Zero", en: "Coca Cola Zero" }, price: 2.00 },
    { id: "soft-fanta", category: "soft-drink", name: { it: "Fanta", en: "Fanta" }, price: 2.00 },
    { id: "soft-estathe", category: "soft-drink", name: { it: "Estathé", en: "Estathé" }, price: 2.00, details: { it: "Pesca, limone.", en: "Peach, lemon." } },
    { id: "soft-acqua-tonica-schweppes", category: "soft-drink", name: { it: "Acqua Tonica Schweppes", en: "Schweppes Tonic Water" }, price: 2.00 },
    { id: "soft-acqua-tonica-fever-tree", category: "soft-drink", name: { it: "Acqua Tonica Fever Tree", en: "Fever Tree Tonic Water" }, price: 3.00 },
    { id: "soft-cocktail-san-pellegrino", category: "soft-drink", name: { it: "Cocktail San Pellegrino", en: "Cocktail San Pellegrino" }, price: 2.50 },

    { id: "rum-diplomatico-half", category: "rum", name: { it: "Diplomatico ½", en: "Diplomatico (half)" }, price: 6.00 },
    { id: "rum-diplomatico", category: "rum", name: { it: "Diplomatico", en: "Diplomatico" }, price: 12.00 },
    { id: "rum-don-papa-half", category: "rum", name: { it: "Don Papa ½", en: "Don Papa (half)" }, price: 6.00 },
    { id: "rum-don-papa", category: "rum", name: { it: "Don Papa", en: "Don Papa" }, price: 12.00 },
    { id: "rum-matusalem-half", category: "rum", name: { it: "Matusalem ½", en: "Matusalem (half)" }, price: 6.00 },
    { id: "rum-matusalem", category: "rum", name: { it: "Matusalem", en: "Matusalem" }, price: 12.00 },
    { id: "rum-kraken-half", category: "rum", name: { it: "Kraken ½", en: "Kraken (half)" }, price: 3.00 },
    { id: "rum-kraken", category: "rum", name: { it: "Kraken", en: "Kraken" }, price: 6.00 },

    { id: "whiskey-jack-daniels-half", category: "whiskey", name: { it: "Jack Daniel's ½", en: "Jack Daniel's (half)" }, price: 3.00, details: { it: "Classico, al miele, alla cannella.", en: "Classic, honey, cinnamon." } },
    { id: "whiskey-jack-daniels", category: "whiskey", name: { it: "Jack Daniel's", en: "Jack Daniel's" }, price: 6.00, details: { it: "Classico, al miele, alla cannella.", en: "Classic, honey, cinnamon." } },
    { id: "whiskey-jack-daniels-single-barrel-half", category: "whiskey", name: { it: "Jack Daniel's Single Barrel ½", en: "Jack Daniel's Single Barrel (half)" }, price: 6.00 },
    { id: "whiskey-jack-daniels-single-barrel", category: "whiskey", name: { it: "Jack Daniel's Single Barrel", en: "Jack Daniel's Single Barrel" }, price: 12.00 },
    { id: "whiskey-gentleman-jack-half", category: "whiskey", name: { it: "Gentleman Jack ½", en: "Gentleman Jack (half)" }, price: 5.00 },
    { id: "whiskey-gentleman-jack", category: "whiskey", name: { it: "Gentleman Jack", en: "Gentleman Jack" }, price: 10.00 },
    { id: "whiskey-woodford-reserve-half", category: "whiskey", name: { it: "Woodford Reserve ½", en: "Woodford Reserve (half)" }, price: 5.00 },
    { id: "whiskey-woodford-reserve", category: "whiskey", name: { it: "Woodford Reserve", en: "Woodford Reserve" }, price: 10.00 },

    { id: "coffee-caffe", category: "caffetteria", name: { it: "Caffè", en: "Coffee" }, price: 1.00 },
    { id: "coffee-caffe-macchiato", category: "caffetteria", name: { it: "Caffè Macchiato", en: "Macchiato" }, price: 1.00 },
    { id: "coffee-ginseng", category: "caffetteria", name: { it: "Ginseng", en: "Ginseng" }, price: 1.50 },
    { id: "coffee-marocchino", category: "caffetteria", name: { it: "Marocchino", en: "Marocchino" }, price: 2.00 },
    { id: "coffee-crema-caffe", category: "caffetteria", name: { it: "Crema Caffè", en: "Crema Caffè" }, price: 1.50 }
  ]
});
