const telefonoWhatsApp = "584220347012";

const perfumes = [
    // Abercrombie & Fitch
    { marca: "Abercrombie & Fitch", nombre: "Abercrombie Fierce EDC 100ML", precio: "66,30$", imagen: "img/abercrombie-fierce.jpg" },

    // Adidas
    { marca: "Adidas", nombre: "Adidas Dynamic Pulse EDT 100ML", precio: "13$", imagen: "img/adidas-dynamic-pulse.jpg" },
    { marca: "Adidas", nombre: "Adidas Victory League EDT 100ML", precio: "13$", imagen: "img/adidas-victory-league.jpg" },

    // Afnan
    { marca: "Afnan", nombre: "Afnan 9 am Dive EDP 100ML", precio: "41,60$", imagen: "img/afnan-9am-dive.jpg" },
    { marca: "Afnan", nombre: "Afnan 9 pm Elixir Parfum Intense 100ML", precio: "50,05$", imagen: "img/afnan-9pm-elixir.jpg" },
    { marca: "Afnan", nombre: "Afnan Pride Rue Broca Woman EDP 100ML", precio: "24,05$", imagen: "img/afnan-pride-rue-broca-woman.jpg" },

    // Al Haramain
    { marca: "Al Haramain", nombre: "Al Haramain Amber Oud Aqua Dubai Extrait De Parfum 200ML", precio: "108,55$", imagen: "img/al-haramain-aqua-dubai.jpg" },
    { marca: "Al Haramain", nombre: "Al Haramain Amber Oud Bleu EDP 100ML", precio: "81,90$", imagen: "img/al-haramain-bleu.jpg" },
    { marca: "Al Haramain", nombre: "Al Haramain Amber Oud Dubai Night Extrait De Parfum 100ML", precio: "75,40$", imagen: "img/al-haramain-dubai-night.jpg" },
    { marca: "Al Haramain", nombre: "Al Haramain Amber Oud Gold Extreme EDP 200ML", precio: "83,20$", imagen: "img/al-haramain-gold-extreme.jpg" },
    { marca: "Al Haramain", nombre: "Al Haramain Amber Oud Smell Dubai EDP 100ML", precio: "92,95$", imagen: "img/al-haramain-smell-dubai.jpg" },

    // Antonio Banderas
    { marca: "Antonio Banderas", nombre: "Antonio Banderas Blue Seduction Men EDT 100ML", precio: "27,30$", imagen: "img/ab-blue-seduction-men.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas Blue Seduction Woman EDT 200ML", precio: "31,20$", imagen: "img/ab-blue-seduction-woman.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas King Of Seduction Absolute EDT 100ML", precio: "27,30$", imagen: "img/ab-king-absolute-100.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas King Of Seduction Absolute EDT 200ML", precio: "34,45$", imagen: "img/ab-king-absolute-200.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas King Of Seduction EDT 200ML", precio: "32,50$", imagen: "img/ab-king-seduction-200.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas Power Of Seduction EDT 200ML", precio: "28,60$", imagen: "img/ab-power-seduction-200.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas Power Of Seduction Urban EDT 100ML", precio: "30,55$", imagen: "img/ab-power-urban-100.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas The Icon EDP 100ML", precio: "28,60$", imagen: "img/ab-the-icon-edp.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas The Icon EDT 200ML", precio: "33,80$", imagen: "img/ab-the-icon-edt.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas The Icon Supreme EDP 100ML", precio: "24,05$", imagen: "img/ab-the-icon-supreme.jpg" },
    { marca: "Antonio Banderas", nombre: "Antonio Banderas The Secret EDT 100ML", precio: "34,45$", imagen: "img/ab-the-secret.jpg" },

    // Arabiyat Prestige
    { marca: "Arabiyat Prestige", nombre: "Arabiyat Prestige Uhud EDP 100ML", precio: "60,45$", imagen: "img/arabiyat-uhud.jpg" },

    // Ariana Grande
    { marca: "Ariana Grande", nombre: "Ariana Grande Ari EDP 100ML", precio: "58,50$", imagen: "img/ag-ari.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande Cloud 2.0 Intense EDP 100ML", precio: "83,20$", imagen: "img/ag-cloud-2-intense.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande Cloud Pink EDP 100ML", precio: "80,60$", imagen: "img/ag-cloud-pink.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande Moonlight EDP 100ML", precio: "58,50$", imagen: "img/ag-moonlight.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande R.e.m. EDP 100ML", precio: "62,40$", imagen: "img/ag-rem.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande Sweet Like Candy EDP 100ML", precio: "58,50$", imagen: "img/ag-sweet-like-candy.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande Thank U Next 2.0 EDP 100ML", precio: "73,45$", imagen: "img/ag-thank-u-next-2.jpg" },
    { marca: "Ariana Grande", nombre: "Ariana Grande Thank U Next EDP 100ML", precio: "66,30$", imagen: "img/ag-thank-u-next.jpg" },

    // Armaf
    { marca: "Armaf", nombre: "Armaf Beach Party EDP 100ML", precio: "36,40$", imagen: "img/armaf-beach-party.jpg" },
    { marca: "Armaf", nombre: "Armaf Blue Homme EDP 100ML", precio: "33,80$", imagen: "img/armaf-blue-homme.jpg" },
    { marca: "Armaf", nombre: "Armaf Club De Nuit Milestone EDP 105ML", precio: "48,75$", imagen: "img/armaf-cdn-milestone.jpg" },
    { marca: "Armaf", nombre: "Armaf Club De Nuit Urban EDP 105ML", precio: "37,05$", imagen: "img/armaf-cdn-urban.jpg" },
    { marca: "Armaf", nombre: "Armaf Club De Nuit Urban Elixir EDP 105ML", precio: "51,35$", imagen: "img/armaf-cdn-urban-elixir.jpg" },
    { marca: "Armaf", nombre: "Armaf Connoisseur EDP 100ML", precio: "52,65$", imagen: "img/armaf-connoisseur.jpg" },
    { marca: "Armaf", nombre: "Armaf Dubai Nights Umbra EDP 100ML", precio: "42,90$", imagen: "img/armaf-dubai-nights-umbra.jpg" },
    { marca: "Armaf", nombre: "Armaf El Cielo EDP 100ML", precio: "39$", imagen: "img/armaf-el-cielo.jpg" },
    { marca: "Armaf", nombre: "Armaf Island Bliss Delights EDP 100ML", precio: "31,85$", imagen: "img/armaf-island-bliss.jpg" },
    { marca: "Armaf", nombre: "Armaf La Rosa EDP 100ML", precio: "34,45$", imagen: "img/armaf-la-rosa.jpg" },
    { marca: "Armaf", nombre: "Armaf Le Parfait EDP 100ML", precio: "29,25$", imagen: "img/armaf-le-parfait.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Artisto EDP 100ML", precio: "48,75$", imagen: "img/armaf-odyssey-artisto.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Ba Ha Mas Tropical EDP 100ML", precio: "41,60$", imagen: "img/armaf-odyssey-bahamas.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Eau De Montagne EDP 100ML", precio: "32,50$", imagen: "img/armaf-odyssey-montagne.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Go Mango Tropical EDP 100ML", precio: "41,60$", imagen: "img/armaf-odyssey-go-mango.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Homme EDP 100ML", precio: "34,45$", imagen: "img/armaf-odyssey-homme.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Marshmallow Gourmand EDP 100ML", precio: "40,30$", imagen: "img/armaf-odyssey-marshmallow.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Pink Pop EDP 100ML", precio: "41,60$", imagen: "img/armaf-odyssey-pink-pop.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Spectra Rainbow EDP 100ML", precio: "29,90$", imagen: "img/armaf-odyssey-spectra.jpg" },
    { marca: "Armaf", nombre: "Armaf Odyssey Tyrant Special Edition EDP 100ML", precio: "31,20$", imagen: "img/armaf-odyssey-tyrant.jpg" },
    { marca: "Armaf", nombre: "Armaf Red Velvet EDP 70ML", precio: "40,30$", imagen: "img/armaf-red-velvet.jpg" },
    { marca: "Armaf", nombre: "Armaf Signature Night EDP 100ML", precio: "24,70$", imagen: "img/armaf-signature-night.jpg" },
    { marca: "Armaf", nombre: "Armaf Signature True EDP 100ML", precio: "24,70$", imagen: "img/armaf-signature-true.jpg" },
    { marca: "Armaf", nombre: "Armaf Tag Uomo Rosso EDP 100ML", precio: "42,90$", imagen: "img/armaf-tag-uomo-rosso.jpg" },
    { marca: "Armaf", nombre: "Armaf Ventana EDP 100ML", precio: "25,35$", imagen: "img/armaf-ventana.jpg" },

    // Benetton
    { marca: "Benetton", nombre: "Benetton Cold EDT 100ML", precio: "24,05$", imagen: "img/benetton-cold.jpg" },
    { marca: "Benetton", nombre: "Benetton Colors Black Intense EDP 100ML", precio: "29,90$", imagen: "img/benetton-colors-black.jpg" },
    { marca: "Benetton", nombre: "Benetton Colors Blue EDT 100ML", precio: "24,05$", imagen: "img/benetton-colors-blue.jpg" },
    { marca: "Benetton", nombre: "Benetton Hot EDT 100ML", precio: "15,60$", imagen: "img/benetton-hot.jpg" },
    { marca: "Benetton", nombre: "Benetton Sisterland Blue Neroli EDT 80ML", precio: "22,10$", imagen: "img/benetton-blue-neroli.jpg" },
    { marca: "Benetton", nombre: "Benetton Sisterland Green Jasmine EDT 80ML", precio: "25,35$", imagen: "img/benetton-green-jasmine.jpg" },
    { marca: "Benetton", nombre: "Benetton Sisterland Red Rose EDT 80ML", precio: "15,60$", imagen: "img/benetton-red-rose.jpg" },
    { marca: "Benetton", nombre: "Benetton Tribu Black EDP 100ML", precio: "61,10$", imagen: "img/benetton-tribu-black.jpg" },
    { marca: "Benetton", nombre: "Benetton United Forever Green EDT 80ML", precio: "24,05$", imagen: "img/benetton-forever-green.jpg" },

    // Bharara
    { marca: "Bharara", nombre: "Bharara Goddess EDP 100ML", precio: "79,95$", imagen: "img/bharara-goddess.jpg" },
    { marca: "Bharara", nombre: "Bharara Niche Parfum 100ML", precio: "79,30$", imagen: "img/bharara-niche.jpg" },
    { marca: "Bharara", nombre: "Bharara Rey De Reyes EDP 100ML", precio: "81,90$", imagen: "img/bharara-rey-de-reyes.jpg" },
    { marca: "Bharara", nombre: "Bharara Scarlet EDP 100ML", precio: "87,75$", imagen: "img/bharara-scarlet.jpg" },

    // Burberry
    { marca: "Burberry", nombre: "Burberry Her EDP 100ML", precio: "135,20$", imagen: "img/burberry-her.jpg" },

    // Cacharel
    { marca: "Cacharel", nombre: "Cacharel Amor Amor EDP 100ML", precio: "62,40$", imagen: "img/cacharel-amor-amor.jpg" },

    // Calvin Klein
    { marca: "Calvin Klein", nombre: "Calvin Klein CK Be EDT 200ML", precio: "44,85$", imagen: "img/ck-be.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein CK In 2 U Men EDT 100ML", precio: "31,20$", imagen: "img/ck-in2u-men-100.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein CK In 2 U Men EDT 150ML", precio: "36,40$", imagen: "img/ck-in2u-men-150.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein CK In 2 U Woman EDT 100ML", precio: "29,90$", imagen: "img/ck-in2u-woman-100.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein CK In 2 U Woman EDT 150ML", precio: "37,05$", imagen: "img/ck-in2u-woman-150.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein CK One EDT 100ML", precio: "38,35$", imagen: "img/ck-one-100.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein CK One EDT 200ML", precio: "48,75$", imagen: "img/ck-one-200.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein Eternity Men EDP 100ML", precio: "65$", imagen: "img/ck-eternity-men.jpg" },
    { marca: "Calvin Klein", nombre: "Calvin Klein Eternity Woman EDP 100ML", precio: "53,30$", imagen: "img/ck-eternity-woman.jpg" },

    // Carolina Herrera
    { marca: "Carolina Herrera", nombre: "Carolina Herrera 212 Men EDT 100ML", precio: "101,40$", imagen: "img/ch-212-men.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera 212 Sexy EDP 100ML", precio: "108,55$", imagen: "img/ch-212-sexy.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera 212 VIP Black EDP 100ML", precio: "108,55$", imagen: "img/ch-212-vip-black.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera 212 VIP Rose Rodeo Edition Limitada EDP 80ML", precio: "127,40$", imagen: "img/ch-212-vip-rose-rodeo.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera 212 Woman EDT 100ML", precio: "115,70$", imagen: "img/ch-212-woman.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera Bad Boy Cobalt EDP 100ML", precio: "143,65$", imagen: "img/ch-bad-boy-cobalt.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera Good Girl EDP 80ML", precio: "145,60$", imagen: "img/ch-good-girl.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera La Bomba EDP 80ML", precio: "172,90$", imagen: "img/ch-la-bomba.jpg" },
    { marca: "Carolina Herrera", nombre: "Carolina Herrera La Bomba Intensa EDP 80ML", precio: "191,75$", imagen: "img/ch-la-bomba-intensa.jpg" },

    // Christian Dior / Dior
    { marca: "Dior", nombre: "Christian Dior Fahrenheit EDT 100ML", precio: "152,10$", imagen: "img/dior-fahrenheit.jpg" },
    { marca: "Dior", nombre: "Dior Miss Dior EDP 100ML", precio: "257,40$", imagen: "img/dior-miss-dior.jpg" },

    // Clinique
    { marca: "Clinique", nombre: "Clinique Happy Men EDT 100ML", precio: "51,35$", imagen: "img/clinique-happy-men.jpg" },
    { marca: "Clinique", nombre: "Clinique Happy Woman EDP 100ML", precio: "52$", imagen: "img/clinique-happy-woman.jpg" },

    // Coach
    { marca: "Coach", nombre: "Coach Green EDT 100ML", precio: "59,15$", imagen: "img/coach-green.jpg" },

    // Davidoff
    { marca: "Davidoff", nombre: "Davidoff Cool Water Man EDT 125ML", precio: "37,70$", imagen: "img/davidoff-cool-water.jpg" },

    // Diesel
    { marca: "Diesel", nombre: "Diesel Bad EDT 100ML", precio: "49,40$", imagen: "img/diesel-bad.jpg" },
    { marca: "Diesel", nombre: "Diesel D Red EDP 100ML", precio: "46,15$", imagen: "img/diesel-d-red.jpg" },

    // Disney
    { marca: "Disney", nombre: "Disney Daisy EDT 100ML", precio: "16,25$", imagen: "img/disney-daisy.jpg" },
    { marca: "Disney", nombre: "Disney Frozen 2 EDT 100ML", precio: "15,60$", imagen: "img/disney-frozen-2.jpg" },
    { marca: "Disney", nombre: "Disney Princess Jasmine EDT 100ML", precio: "15,60$", imagen: "img/disney-jasmine.jpg" },
    { marca: "Disney", nombre: "Disney Princess Moana Movie EDT 100ML", precio: "15,60$", imagen: "img/disney-moana.jpg" },
    { marca: "Disney", nombre: "Disney Princess Mulan EDT 100ML", precio: "15,60$", imagen: "img/disney-mulan.jpg" },
    { marca: "Disney", nombre: "Disney Princess Rapunzel EDT 100ML", precio: "15,60$", imagen: "img/disney-rapunzel.jpg" },

    // Dumont
    { marca: "Dumont", nombre: "Dumont Nitro Black Intense EDP 100ML", precio: "45,50$", imagen: "img/dumont-nitro-black.jpg" },
    { marca: "Dumont", nombre: "Dumont Nitro Gold EDP 100ML", precio: "68,90$", imagen: "img/dumont-nitro-gold.jpg" },
    { marca: "Dumont", nombre: "Dumont Nitro Platinum EDP 100ML", precio: "44,85$", imagen: "img/dumont-nitro-platinum.jpg" },
    { marca: "Dumont", nombre: "Dumont Nitro Red EDP 100ML", precio: "48,10$", imagen: "img/dumont-nitro-red.jpg" },
    { marca: "Dumont", nombre: "Dumont Nitro White EDP 100ML", precio: "48,75$", imagen: "img/dumont-nitro-white.jpg" },

    // Emper
    { marca: "Emper", nombre: "Emper Elixir 88 By Stallion 53 EDP 100ML", precio: "31,20$", imagen: "img/emper-elixir-88.jpg" },
    { marca: "Emper", nombre: "Emper Stallion 53 EDP 100ML", precio: "31,85$", imagen: "img/emper-stallion-53.jpg" },

    // Emporio Armani / Giorgio Armani
    { marca: "Giorgio Armani", nombre: "Emporio Armani Stronger With You Intensely EDP 100ML", precio: "123,50$", imagen: "img/armani-stronger-intensely.jpg" },
    { marca: "Giorgio Armani", nombre: "Giorgio Armani Acqua Gio EDP 100ML", precio: "135,85$", imagen: "img/armani-acqua-gio-edp.jpg" },
    { marca: "Giorgio Armani", nombre: "Giorgio Armani Acqua Gio Parfum 100ML", precio: "171,60$", imagen: "img/armani-acqua-gio-parfum.jpg" },
    { marca: "Giorgio Armani", nombre: "Giorgio Armani Acqua Gio Profondo EDP 125ML", precio: "134,55$", imagen: "img/armani-acqua-gio-profondo.jpg" },

    // Ferrari
    { marca: "Ferrari", nombre: "Ferrari Scuderia Red EDT 125ML", precio: "29,90$", imagen: "img/ferrari-scuderia-red.jpg" },

    // Fragrance World
    { marca: "Fragrance World", nombre: "Fragance World Cocktail Intense EDP 100ML", precio: "22,75$", imagen: "img/fw-cocktail-intense.jpg" },

    // French Avenue
    { marca: "French Avenue", nombre: "French Avenue Vulcan Baie EDP 100ML", precio: "51,35$", imagen: "img/fa-vulcan-baie.jpg" },
    { marca: "French Avenue", nombre: "French Avenue Vulcan Feu EDP 100ML", precio: "57,20$", imagen: "img/fa-vulcan-feu.jpg" },

    // Givenchy
    { marca: "Givenchy", nombre: "Givenchy Gentleman EDP 100ML", precio: "127,40$", imagen: "img/givenchy-gentleman.jpg" },

    // Grandeur
    { marca: "Grandeur", nombre: "Grandeur Tubbees Berry Blast EDP 50ML", precio: "13$", imagen: "img/grandeur-berry-blast.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Candy Pop EDP 50ML", precio: "14,30$", imagen: "img/grandeur-candy-pop.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Cherry Luxe EDP 50ML", precio: "14,30$", imagen: "img/grandeur-cherry-luxe.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Chocolate Fudge EDP 50ML", precio: "14,30$", imagen: "img/grandeur-chocolate-fudge.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Cotton Candy EDP 50ML", precio: "13,65$", imagen: "img/grandeur-cotton-candy.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Dreamy Treats EDP 50ML", precio: "13,65$", imagen: "img/grandeur-dreamy-treats.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Pink Sugar EDP 50ML", precio: "14,30$", imagen: "img/grandeur-pink-sugar.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Sweet Caramel EDP 50ML", precio: "14,30$", imagen: "img/grandeur-sweet-caramel.jpg" },
    { marca: "Grandeur", nombre: "Grandeur Tubbees Unicorn Vanilla EDP 50ML", precio: "14,30$", imagen: "img/grandeur-unicorn-vanilla.jpg" },

    // Guess
    { marca: "Guess", nombre: "Guess Seductive EDT 75ML", precio: "32,50$", imagen: "img/guess-seductive.jpg" },

    // Hugo Boss
    { marca: "Hugo Boss", nombre: "Hugo Boss Hugo Green EDT 200ML", precio: "66,30$", imagen: "img/hugo-boss-green.jpg" },

    // Issey Miyake
    { marca: "Issey Miyake", nombre: "Issey Miyake EDP 125ML", precio: "93,60$", imagen: "img/issey-miyake-edp.jpg" },
    { marca: "Issey Miyake", nombre: "Issey Miyake EDT 200ML", precio: "89,70$", imagen: "img/issey-miyake-edt.jpg" },
    { marca: "Issey Miyake", nombre: "Issey Miyake Sport EDT 100ML", precio: "53,30$", imagen: "img/issey-miyake-sport.jpg" },
    { marca: "Issey Miyake", nombre: "Issey Miyake Woman EDT 100ML", precio: "58,50$", imagen: "img/issey-miyake-woman.jpg" },

    // Jean Paul Gaultier
    { marca: "Jean Paul Gaultier", nombre: "Jean Paul Gaultier Divine Couture EDP 100ML", precio: "163,80$", imagen: "img/jpg-divine-couture.jpg" },
    { marca: "Jean Paul Gaultier", nombre: "Jean Paul Gaultier Le Beau Narcisse EDP 125ML", precio: "189,80$", imagen: "img/jpg-le-beau-narcisse.jpg" },
    { marca: "Jean Paul Gaultier", nombre: "Jean Paul Gaultier Le Beau Paradise Garden EDP 125ML", precio: "141,70$", imagen: "img/jpg-paradise-garden.jpg" },
    { marca: "Jean Paul Gaultier", nombre: "Jean Paul Gaultier Le Male Elixir Parfum 125ML", precio: "143$", imagen: "img/jpg-le-male-elixir.jpg" },
    { marca: "Jean Paul Gaultier", nombre: "Jean Paul Gaultier Scandal EDP 80ML", precio: "135,20$", imagen: "img/jpg-scandal-edp.jpg" },
    { marca: "Jean Paul Gaultier", nombre: "Jean Paul Gaultier Scandal EDT 100ML", precio: "135,85$", imagen: "img/jpg-scandal-edt.jpg" },

    // Jesús Del Pozo
    { marca: "Jesús Del Pozo", nombre: "Jesús Del Pozo Halloween Blossom EDT 100ML", precio: "51,35$", imagen: "img/jdp-halloween-blossom.jpg" },
    { marca: "Jesús Del Pozo", nombre: "Jesús Del Pozo Halloween Man EDT 125ML", precio: "50,05$", imagen: "img/jdp-halloween-man.jpg" },
    { marca: "Jesús Del Pozo", nombre: "Jesús Del Pozo Halloween Man Hero EDT 125ML", precio: "50,70$", imagen: "img/jdp-halloween-hero.jpg" },
    { marca: "Jesús Del Pozo", nombre: "Jesus Del Pozo Halloween Man Rock On EDT 125ML", precio: "40,30$", imagen: "img/jdp-halloween-rock-on.jpg" },

    // Kenneth Cole
    { marca: "Kenneth Cole", nombre: "Keneth Cole Mankind Rise EDT 100ML", precio: "35,75$", imagen: "img/kc-mankind-rise.jpg" },

    // Lancôme
    { marca: "Lancôme", nombre: "Lancome La Vie Est Belle EDP 100ML", precio: "152,10$", imagen: "img/lancome-la-vie-est-belle.jpg" },
    { marca: "Lancôme", nombre: "Lancome La Vie Est Belle Intensement EDP 100ML", precio: "181,35$", imagen: "img/lancome-intensement.jpg" },

    // Lattafa
    { marca: "Lattafa", nombre: "Lattafa Ana Abiyedh Coral EDP 60ML", precio: "27,95$", imagen: "img/lattafa-ana-coral.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Ana Abiyedh Passion EDP 60ML", precio: "41,60$", imagen: "img/lattafa-ana-passion.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Ana Abiyedh Scarlet EDP 60ML", precio: "27,30$", imagen: "img/lattafa-ana-scarlet.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Angham EDP 100ML", precio: "41,60$", imagen: "img/lattafa-angham.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Badee Al Oud Amethyst EDP 100ML", precio: "34,45$", imagen: "img/lattafa-amethyst.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Badee Al Oud For Glory EDP 100ML", precio: "34,45$", imagen: "img/lattafa-for-glory.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Badee Al Oud Honor & Glory EDP 100ML", precio: "40,95$", imagen: "img/lattafa-honor-glory.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Badee Al Oud Noble Blush EDP 100ML", precio: "37,05$", imagen: "img/lattafa-noble-blush.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Badee Al Oud Sublime EDP 100ML", precio: "39$", imagen: "img/lattafa-sublime.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Eclaire Banoffi EDP 100ML", precio: "32,50$", imagen: "img/lattafa-eclaire-banoffi.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Eclaire EDP 100ML", precio: "50,05$", imagen: "img/lattafa-eclaire.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Eclaire Pistache EDP 100ML", precio: "32,50$", imagen: "img/lattafa-eclaire-pistache.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Emeer EDP 100ML", precio: "58,50$", imagen: "img/lattafa-emeer.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Fakhar Platin EDP 100ML", precio: "40,95$", imagen: "img/lattafa-fakhar-platin.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Fakhar Rose EDP 100ML", precio: "39,65$", imagen: "img/lattafa-fakhar-rose.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Hayaati Florence EDP 100ML", precio: "25,35$", imagen: "img/lattafa-hayaati-florence.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Jasoor EDP 100ML", precio: "38,35$", imagen: "img/lattafa-jasoor.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Khamrah EDP 100ML", precio: "42,90$", imagen: "img/lattafa-khamrah.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Khamrah Dukhan EDP 100ML", precio: "40,30$", imagen: "img/lattafa-khamrah-dukhan.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Khamrah Qahwa EDP 100ML", precio: "44,20$", imagen: "img/lattafa-khamrah-qahwa.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Mayar EDP 100ML", precio: "37,70$", imagen: "img/lattafa-mayar.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Pride Ajwaa EDP 90ML", precio: "31,20$", imagen: "img/lattafa-ajwaa.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Pride Nebras EDP 100ML", precio: "41,60$", imagen: "img/lattafa-nebras.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Pride Nebras Elixir EDP 100ML", precio: "50,05$", imagen: "img/lattafa-nebras-elixir.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Pride Shaheen Silver EDP 100ML", precio: "33,80$", imagen: "img/lattafa-shaheen-silver.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Qaed Al Fursan EDP 90ML", precio: "29,25$", imagen: "img/lattafa-qaed-al-fursan.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Qaed Al Fursan Unlimited EDP 90ML", precio: "26$", imagen: "img/lattafa-qaed-unlimited.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Qimmah Woman EDP 100ML", precio: "27,95$", imagen: "img/lattafa-qimmah-woman.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Ramz Silver EDP 100ML", precio: "24,70$", imagen: "img/lattafa-ramz-silver.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Rave Now White EDP 100ML", precio: "29,25$", imagen: "img/lattafa-rave-now-white.jpg" },
    { marca: "Lattafa", nombre: "Lattafa The Kingdom EDP 100ML", precio: "40,30$", imagen: "img/lattafa-the-kingdom.jpg" },
    { marca: "Lattafa", nombre: "Lattafa The Kingdom Woman EDP 100ML", precio: "37,05$", imagen: "img/lattafa-the-kingdom-woman.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Victoria EDP 100ML", precio: "40,95$", imagen: "img/lattafa-victoria.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Yara Candy EDP 100ML", precio: "35,10$", imagen: "img/lattafa-yara-candy.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Yara Moi EDP 100ML", precio: "35,10$", imagen: "img/lattafa-yara-moi.jpg" },
    { marca: "Lattafa", nombre: "Lattafa Yara Tous EDP 100ML", precio: "35,10$", imagen: "img/lattafa-yara-tous.jpg" },

    // Maison Alhambra
    { marca: "Maison Alhambra", nombre: "Maison Alhambra Glacier Bold EDP 100ML", precio: "29,90$", imagen: "img/ma-glacier-bold.jpg" },
    { marca: "Maison Alhambra", nombre: "Maison Alhambra Glacier Flora EDP 100ML", precio: "31,20$", imagen: "img/ma-glacier-flora.jpg" },
    { marca: "Maison Alhambra", nombre: "Maison Alhambra Glacier Pour Homme EDP 100ML", precio: "22,75$", imagen: "img/ma-glacier-homme.jpg" },
    { marca: "Maison Alhambra", nombre: "Maison Alhambra Glacier Ultra EDP 100ML", precio: "26$", imagen: "img/ma-glacier-ultra.jpg" },
    { marca: "Maison Alhambra", nombre: "Maison Alhambra Reyna EDP 100ML", precio: "26,65$", imagen: "img/ma-reyna.jpg" },

    // Marc Jacobs
    { marca: "Marc Jacobs", nombre: "Marc Jacobs Daisy Ever So Fresh EDP 125ML", precio: "96,85$", imagen: "img/mj-daisy-ever-so-fresh.jpg" },
    { marca: "Marc Jacobs", nombre: "Marc Jacobs Daisy Love EDT 100ML", precio: "93,60$", imagen: "img/mj-daisy-love.jpg" },

    // Mont Blanc
    { marca: "Mont Blanc", nombre: "Mont Blanc Explorer EDP 100ML", precio: "83,20$", imagen: "img/mont-blanc-explorer.jpg" },

    // Moschino
    { marca: "Moschino", nombre: "Moschino Toy 2 Pearl EDP 100ML", precio: "65$", imagen: "img/moschino-toy-2-pearl.jpg" },
    { marca: "Moschino", nombre: "Moschino Toy Boy EDP 100ML", precio: "88,40$", imagen: "img/moschino-toy-boy.jpg" },

    // Mugler
    { marca: "Mugler", nombre: "Mugler Angel EDT 100ML", precio: "70,20$", imagen: "img/mugler-angel.jpg" },

    // Narciso Rodriguez
    { marca: "Narciso Rodriguez", nombre: "Narciso Rodriguez Bleu Noir Parfum EDP 100ML", precio: "91$", imagen: "img/nr-bleu-noir.jpg" },
    { marca: "Narciso Rodriguez", nombre: "Narciso Rodriguez For Her EDP 100ML", precio: "101,40$", imagen: "img/nr-for-her.jpg" },

    // Nautica
    { marca: "Nautica", nombre: "Nautica Classic EDT 100ML", precio: "20,80$", imagen: "img/nautica-classic.jpg" },
    { marca: "Nautica", nombre: "Nautica Pure Blue EDT 100ML", precio: "24,70$", imagen: "img/nautica-pure-blue.jpg" },

    // Orientica
    { marca: "Orientica", nombre: "Orientica Royal Amber EDP 80ML", precio: "87,10$", imagen: "img/orientica-royal-amber.jpg" },
    { marca: "Orientica", nombre: "Orientica Velvet Gold EDP 80ML", precio: "61,10$", imagen: "img/orientica-velvet-gold.jpg" },
    { marca: "Orientica", nombre: "Orientica XO Xclusif Emerald Extrait De Parfum 60ML", precio: "46,80$", imagen: "img/orientica-xo-emerald.jpg" },

    // Paco Rabanne
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Fame EDP 150ML", precio: "152,10$", imagen: "img/pr-fame-150.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Fame EDP 80ML", precio: "134,55$", imagen: "img/pr-fame-80.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Fame Feline EDP 80ML", precio: "164,45$", imagen: "img/pr-fame-feline.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Fame Intense EDP 80ML", precio: "121,55$", imagen: "img/pr-fame-intense.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Fame The Couture Edition EDP 80ML", precio: "143$", imagen: "img/pr-fame-couture.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Invictus Victory EDP 100ML", precio: "114,40$", imagen: "img/pr-invictus-victory.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne One Million Gold Intense EDP 100ML", precio: "117$", imagen: "img/pr-one-million-gold.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Phantom EDT 100ML", precio: "114,40$", imagen: "img/pr-phantom-edt.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Phantom In Red Elixir Parfum 100ML", precio: "135,85$", imagen: "img/pr-phantom-in-red.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Phantom Intense EDP 100ML", precio: "128,70$", imagen: "img/pr-phantom-intense.jpg" },
    { marca: "Paco Rabanne", nombre: "Paco Rabanne Phantom Parfum 100ML", precio: "124,80$", imagen: "img/pr-phantom-parfum.jpg" },

    // Prada
    { marca: "Prada", nombre: "Prada Paradoxe EDP 90ML", precio: "169,65$", imagen: "img/prada-paradoxe.jpg" },

    // Ralph Lauren
    { marca: "Ralph Lauren", nombre: "Ralph Laurent Ralph Blue EDT 125ML", precio: "104$", imagen: "img/rl-ralph-blue.jpg" },

    // Rasasi
    { marca: "Rasasi", nombre: "Rasasi Hawas Atlantis EDP 100ML", precio: "57,20$", imagen: "img/rasasi-hawas-atlantis.jpg" },
    { marca: "Rasasi", nombre: "Rasasi Hawas Black EDP 100ML", precio: "48,75$", imagen: "img/rasasi-hawas-black.jpg" },
    { marca: "Rasasi", nombre: "Rasasi Hawas Reina EDP 100ML", precio: "60,45$", imagen: "img/rasasi-hawas-reina.jpg" },
    { marca: "Rasasi", nombre: "Rasasi Hawas Thunder EDP 100ML", precio: "68,90$", imagen: "img/rasasi-hawas-thunder.jpg" },
    { marca: "Rasasi", nombre: "Rasasi Hawas Tropical EDP 100ML", precio: "58,50$", imagen: "img/rasasi-hawas-tropical.jpg" },

    // Salvatore Ferragamo
    { marca: "Salvatore Ferragamo", nombre: "Salvatore Ferragamo Ferragamo Uomo Signature EDP 100ML", precio: "62,40$", imagen: "img/sf-uomo-signature.jpg" },
    { marca: "Salvatore Ferragamo", nombre: "Salvatore Ferragamo Signorina Libera EDP 100ML", precio: "66,30$", imagen: "img/sf-signorina-libera.jpg" },
    { marca: "Salvatore Ferragamo", nombre: "Salvatore Ferragamo Signorina Misteriosa EDP 100ML", precio: "67,60$", imagen: "img/sf-signorina-misteriosa.jpg" },
    { marca: "Salvatore Ferragamo", nombre: "Salvatore Ferragamo Signorina Ribelle EDP 100ML", precio: "68,90$", imagen: "img/sf-signorina-ribelle.jpg" },
    { marca: "Salvatore Ferragamo", nombre: "Salvatore Ferragamo Uomo EDT 100ML", precio: "65$", imagen: "img/sf-uomo-edt.jpg" },

    // Tommy Hilfiger
    { marca: "Tommy Hilfiger", nombre: "Tommy Hilfiger Tommy Girl EDT 100ML", precio: "42,90$", imagen: "img/th-tommy-girl.jpg" },
    { marca: "Tommy Hilfiger", nombre: "Tommy Hilfiger Tommy Men EDT 100ML", precio: "40,95$", imagen: "img/th-tommy-men.jpg" },
    { marca: "Tommy Hilfiger", nombre: "Tommy Hilfiger Tommy Now Girl EDT 100ML", precio: "44,20$", imagen: "img/th-tommy-now-girl.jpg" },

    // Tous
    { marca: "Tous", nombre: "Tous Your Moments EDT 90ML", precio: "48,10$", imagen: "img/tous-your-moments.jpg" },

    // Valentino
    { marca: "Valentino", nombre: "Valentino Donna Born In Roma Coral Fantasy EDP 100ML", precio: "221$", imagen: "img/valentino-coral-fantasy.jpg" },
    { marca: "Valentino", nombre: "Valentino Donna Born In Roma Intense EDP 100ML", precio: "175,50$", imagen: "img/valentino-intense.jpg" },
    { marca: "Valentino", nombre: "Valentino Donna Born In Roma EDP 100ML", precio: "172,90$", imagen: "img/valentino-born-in-roma.jpg" },

    // Versace
    { marca: "Versace", nombre: "Versace Eros EDT 100ML", precio: "93,60$", imagen: "img/versace-eros.jpg" },
    { marca: "Versace", nombre: "Versace Eros Flame EDP 200ML", precio: "122,85$", imagen: "img/versace-eros-flame.jpg" },

    // Yves Saint Laurent
    { marca: "Yves Saint Laurent", nombre: "Yves Saint Laurent Libre EDP 100ML", precio: "175,50$", imagen: "img/ysl-libre.jpg" },
    { marca: "Yves Saint Laurent", nombre: "Yves Saint Laurent Myslf EDP 100ML", precio: "172,25$", imagen: "img/ysl-myslf.jpg" },
    { marca: "Yves Saint Laurent", nombre: "Yves Saint Laurent Ysl Y EDP 100ML", precio: "163,80$", imagen: "img/ysl-y-edp.jpg" },

    // Zimaya
    { marca: "Zimaya", nombre: "Zimaya Fatima Velvet Love EDP 100ML", precio: "32,50$", imagen: "img/zimaya-fatima-velvet-love.jpg" }
];

