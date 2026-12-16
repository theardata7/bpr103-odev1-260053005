const urunler = [
    {
        id: 1,
        ad: "Espresso",
        kategori: "sicak-icecekler",
        fiyat: 190,
        aciklama: "Yoğun aromalı klasik espresso.",
        gorsel: "img/espresso.jpg"
    },
    {
        id: 2,
        ad: "Americano",
        kategori: "sicak-icecekler",
        fiyat: 240,
        aciklama: "Espresso ve sıcak su ile hazırlanan kahve.",
        gorsel: "img/americano.jpg"
    },
    {
        id: 3,
        ad: "Cappuccino",
        kategori: "sicak-icecekler",
        fiyat: 290,
        aciklama: "Espresso ve kadifemsi süt köpüğü.",
        gorsel: "img/cappuccino.jpg"
    },
    {
        id: 4,
        ad: "Caffè Latte",
        kategori: "sicak-icecekler",
        fiyat: 310,
        aciklama: "Espresso ve buharda ısıtılmış süt.",
        gorsel: "img/latte.jpg"
    },
    {
        id: 5,
        ad: "Flat White",
        kategori: "sicak-icecekler",
        fiyat: 330,
        aciklama: "Çift shot espresso ve ince süt köpüğü.",
        gorsel: "img/flat-white.jpg"
    },
    {
        id: 6,
        ad: "Mocha",
        kategori: "sicak-icecekler",
        fiyat: 350,
        aciklama: "Espresso, süt ve Belçika çikolatası.",
        gorsel: "img/mocha.jpg"
    },
    {
        id: 7,
        ad: "Caramel Macchiato",
        kategori: "sicak-icecekler",
        fiyat: 380,
        aciklama: "Vanilya, espresso, süt ve karamel sosu.",
        gorsel: "img/caramel-macchiato.jpg"
    },
    {
        id: 8,
        ad: "Türk Kahvesi",
        kategori: "sicak-icecekler",
        fiyat: 220,
        aciklama: "Geleneksel Türk kahvesi ve lokum.",
        gorsel: "img/turk-kahvesi.jpg"
    },
    {
        id: 9,
        ad: "Dibek Kahvesi",
        kategori: "sicak-icecekler",
        fiyat: 260,
        aciklama: "Yumuşak içimli geleneksel dibek kahvesi.",
        gorsel: "img/dibek-kahvesi.jpg"
    },
    {
        id: 10,
        ad: "Sıcak Çikolata",
        kategori: "sicak-icecekler",
        fiyat: 340,
        aciklama: "Gerçek çikolata ve sıcak süt.",
        gorsel: "img/sicak-cikolata.jpg"
    },
    {
        id: 11,
        ad: "Chai Tea Latte",
        kategori: "sicak-icecekler",
        fiyat: 360,
        aciklama: "Baharatlı siyah çay ve sıcak süt.",
        gorsel: "img/chai-tea-latte.jpg"
    },
    {
        id: 12,
        ad: "Demleme Çay",
        kategori: "sicak-icecekler",
        fiyat: 120,
        aciklama: "Taze demlenmiş Karadeniz çayı.",
        gorsel: "img/cay.jpg"
    }
];
urunler.push(
    {
        id: 13,
        ad: "Iced Latte",
        kategori: "soguk-icecekler",
        fiyat: 350,
        aciklama: "Espresso, soğuk süt ve buz.",
        gorsel: "img/iced-latte.jpg"
    },
    {
        id: 14,
        ad: "Cold Brew",
        kategori: "soguk-icecekler",
        fiyat: 390,
        aciklama: "Soğuk demleme yöntemiyle hazırlanan kahve.",
        gorsel: "img/cold-brew.jpg"
    },
    {
        id: 15,
        ad: "Iced Americano",
        kategori: "soguk-icecekler",
        fiyat: 290,
        aciklama: "Espresso, soğuk su ve buz.",
        gorsel: "img/iced-americano.jpg"
    },
    {
        id: 16,
        ad: "Iced Mocha",
        kategori: "soguk-icecekler",
        fiyat: 420,
        aciklama: "Espresso, soğuk süt ve Belçika çikolatası.",
        gorsel: "img/iced-mocha.jpg"
    },
    {
        id: 17,
        ad: "Caramel Frappe",
        kategori: "soguk-icecekler",
        fiyat: 460,
        aciklama: "Buzlu kahve, karamel sosu ve krema.",
        gorsel: "img/caramel-frappe.jpg"
    },
    {
        id: 18,
        ad: "Ev Yapımı Limonata",
        kategori: "soguk-icecekler",
        fiyat: 320,
        aciklama: "Taze limon, nane yaprakları ve buz.",
        gorsel: "img/limonata.jpg"
    },
    {
        id: 19,
        ad: "Çilekli Smoothie",
        kategori: "soguk-icecekler",
        fiyat: 450,
        aciklama: "Taze çilek ve yoğurt ile hazırlanan smoothie.",
        gorsel: "img/cilekli-smoothie.jpg"
    },
    {
        id: 20,
        ad: "Mango Smoothie",
        kategori: "soguk-icecekler",
        fiyat: 480,
        aciklama: "Tropikal mango, muz ve Hindistan cevizi sütü.",
        gorsel: "img/mango-smoothie.jpg"
    },
    {
        id: 21,
        ad: "Çikolatalı Milkshake",
        kategori: "soguk-icecekler",
        fiyat: 440,
        aciklama: "Çikolatalı dondurma, süt ve çikolata sosu.",
        gorsel: "img/cikolatali-milkshake.jpg"
    },
    {
        id: 22,
        ad: "Vanilla Milkshake",
        kategori: "soguk-icecekler",
        fiyat: 420,
        aciklama: "Vanilyalı dondurma, süt ve krema.",
        gorsel: "img/vanilla-milkshake.jpg"
    },
    {
        id: 23,
        ad: "Virgin Mojito",
        kategori: "soguk-icecekler",
        fiyat: 490,
        aciklama: "Taze nane, misket limonu, soda ve buz.",
        gorsel: "img/virgin-mojito.jpg"
    },
    {
        id: 24,
        ad: "Velmora Sunset Mocktail",
        kategori: "soguk-icecekler",
        fiyat: 590,
        aciklama: "Mango, portakal ve nar şurubuyla hazırlanan özel alkolsüz kokteyl.",
        gorsel: "img/velmora-sunset.jpg"
    }
);
urunler.push(
    {
        id: 25,
        ad: "Velmora Serpme Kahvaltı",
        kategori: "kahvaltilar",
        fiyat: 2450,
        aciklama: "İki kişilik zengin Ege ve Akdeniz kahvaltısı.",
        gorsel: "img/serpme-kahvalti.jpg"
    },
    {
        id: 26,
        ad: "Akdeniz Kahvaltı Tabağı",
        kategori: "kahvaltilar",
        fiyat: 890,
        aciklama: "Peynir çeşitleri, zeytin, yumurta ve taze sebzeler.",
        gorsel: "img/akdeniz-kahvalti.jpg"
    },
    {
        id: 27,
        ad: "Avokadolu Tost",
        kategori: "kahvaltilar",
        fiyat: 650,
        aciklama: "Ekşi mayalı ekmek, avokado ve poşe yumurta.",
        gorsel: "img/avokadolu-tost.jpg"
    },
    {
        id: 28,
        ad: "Eggs Benedict",
        kategori: "kahvaltilar",
        fiyat: 790,
        aciklama: "Poşe yumurta, kızarmış ekmek ve Hollandez sos.",
        gorsel: "img/eggs-benedict.jpg"
    },
    {
        id: 29,
        ad: "Somonlu Kruvasan",
        kategori: "kahvaltilar",
        fiyat: 850,
        aciklama: "Tereyağlı kruvasan, füme somon ve krem peynir.",
        gorsel: "img/somonlu-kruvasan.jpg"
    },
    {
        id: 30,
        ad: "Geleneksel Menemen",
        kategori: "kahvaltilar",
        fiyat: 490,
        aciklama: "Taze domates, yeşil biber ve çiftlik yumurtası.",
        gorsel: "img/menemen.jpg"
    },
    {
        id: 31,
        ad: "Sucuklu Yumurta",
        kategori: "kahvaltilar",
        fiyat: 590,
        aciklama: "Dana sucuk ve tereyağında pişirilmiş yumurta.",
        gorsel: "img/sucuklu-yumurta.jpg"
    },
    {
        id: 32,
        ad: "Üç Peynirli Omlet",
        kategori: "kahvaltilar",
        fiyat: 550,
        aciklama: "Cheddar, kaşar ve beyaz peynirli omlet.",
        gorsel: "img/peynirli-omlet.jpg"
    },
    {
        id: 33,
        ad: "Orman Meyveli Pancake",
        kategori: "kahvaltilar",
        fiyat: 690,
        aciklama: "Yumuşak pancake, orman meyveleri ve akçaağaç şurubu.",
        gorsel: "img/pancake.jpg"
    },
    {
        id: 34,
        ad: "Tropikal Granola Bowl",
        kategori: "kahvaltilar",
        fiyat: 620,
        aciklama: "Ev yapımı granola, yoğurt ve tropikal meyveler.",
        gorsel: "img/granola-bowl.jpg"
    },
    {
        id: 35,
        ad: "Fransız Kahvaltısı",
        kategori: "kahvaltilar",
        fiyat: 790,
        aciklama: "Kruvasan, reçel, tereyağı ve taze portakal suyu.",
        gorsel: "img/fransiz-kahvaltisi.jpg"
    },
    {
        id: 36,
        ad: "Velmora Royal Breakfast",
        kategori: "kahvaltilar",
        fiyat: 3490,
        aciklama: "İki kişilik özel kahvaltı, füme somon, seçkin peynirler ve taze meyveler.",
        gorsel: "img/royal-breakfast.jpg"
    }
);
urunler.push(
    {
        id: 37,
        ad: "Velmora Signature Burger",
        kategori: "burger-sandvicler",
        fiyat: 1190,
        aciklama: "200 gram dana köfte, özel Velmora sosu ve cheddar.",
        gorsel: "img/signature-burger.jpg"
    },
    {
        id: 38,
        ad: "Double Smash Burger",
        kategori: "burger-sandvicler",
        fiyat: 1090,
        aciklama: "İki dana köfte, çift cheddar ve karamelize soğan.",
        gorsel: "img/double-smash.jpg"
    },
    {
        id: 39,
        ad: "Truffle Burger",
        kategori: "burger-sandvicler",
        fiyat: 1390,
        aciklama: "Dana köfte, trüf mantarlı sos ve parmesan.",
        gorsel: "img/truffle-burger.jpg"
    },
    {
        id: 40,
        ad: "Classic Cheeseburger",
        kategori: "burger-sandvicler",
        fiyat: 790,
        aciklama: "Dana köfte, cheddar, turşu ve burger sosu.",
        gorsel: "img/cheeseburger.jpg"
    },
    {
        id: 41,
        ad: "BBQ Burger",
        kategori: "burger-sandvicler",
        fiyat: 990,
        aciklama: "Dana köfte, barbekü sosu ve çıtır soğan.",
        gorsel: "img/bbq-burger.jpg"
    },
    {
        id: 42,
        ad: "Crispy Chicken Burger",
        kategori: "burger-sandvicler",
        fiyat: 750,
        aciklama: "Çıtır tavuk, taze marul ve özel sos.",
        gorsel: "img/chicken-burger.jpg"
    },
    {
        id: 43,
        ad: "Akdeniz Vegan Burger",
        kategori: "burger-sandvicler",
        fiyat: 820,
        aciklama: "Bitkisel köfte, avokado ve közlenmiş sebzeler.",
        gorsel: "img/vegan-burger.jpg"
    },
    {
        id: 44,
        ad: "Steak Sandwich",
        kategori: "burger-sandvicler",
        fiyat: 1290,
        aciklama: "Dilimlenmiş dana bonfile, roka ve hardal sosu.",
        gorsel: "img/steak-sandwich.jpg"
    },
    {
        id: 45,
        ad: "Velmora Club Sandwich",
        kategori: "burger-sandvicler",
        fiyat: 890,
        aciklama: "Izgara tavuk, yumurta, cheddar ve taze sebzeler.",
        gorsel: "img/club-sandwich.jpg"
    },
    {
        id: 46,
        ad: "Füme Somon Sandviç",
        kategori: "burger-sandvicler",
        fiyat: 1090,
        aciklama: "Füme somon, krem peynir, roka ve avokado.",
        gorsel: "img/somon-sandvic.jpg"
    },
    {
        id: 47,
        ad: "Izgara Tavuklu Wrap",
        kategori: "burger-sandvicler",
        fiyat: 690,
        aciklama: "Izgara tavuk, renkli biberler ve özel yoğurt sosu.",
        gorsel: "img/tavuk-wrap.jpg"
    },
    {
        id: 48,
        ad: "İtalyan Panini",
        kategori: "burger-sandvicler",
        fiyat: 850,
        aciklama: "Mozzarella, pesto sos, domates ve fesleğen.",
        gorsel: "img/italyan-panini.jpg"
    }
);
urunler.push(
    {
        id: 49,
        ad: "Margherita Pizza",
        kategori: "pizza-makarnalar",
        fiyat: 790,
        aciklama: "Domates sosu, mozzarella ve taze fesleğen.",
        gorsel: "img/margherita.jpg"
    },
    {
        id: 50,
        ad: "Pepperoni Pizza",
        kategori: "pizza-makarnalar",
        fiyat: 990,
        aciklama: "Dana pepperoni, mozzarella ve özel domates sosu.",
        gorsel: "img/pepperoni.jpg"
    },
    {
        id: 51,
        ad: "Quattro Formaggi",
        kategori: "pizza-makarnalar",
        fiyat: 1090,
        aciklama: "Mozzarella, parmesan, gorgonzola ve cheddar.",
        gorsel: "img/quattro-formaggi.jpg"
    },
    {
        id: 52,
        ad: "Truffle Pizza",
        kategori: "pizza-makarnalar",
        fiyat: 1490,
        aciklama: "Trüf mantarı, mozzarella, parmesan ve mantar sosu.",
        gorsel: "img/truffle-pizza.jpg"
    },
    {
        id: 53,
        ad: "Akdeniz Pizza",
        kategori: "pizza-makarnalar",
        fiyat: 890,
        aciklama: "Zeytin, közlenmiş sebzeler, beyaz peynir ve roka.",
        gorsel: "img/akdeniz-pizza.jpg"
    },
    {
        id: 54,
        ad: "Velmora Seafood Pizza",
        kategori: "pizza-makarnalar",
        fiyat: 1690,
        aciklama: "Karides, kalamar, mozzarella ve sarımsaklı sos.",
        gorsel: "img/seafood-pizza.jpg"
    },
    {
        id: 55,
        ad: "Fettuccine Alfredo",
        kategori: "pizza-makarnalar",
        fiyat: 890,
        aciklama: "Kremalı parmesan soslu fettuccine makarna.",
        gorsel: "img/fettuccine-alfredo.jpg"
    },
    {
        id: 56,
        ad: "Spaghetti Bolognese",
        kategori: "pizza-makarnalar",
        fiyat: 950,
        aciklama: "Dana kıymalı domates sosu ve parmesan.",
        gorsel: "img/spaghetti-bolognese.jpg"
    },
    {
        id: 57,
        ad: "Penne Arrabbiata",
        kategori: "pizza-makarnalar",
        fiyat: 690,
        aciklama: "Acılı domates sosu, sarımsak ve taze fesleğen.",
        gorsel: "img/penne-arrabbiata.jpg"
    },
    {
        id: 58,
        ad: "Pesto Linguine",
        kategori: "pizza-makarnalar",
        fiyat: 850,
        aciklama: "Taze fesleğenli pesto sos, çam fıstığı ve parmesan.",
        gorsel: "img/pesto-linguine.jpg"
    },
    {
        id: 59,
        ad: "Karidesli Linguine",
        kategori: "pizza-makarnalar",
        fiyat: 1390,
        aciklama: "Karides, sarımsak, zeytinyağı ve limon sosu.",
        gorsel: "img/karidesli-linguine.jpg"
    },
    {
        id: 60,
        ad: "Velmora Truffle Ravioli",
        kategori: "pizza-makarnalar",
        fiyat: 1590,
        aciklama: "Peynir dolgulu ravioli, trüf sosu ve parmesan.",
        gorsel: "img/truffle-ravioli.jpg"
    }
);
urunler.push(
    {
        id: 61,
        ad: "Sezar Salata",
        kategori: "salata-atistirmaliklar",
        fiyat: 690,
        aciklama: "Izgara tavuk, marul, parmesan ve Sezar sosu.",
        gorsel: "img/sezar-salata.jpg"
    },
    {
        id: 62,
        ad: "Akdeniz Salatası",
        kategori: "salata-atistirmaliklar",
        fiyat: 590,
        aciklama: "Taze yeşillikler, zeytin, domates ve beyaz peynir.",
        gorsel: "img/akdeniz-salata.jpg"
    },
    {
        id: 63,
        ad: "Avokado ve Kinoa Salatası",
        kategori: "salata-atistirmaliklar",
        fiyat: 790,
        aciklama: "Kinoa, avokado, renkli sebzeler ve limon sosu.",
        gorsel: "img/kinoa-salata.jpg"
    },
    {
        id: 64,
        ad: "Izgara Somon Salatası",
        kategori: "salata-atistirmaliklar",
        fiyat: 1190,
        aciklama: "Izgara somon, roka, avokado ve nar taneleri.",
        gorsel: "img/somon-salata.jpg"
    },
    {
        id: 65,
        ad: "Burrata Salatası",
        kategori: "salata-atistirmaliklar",
        fiyat: 990,
        aciklama: "İtalyan burrata peyniri, domates ve fesleğen.",
        gorsel: "img/burrata-salata.jpg"
    },
    {
        id: 66,
        ad: "Trüflü Parmesan Patates",
        kategori: "salata-atistirmaliklar",
        fiyat: 490,
        aciklama: "Çıtır patates, trüf yağı ve rendelenmiş parmesan.",
        gorsel: "img/truflu-patates.jpg"
    },
    {
        id: 67,
        ad: "Mozzarella Sticks",
        kategori: "salata-atistirmaliklar",
        fiyat: 450,
        aciklama: "Çıtır kaplamalı mozzarella ve domates sosu.",
        gorsel: "img/mozzarella-sticks.jpg"
    },
    {
        id: 68,
        ad: "Crispy Chicken Bites",
        kategori: "salata-atistirmaliklar",
        fiyat: 590,
        aciklama: "Çıtır tavuk parçaları ve özel dip soslar.",
        gorsel: "img/chicken-bites.jpg"
    },
    {
        id: 69,
        ad: "Velmora Nachos",
        kategori: "salata-atistirmaliklar",
        fiyat: 690,
        aciklama: "Mısır cipsi, cheddar, jalapeno ve guacamole.",
        gorsel: "img/nachos.jpg"
    },
    {
        id: 70,
        ad: "Çıtır Kalamar",
        kategori: "salata-atistirmaliklar",
        fiyat: 890,
        aciklama: "Altın renginde kızartılmış kalamar ve tarator sos.",
        gorsel: "img/kalamar.jpg"
    },
    {
        id: 71,
        ad: "Tereyağlı Jumbo Karides",
        kategori: "salata-atistirmaliklar",
        fiyat: 1290,
        aciklama: "Sarımsak ve tereyağı ile hazırlanan jumbo karides.",
        gorsel: "img/jumbo-karides.jpg"
    },
    {
        id: 72,
        ad: "Velmora Royal Atıştırmalık Tabağı",
        kategori: "salata-atistirmaliklar",
        fiyat: 1790,
        aciklama: "Çıtır tavuk, kalamar, mozzarella, patates ve özel soslar.",
        gorsel: "img/royal-atistirmalik.jpg"
    }
);
urunler.push(
    {
        id: 73,
        ad: "San Sebastian Cheesecake",
        kategori: "tatlilar",
        fiyat: 590,
        aciklama: "Kremamsı cheesecake ve Belçika çikolatası.",
        gorsel: "img/san-sebastian.jpg"
    },
    {
        id: 74,
        ad: "İtalyan Tiramisu",
        kategori: "tatlilar",
        fiyat: 550,
        aciklama: "Mascarpone kreması, espresso ve kakao.",
        gorsel: "img/tiramisu.jpg"
    },
    {
        id: 75,
        ad: "Belçika Çikolatalı Brownie",
        kategori: "tatlilar",
        fiyat: 490,
        aciklama: "Yoğun çikolatalı brownie ve vanilyalı dondurma.",
        gorsel: "img/brownie.jpg"
    },
    {
        id: 76,
        ad: "Velmora Royal Waffle",
        kategori: "tatlilar",
        fiyat: 790,
        aciklama: "Taze meyveler, Belçika çikolatası ve dondurma.",
        gorsel: "img/royal-waffle.jpg"
    },
    {
        id: 77,
        ad: "Çikolatalı Sufle",
        kategori: "tatlilar",
        fiyat: 590,
        aciklama: "Akışkan çikolata dolgusu ve vanilyalı dondurma.",
        gorsel: "img/sufle.jpg"
    },
    {
        id: 78,
        ad: "Lotus Cheesecake",
        kategori: "tatlilar",
        fiyat: 620,
        aciklama: "Karamelize bisküvi ve özel cheesecake kreması.",
        gorsel: "img/lotus-cheesecake.jpg"
    },
    {
        id: 79,
        ad: "Dubai Çikolatalı Pasta",
        kategori: "tatlilar",
        fiyat: 890,
        aciklama: "Antep fıstığı, çıtır kadayıf ve sütlü çikolata.",
        gorsel: "img/dubai-pasta.jpg"
    },
    {
        id: 80,
        ad: "Fransız Creme Brulee",
        kategori: "tatlilar",
        fiyat: 690,
        aciklama: "Vanilyalı krema ve karamelize şeker tabakası.",
        gorsel: "img/creme-brulee.jpg"
    },
    {
        id: 81,
        ad: "Antep Fıstıklı Baklava",
        kategori: "tatlilar",
        fiyat: 650,
        aciklama: "Tereyağlı geleneksel Antep fıstıklı baklava.",
        gorsel: "img/baklava.jpg"
    },
    {
        id: 82,
        ad: "Tropikal Meyve Tabağı",
        kategori: "tatlilar",
        fiyat: 990,
        aciklama: "Mango, ananas, ejder meyvesi ve mevsim meyveleri.",
        gorsel: "img/meyve-tabagi.jpg"
    },
    {
        id: 83,
        ad: "İtalyan Gelato",
        kategori: "tatlilar",
        fiyat: 450,
        aciklama: "Üç top özel İtalyan usulü dondurma.",
        gorsel: "img/gelato.jpg"
    },
    {
        id: 84,
        ad: "Velmora Signature Dessert",
        kategori: "tatlilar",
        fiyat: 1490,
        aciklama: "Çikolata, Antep fıstığı ve özel tatlılardan oluşan şef tabağı.",
        gorsel: "img/signature-dessert.jpg"
    }
);
urunler.push(
    {
        id: 85,
        ad: "Efes Pilsen 50 cl",
        kategori: "biralar",
        fiyat: 490,
        aciklama: "Soğuk servis edilen klasik lager bira.",
        gorsel: "img/efes-pilsen.jpg"
    },
    {
        id: 86,
        ad: "Efes Malt 50 cl",
        kategori: "biralar",
        fiyat: 520,
        aciklama: "Yüzde yüz malt bira.",
        gorsel: "img/efes-malt.jpg"
    },
    {
        id: 87,
        ad: "Bomonti Filtresiz 50 cl",
        kategori: "biralar",
        fiyat: 590,
        aciklama: "Filtresiz ve yoğun aromalı bira.",
        gorsel: "img/bomonti-filtresiz.jpg"
    },
    {
        id: 88,
        ad: "Tuborg Gold 50 cl",
        kategori: "biralar",
        fiyat: 490,
        aciklama: "Altın renkli klasik lager bira.",
        gorsel: "img/tuborg-gold.jpg"
    },
    {
        id: 89,
        ad: "Carlsberg 50 cl",
        kategori: "biralar",
        fiyat: 590,
        aciklama: "Danimarka tarzı premium lager.",
        gorsel: "img/carlsberg.jpg"
    },
    {
        id: 90,
        ad: "Heineken 33 cl",
        kategori: "biralar",
        fiyat: 650,
        aciklama: "Hollanda menşeli premium lager.",
        gorsel: "img/heineken.jpg"
    },
    {
        id: 91,
        ad: "Corona Extra 33 cl",
        kategori: "biralar",
        fiyat: 750,
        aciklama: "Meksika birası, lime dilimi ile servis edilir.",
        gorsel: "img/corona.jpg"
    },
    {
        id: 92,
        ad: "Budweiser 33 cl",
        kategori: "biralar",
        fiyat: 690,
        aciklama: "Amerikan tarzı lager bira.",
        gorsel: "img/budweiser.jpg"
    },
    {
        id: 93,
        ad: "Beck's 33 cl",
        kategori: "biralar",
        fiyat: 650,
        aciklama: "Alman tarzı pilsner bira.",
        gorsel: "img/becks.jpg"
    },
    {
        id: 94,
        ad: "Hoegaarden 33 cl",
        kategori: "biralar",
        fiyat: 790,
        aciklama: "Belçika tarzı aromatik buğday birası.",
        gorsel: "img/hoegaarden.jpg"
    },
    {
        id: 95,
        ad: "Guinness Draught 44 cl",
        kategori: "biralar",
        fiyat: 990,
        aciklama: "İrlanda menşeli koyu renkli stout bira.",
        gorsel: "img/guinness.jpg"
    },
    {
        id: 96,
        ad: "Duvel 33 cl",
        kategori: "biralar",
        fiyat: 1190,
        aciklama: "Belçika menşeli güçlü karakterli golden ale.",
        gorsel: "img/duvel.jpg"
    }
);
urunler.push(
    {
        id: 97,
        ad: "Kavaklıdere Selection Kırmızı 75 cl",
        kategori: "saraplar",
        fiyat: 3490,
        aciklama: "Dolgun gövdeli yerli kırmızı şarap.",
        gorsel: "img/kavaklidere-selection.jpg"
    },
    {
        id: 98,
        ad: "Doluca Sarafin Merlot 75 cl",
        kategori: "saraplar",
        fiyat: 4290,
        aciklama: "Meyvemsi aromalara sahip kırmızı şarap.",
        gorsel: "img/sarafin-merlot.jpg"
    },
    {
        id: 99,
        ad: "Doluca Sarafin Chardonnay 75 cl",
        kategori: "saraplar",
        fiyat: 4290,
        aciklama: "Zengin aromalı premium beyaz şarap.",
        gorsel: "img/sarafin-chardonnay.jpg"
    },
    {
        id: 100,
        ad: "Kavaklıdere Egeo Rosé 75 cl",
        kategori: "saraplar",
        fiyat: 3790,
        aciklama: "Meyvemsi ve ferah roze şarap.",
        gorsel: "img/egeo-rose.jpg"
    },
    {
        id: 101,
        ad: "Whispering Angel Rosé 75 cl",
        kategori: "saraplar",
        fiyat: 7490,
        aciklama: "Fransız Provence bölgesinden premium roze.",
        gorsel: "img/whispering-angel.jpg"
    },
    {
        id: 102,
        ad: "Cloudy Bay Sauvignon Blanc 75 cl",
        kategori: "saraplar",
        fiyat: 8990,
        aciklama: "Yeni Zelanda menşeli aromatik beyaz şarap.",
        gorsel: "img/cloudy-bay.jpg"
    },
    {
        id: 103,
        ad: "Antinori Tignanello 75 cl",
        kategori: "saraplar",
        fiyat: 24990,
        aciklama: "Toskana bölgesinden prestijli kırmızı şarap.",
        gorsel: "img/tignanello.jpg"
    },
    {
        id: 104,
        ad: "Moët & Chandon Brut Impérial 75 cl",
        kategori: "saraplar",
        fiyat: 12990,
        aciklama: "Fransız klasik brut şampanya.",
        gorsel: "img/moet-brut.jpg"
    },
    {
        id: 105,
        ad: "Moët & Chandon Rosé Impérial 75 cl",
        kategori: "saraplar",
        fiyat: 15990,
        aciklama: "Kırmızı meyve aromalı roze şampanya.",
        gorsel: "img/moet-rose.jpg"
    },
    {
        id: 106,
        ad: "Veuve Clicquot Brut 75 cl",
        kategori: "saraplar",
        fiyat: 14990,
        aciklama: "Fransız premium brut şampanya.",
        gorsel: "img/veuve-clicquot.jpg"
    },
    {
        id: 107,
        ad: "Dom Pérignon Vintage 75 cl",
        kategori: "saraplar",
        fiyat: 39990,
        aciklama: "Özel rekolteli prestij şampanyası.",
        gorsel: "img/dom-perignon.jpg"
    },
    {
        id: 108,
        ad: "Louis Roederer Cristal 75 cl",
        kategori: "saraplar",
        fiyat: 59990,
        aciklama: "Louis Roederer prestij serisi şampanya.",
        gorsel: "img/louis-roederer-cristal.jpg"
    }
);urunler.push(
    {
        id: 109,
        ad: "Classic Mojito",
        kategori: "kokteyller",
        fiyat: 890,
        aciklama: "Bacardi Carta Blanca, taze nane ve lime.",
        gorsel: "img/mojito.jpg"
    },
    {
        id: 110,
        ad: "Premium Margarita",
        kategori: "kokteyller",
        fiyat: 1290,
        aciklama: "Patron Silver, Cointreau ve taze lime.",
        gorsel: "img/margarita.jpg"
    },
    {
        id: 111,
        ad: "Espresso Martini",
        kategori: "kokteyller",
        fiyat: 1190,
        aciklama: "Grey Goose, Kahlua ve taze espresso.",
        gorsel: "img/espresso-martini.jpg"
    },
    {
        id: 112,
        ad: "Classic Negroni",
        kategori: "kokteyller",
        fiyat: 1090,
        aciklama: "Tanqueray, Campari ve kırmızı vermut.",
        gorsel: "img/negroni.jpg"
    },
    {
        id: 113,
        ad: "Aperol Spritz",
        kategori: "kokteyller",
        fiyat: 990,
        aciklama: "Aperol, prosecco, soda ve portakal.",
        gorsel: "img/aperol-spritz.jpg"
    },
    {
        id: 114,
        ad: "Premium Old Fashioned",
        kategori: "kokteyller",
        fiyat: 1490,
        aciklama: "Woodford Reserve, Angostura ve portakal.",
        gorsel: "img/old-fashioned.jpg"
    },
    {
        id: 115,
        ad: "Long Island Iced Tea",
        kategori: "kokteyller",
        fiyat: 1390,
        aciklama: "Absolut, Gordon's, Bacardi, tekila ve narenciye.",
        gorsel: "img/long-island.jpg"
    },
    {
        id: 116,
        ad: "Pornstar Martini",
        kategori: "kokteyller",
        fiyat: 1290,
        aciklama: "Absolut Vanilia, çarkıfelek meyvesi ve prosecco.",
        gorsel: "img/pornstar-martini.jpg"
    },
    {
        id: 117,
        ad: "Tropical Pina Colada",
        kategori: "kokteyller",
        fiyat: 1090,
        aciklama: "Bacardi, Hindistan cevizi ve ananas.",
        gorsel: "img/pina-colada.jpg"
    },
    {
        id: 118,
        ad: "Luxury Whiskey Sour",
        kategori: "kokteyller",
        fiyat: 1390,
        aciklama: "Maker's Mark, limon ve aromatik bitter.",
        gorsel: "img/whiskey-sour.jpg"
    },
    {
        id: 119,
        ad: "Velmora Sunset Signature",
        kategori: "kokteyller",
        fiyat: 1890,
        aciklama: "Belvedere, tropikal meyveler ve özel Velmora aroması.",
        gorsel: "img/velmora-sunset.jpg"
    },
    {
        id: 120,
        ad: "Velmora Royal Champagne Cocktail",
        kategori: "kokteyller",
        fiyat: 3490,
        aciklama: "Moet & Chandon, Hennessy ve özel narenciye aroması.",
        gorsel: "img/royal-champagne-cocktail.jpg"
    }
);
urunler.push(
    {
        id: 121,
        ad: "Johnnie Walker Red Label 5 cl",
        kategori: "viskiler",
        fiyat: 690,
        aciklama: "İskoç harman viskisi.",
        gorsel: "img/red-label.jpg"
    },
    {
        id: 122,
        ad: "Johnnie Walker Black Label 5 cl",
        kategori: "viskiler",
        fiyat: 990,
        aciklama: "12 yıllık İskoç harman viskisi.",
        gorsel: "img/black-label.jpg"
    },
    {
        id: 123,
        ad: "Jack Daniel's Old No. 7 5 cl",
        kategori: "viskiler",
        fiyat: 890,
        aciklama: "Klasik Tennessee viskisi.",
        gorsel: "img/jack-daniels.jpg"
    },
    {
        id: 124,
        ad: "Chivas Regal 12 5 cl",
        kategori: "viskiler",
        fiyat: 1090,
        aciklama: "12 yıllık İskoç harman viskisi.",
        gorsel: "img/chivas-12.jpg"
    },
    {
        id: 125,
        ad: "Chivas Regal 18 5 cl",
        kategori: "viskiler",
        fiyat: 1790,
        aciklama: "18 yıllık premium İskoç viskisi.",
        gorsel: "img/chivas-18.jpg"
    },
    {
        id: 126,
        ad: "Jameson Irish Whiskey 5 cl",
        kategori: "viskiler",
        fiyat: 890,
        aciklama: "Üç kez damıtılmış İrlanda viskisi.",
        gorsel: "img/jameson.jpg"
    },
    {
        id: 127,
        ad: "Glenfiddich 15 5 cl",
        kategori: "viskiler",
        fiyat: 1990,
        aciklama: "15 yıllık single malt İskoç viskisi.",
        gorsel: "img/glenfiddich-15.jpg"
    },
    {
        id: 128,
        ad: "Lagavulin 16 5 cl",
        kategori: "viskiler",
        fiyat: 2490,
        aciklama: "Yoğun isli karaktere sahip single malt viski.",
        gorsel: "img/lagavulin-16.jpg"
    },
    {
        id: 129,
        ad: "The Macallan 18 5 cl",
        kategori: "viskiler",
        fiyat: 5990,
        aciklama: "18 yıllık premium single malt İskoç viskisi.",
        gorsel: "img/macallan-18.jpg"
    },
    {
        id: 130,
        ad: "Johnnie Walker Blue Label 70 cl",
        kategori: "viskiler",
        fiyat: 49990,
        aciklama: "Johnnie Walker prestij serisi, şişe servis.",
        gorsel: "img/blue-label.jpg"
    },
    {
        id: 131,
        ad: "Royal Salute 21 70 cl",
        kategori: "viskiler",
        fiyat: 59990,
        aciklama: "21 yıllık lüks İskoç harman viskisi, şişe servis.",
        gorsel: "img/royal-salute.jpg"
    },
    {
        id: 132,
        ad: "The Macallan 25 70 cl",
        kategori: "viskiler",
        fiyat: 249990,
        aciklama: "25 yıllık prestij single malt viski, şişe servis.",
        gorsel: "img/macallan-25.jpg"
    }
);urunler.push(
    {
        id: 133,
        ad: "Yeni Rakı 8 cl",
        kategori: "rakilar",
        fiyat: 690,
        aciklama: "Klasik Yeni Rakı, duble servis.",
        gorsel: "img/yeni-raki-duble.jpg"
    },
    {
        id: 134,
        ad: "Yeni Rakı 70 cl",
        kategori: "rakilar",
        fiyat: 5490,
        aciklama: "Klasik Yeni Rakı, şişe servis.",
        gorsel: "img/yeni-raki-70.jpg"
    },
    {
        id: 135,
        ad: "Yeni Rakı Yeni Seri 70 cl",
        kategori: "rakilar",
        fiyat: 6490,
        aciklama: "Yeni Seri rakı, şişe servis.",
        gorsel: "img/yeni-raki-yeni-seri.jpg"
    },
    {
        id: 136,
        ad: "Yeni Rakı Âlâ 70 cl",
        kategori: "rakilar",
        fiyat: 8490,
        aciklama: "Yeni Rakı premium serisi.",
        gorsel: "img/yeni-raki-ala.jpg"
    },
    {
        id: 137,
        ad: "Tekirdağ Rakısı 8 cl",
        kategori: "rakilar",
        fiyat: 790,
        aciklama: "Klasik Tekirdağ Rakısı, duble servis.",
        gorsel: "img/tekirdag-duble.jpg"
    },
    {
        id: 138,
        ad: "Tekirdağ Altın Seri 70 cl",
        kategori: "rakilar",
        fiyat: 7990,
        aciklama: "Tekirdağ Rakısı Altın Seri, şişe servis.",
        gorsel: "img/tekirdag-altin.jpg"
    },
    {
        id: 139,
        ad: "Tekirdağ No. 10 70 cl",
        kategori: "rakilar",
        fiyat: 12990,
        aciklama: "Tekirdağ premium rakı serisi.",
        gorsel: "img/tekirdag-no10.jpg"
    },
    {
        id: 140,
        ad: "Beylerbeyi Göbek 8 cl",
        kategori: "rakilar",
        fiyat: 1190,
        aciklama: "Beylerbeyi Göbek Rakısı, duble servis.",
        gorsel: "img/beylerbeyi-duble.jpg"
    },
    {
        id: 141,
        ad: "Beylerbeyi Göbek 70 cl",
        kategori: "rakilar",
        fiyat: 9990,
        aciklama: "Beylerbeyi Göbek Rakısı, şişe servis.",
        gorsel: "img/beylerbeyi-gobek.jpg"
    },
    {
        id: 142,
        ad: "Efe Gold 70 cl",
        kategori: "rakilar",
        fiyat: 7490,
        aciklama: "Efe Rakı Gold serisi, şişe servis.",
        gorsel: "img/efe-gold.jpg"
    },
    {
        id: 143,
        ad: "Efe 5 Yıllık 70 cl",
        kategori: "rakilar",
        fiyat: 14990,
        aciklama: "Beş yıl dinlendirilmiş özel seri rakı.",
        gorsel: "img/efe-5-yillik.jpg"
    },
    {
        id: 144,
        ad: "Kulüp Rakısı 70 cl",
        kategori: "rakilar",
        fiyat: 8990,
        aciklama: "Geleneksel Kulüp Rakısı, şişe servis.",
        gorsel: "img/kulup-rakisi.jpg"
    }
);
urunler.push(
    {
        id: 145,
        ad: "Yeni Rakı Uzun Demleme 70 cl",
        kategori: "rakilar",
        fiyat: 10990,
        aciklama: "Yeni Rakı özel üretim serisi.",
        gorsel: "img/uzun-demleme.jpg"
    },
    {
        id: 146,
        ad: "Yeni Rakı 100 cl",
        kategori: "rakilar",
        fiyat: 7990,
        aciklama: "Klasik Yeni Rakı, bir litrelik şişe.",
        gorsel: "img/yeni-raki-100.jpg"
    },
    {
        id: 147,
        ad: "Tekirdağ Altın Seri 100 cl",
        kategori: "rakilar",
        fiyat: 11990,
        aciklama: "Altın Seri, bir litrelik şişe servis.",
        gorsel: "img/tekirdag-altin-100.jpg"
    },
    {
        id: 148,
        ad: "Beylerbeyi Göbek 100 cl",
        kategori: "rakilar",
        fiyat: 14990,
        aciklama: "Beylerbeyi Göbek, bir litrelik şişe.",
        gorsel: "img/beylerbeyi-gobek-100.jpg"
    },
    {
        id: 149,
        ad: "Beylerbeyi Teragold 70 cl",
        kategori: "rakilar",
        fiyat: 12990,
        aciklama: "Beylerbeyi özel seri rakı.",
        gorsel: "img/beylerbeyi-teragold.jpg"
    },
    {
        id: 150,
        ad: "Beylerbeyi Mavi 70 cl",
        kategori: "rakilar",
        fiyat: 7490,
        aciklama: "Beylerbeyi Mavi serisi rakı.",
        gorsel: "img/beylerbeyi-mavi.jpg"
    },
    {
        id: 151,
        ad: "Efe Yaş Üzüm 70 cl",
        kategori: "rakilar",
        fiyat: 6990,
        aciklama: "Yaş üzümden üretilen Efe Rakı.",
        gorsel: "img/efe-yas-uzum.jpg"
    },
    {
        id: 152,
        ad: "Efe Kara Efe 70 cl",
        kategori: "rakilar",
        fiyat: 8990,
        aciklama: "Efe Rakı özel üretim serisi.",
        gorsel: "img/kara-efe.jpg"
    },
    {
        id: 153,
        ad: "Sarı Zeybek 70 cl",
        kategori: "rakilar",
        fiyat: 9490,
        aciklama: "Sarı Zeybek rakı, şişe servis.",
        gorsel: "img/sari-zeybek.jpg"
    },
    {
        id: 154,
        ad: "Sarı Zeybek 3 Meşe 70 cl",
        kategori: "rakilar",
        fiyat: 13990,
        aciklama: "Meşe fıçılarda dinlendirilen özel seri.",
        gorsel: "img/sari-zeybek-3-mese.jpg"
    },
    {
        id: 155,
        ad: "Saki Siyah Üzüm 70 cl",
        kategori: "rakilar",
        fiyat: 9990,
        aciklama: "Siyah üzümden üretilen özel rakı.",
        gorsel: "img/saki-siyah-uzum.jpg"
    },
    {
        id: 156,
        ad: "Mercan Rakı 70 cl",
        kategori: "rakilar",
        fiyat: 5490,
        aciklama: "Mercan Rakı, klasik şişe servis.",
        gorsel: "img/mercan-raki.jpg"
    }
);
urunler.push(
    {
        id: 157,
        ad: "Absolut Vodka 5 cl",
        kategori: "diger-alkoller",
        fiyat: 790,
        aciklama: "İsveç menşeli klasik votka.",
        gorsel: "img/absolut.jpg"
    },
    {
        id: 158,
        ad: "Grey Goose 70 cl",
        kategori: "diger-alkoller",
        fiyat: 17990,
        aciklama: "Fransız premium votka, şişe servis.",
        gorsel: "img/grey-goose.jpg"
    },
    {
        id: 159,
        ad: "Belvedere Vodka 70 cl",
        kategori: "diger-alkoller",
        fiyat: 19990,
        aciklama: "Polonya menşeli premium votka.",
        gorsel: "img/belvedere.jpg"
    },
    {
        id: 160,
        ad: "Tanqueray London Dry Gin 5 cl",
        kategori: "diger-alkoller",
        fiyat: 890,
        aciklama: "Klasik London Dry cin.",
        gorsel: "img/tanqueray.jpg"
    },
    {
        id: 161,
        ad: "Hendrick's Gin 70 cl",
        kategori: "diger-alkoller",
        fiyat: 18990,
        aciklama: "Salatalık ve gül aromalı İskoç cini.",
        gorsel: "img/hendricks.jpg"
    },
    {
        id: 162,
        ad: "Monkey 47 Gin 50 cl",
        kategori: "diger-alkoller",
        fiyat: 24990,
        aciklama: "47 botanik bileşenli Alman cini.",
        gorsel: "img/monkey-47.jpg"
    },
    {
        id: 163,
        ad: "Bacardi Carta Blanca 5 cl",
        kategori: "diger-alkoller",
        fiyat: 790,
        aciklama: "Klasik beyaz rom.",
        gorsel: "img/bacardi.jpg"
    },
    {
        id: 164,
        ad: "Captain Morgan Spiced Gold 5 cl",
        kategori: "diger-alkoller",
        fiyat: 890,
        aciklama: "Baharat ve vanilya aromalı rom bazlı içki.",
        gorsel: "img/captain-morgan.jpg"
    },
    {
        id: 165,
        ad: "Ron Zacapa 23 70 cl",
        kategori: "diger-alkoller",
        fiyat: 29990,
        aciklama: "Guatemala menşeli premium rom.",
        gorsel: "img/ron-zacapa.jpg"
    },
    {
        id: 166,
        ad: "Patron Silver 5 cl",
        kategori: "diger-alkoller",
        fiyat: 1490,
        aciklama: "Mavi agavdan üretilen premium tekila.",
        gorsel: "img/patron-silver.jpg"
    },
    {
        id: 167,
        ad: "Don Julio 1942 70 cl",
        kategori: "diger-alkoller",
        fiyat: 79990,
        aciklama: "Meksika menşeli prestij anejo tekila.",
        gorsel: "img/don-julio-1942.jpg"
    },
    {
        id: 168,
        ad: "Clase Azul Reposado 70 cl",
        kategori: "diger-alkoller",
        fiyat: 99990,
        aciklama: "Özel seramik şişesinde premium tekila.",
        gorsel: "img/clase-azul.jpg"
    }
);