const contenedor = document.getElementById("contenedor-perfumes");
const buscador = document.getElementById("buscador");
const filtroMarca = document.getElementById("filtro-marca");
const contador = document.getElementById("contador-productos");

// Elementos del cuadro emergente (modal)
const modal = document.getElementById("modal-perfume");
const btnCerrarModal = document.getElementById("cerrar-modal");
const modalImg = document.getElementById("modal-img");
const modalMarca = document.getElementById("modal-marca");
const modalNombre = document.getElementById("modal-nombre");
const modalPrecio = document.getElementById("modal-precio");
const fichaMarca = document.getElementById("ficha-marca");
const fichaPresentacion = document.getElementById("ficha-presentacion");
const btnWaPedir = document.getElementById("btn-wa-pedir");
const btnWaInfo = document.getElementById("btn-wa-info");

// Imagen de respaldo automática con paleta clara elegante
const imagenRespaldo = "https://via.placeholder.com/300x300/faf6ed/9e7716?text=Tu+Fragancia+HS";

// Llenar el selector de marcas automáticamente
const marcasUnicas = [...new Set(perfumes.map(p => p.marca))];
marcasUnicas.forEach(marca => {
    const opcion = document.createElement("option");
    opcion.value = marca;
    opcion.textContent = marca;
    filtroMarca.appendChild(opcion);
});

function extraerPresentacion(nombre) {
    const match = nombre.match(/(\d+\s*ML)/i);
    return match ? match[1].toUpperCase() : "Estándar";
}

function abrirModalPerfume(p) {
    modalImg.src = p.imagen;
    modalImg.alt = p.nombre;
    modalImg.onerror = () => { modalImg.src = imagenRespaldo; };

    modalMarca.textContent = p.marca;
    modalNombre.textContent = p.nombre;
    modalPrecio.textContent = p.precio;
    fichaMarca.textContent = p.marca;
    fichaPresentacion.textContent = extraerPresentacion(p.nombre);

    const msgPedir = encodeURIComponent(`Hola Tu Fragancia HS, quiero pedir el perfume *${p.nombre}* (${p.precio}).`);
    const msgInfo = encodeURIComponent(`Hola Tu Fragancia HS, me gustaría solicitar más información sobre el perfume *${p.nombre}* (${p.precio}).`);

    btnWaPedir.href = `https://wa.me/${telefonoWhatsApp}?text=${msgPedir}`;
    btnWaInfo.href = `https://wa.me/${telefonoWhatsApp}?text=${msgInfo}`;

    modal.classList.add("activo");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function cerrarModal() {
    modal.classList.remove("activo");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

btnCerrarModal.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("activo")) cerrarModal();
});

function mostrarPerfumes(lista) {
    contenedor.innerHTML = "";
    contador.textContent = `Mostrando ${lista.length} fragancias`;

    lista.forEach(p => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";
        tarjeta.innerHTML = `
            <div>
                <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='${imagenRespaldo}'">
                <p class="marca">${p.marca}</p>
                <h3>${p.nombre}</h3>
            </div>
            <div>
                <p class="precio">${p.precio}</p>
                <p class="ver-detalle">Toca para ver detalles</p>
            </div>
        `;
        tarjeta.addEventListener("click", () => abrirModalPerfume(p));
        contenedor.appendChild(tarjeta);
    });
}

function filtrarCatalogo() {
    const texto = buscador.value.toLowerCase();
    const marcaSeleccionada = filtroMarca.value;

    const filtrados = perfumes.filter(p => {
        const coincideTexto = p.nombre.toLowerCase().includes(texto) || p.marca.toLowerCase().includes(texto);
        const coincideMarca = marcaSeleccionada === "todas" || p.marca === marcaSeleccionada;
        return coincideTexto && coincideMarca;
    });

    mostrarPerfumes(filtrados);
}

buscador.addEventListener("input", filtrarCatalogo);
filtroMarca.addEventListener("change", filtrarCatalogo);

// Carga inicial
mostrarPerfumes(perfumes);