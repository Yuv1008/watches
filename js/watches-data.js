const watchesData = [
  // ===== OMEGA =====
  {
    id: 1, brand: "Omega", name: "Seamaster 300M", ref: "210.30.42.20.01.001",
    price: 5800, priceDisplay: "$5,800", year: 2023,
    movement: "Co-Axial Master Chronometer Cal. 8800",
    caseMaterial: "Stainless Steel", caseDiameter: "42mm",
    waterResistance: "300m", dial: "Blue Wave", strap: "Blue Rubber",
    image: "assets/img/seam.webp",
    description: "The Seamaster 300M is the quintessential diver's watch, born from the ocean and refined through decades of maritime adventure. A true icon of precision engineering and bold design.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "Absolutely stunning piece. The blue dial catches light beautifully.", author: "A. Martinez" },
      { stars: 5, text: "Best dive watch for the price. Bulletproof reliability.", author: "J. Chen" }
    ]
  },
  {
    id: 2, brand: "Omega", name: "Speedmaster Moonwatch", ref: "310.30.42.50.01.001",
    price: 6500, priceDisplay: "$6,500", year: 2023,
    movement: "Manual Winding Cal. 3861",
    caseMaterial: "Stainless Steel", caseDiameter: "42mm",
    waterResistance: "50m", dial: "Matte Black", strap: "Black Leather",
    image: "assets/img/moon.avif",
    description: "The watch that went to the moon. NASA-qualified and historically significant, the Speedmaster Moonwatch is the most celebrated chronograph in horological history.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Hodinkee Shop", url: "https://shop.hodinkee.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The legend. Every watch enthusiast needs one.", author: "R. Williams" },
      { stars: 5, text: "Wearing a piece of history. Magnificent.", author: "D. Park" }
    ]
  },
  {
    id: 3, brand: "Omega", name: "Constellation Manhattan", ref: "131.10.39.60.02.001",
    price: 4200, priceDisplay: "$4,200", year: 2022,
    movement: "Co-Axial Master Chronometer Cal. 8700",
    caseMaterial: "Stainless Steel", caseDiameter: "39mm",
    waterResistance: "100m", dial: "Silver Guilloche", strap: "Stainless Bracelet",
    image: "assets/img/man.webp",
    description: "Elegant and assertive, the Constellation Manhattan embodies metropolitan sophistication with its signature claws and pie-pan dial.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "My everyday luxury companion. Timeless design.", author: "S. Laurent" },
      { stars: 4, text: "Stunning dial, comfortable bracelet. Highly recommend.", author: "M. Tanaka" }
    ]
  },
  {
    id: 4, brand: "Omega", name: "De Ville Hour Vision", ref: "433.10.41.21.02.001",
    price: 8900, priceDisplay: "$8,900", year: 2023,
    movement: "Co-Axial Master Chronometer Cal. 8500",
    caseMaterial: "Stainless Steel", caseDiameter: "41mm",
    waterResistance: "150m", dial: "Blue Annual Calendar", strap: "Blue Leather",
    image: "assets/img/hour.jpeg",
    description: "The De Ville Hour Vision is a testament to horological transparency, featuring a see-through case that reveals the master chronometer movement within.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "The movement visible through the case is breathtaking.", author: "P. Hoffmann" },
      { stars: 5, text: "A true connoisseur's watch. Exquisite.", author: "L. Dubois" }
    ]
  },
  {
    id: 5, brand: "Omega", name: "Aqua Terra 150M", ref: "220.10.41.21.02.004",
    price: 5200, priceDisplay: "$5,200", year: 2023,
    movement: "Co-Axial Master Chronometer Cal. 8900",
    caseMaterial: "Stainless Steel", caseDiameter: "41mm",
    waterResistance: "150m", dial: "Green Teak", strap: "Green Leather",
    image: "assets/img/aqua.jpg",
    description: "Born at the crossroads of sea and land, the Aqua Terra blends sporty elegance with exceptional timekeeping performance.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The green dial is gorgeous. Versatile for any occasion.", author: "K. Andersen" },
      { stars: 4, text: "Perfect office-to-dive watch.", author: "T. Richardson" }
    ]
  },
  {
    id: 6, brand: "Omega", name: "Speedmaster Dark Side", ref: "311.92.44.51.01.003",
    price: 12000, priceDisplay: "$12,000", year: 2022,
    movement: "Manual Cal. 9300", caseMaterial: "Black Ceramic", caseDiameter: "44mm",
    waterResistance: "50m", dial: "Black Ceramic", strap: "Black Leather",
    image: "assets/img/dark.jpg",
    description: "Pure darkness meets pure precision. The Dark Side of the Moon is a masterpiece in black ceramic — dramatic, bold, and technically superior.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Hodinkee Shop", url: "https://shop.hodinkee.com" }
    ],
    reviews: [
      { stars: 5, text: "Absolutely unique. The all-black ceramic is incredible.", author: "V. Petrov" },
      { stars: 5, text: "Head-turner every single time.", author: "N. Johansson" }
    ]
  },
  {
    id: 7, brand: "Omega", name: "Planet Ocean 600M", ref: "215.30.44.21.01.001",
    price: 9800, priceDisplay: "$9,800", year: 2023,
    movement: "Co-Axial Master Chronometer Cal. 8900",
    caseMaterial: "Stainless Steel", caseDiameter: "43.5mm",
    waterResistance: "600m", dial: "Blue", strap: "Blue Rubber",
    image: "assets/img/planet.jpg",
    description: "Engineered for the deep. The Planet Ocean 600M is a professional dive instrument of extraordinary capability and striking beauty.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Dived to 200m with this. Absolute tank.", author: "C. Rodriguez" },
      { stars: 5, text: "The helium escape valve is a nice touch.", author: "E. Thompson" }
    ]
  },
  {
    id: 8, brand: "Omega", name: "Globemaster Annual Calendar", ref: "130.33.41.22.11.001",
    price: 6800, priceDisplay: "$6,800", year: 2022,
    movement: "Master Chronometer Cal. 8922",
    caseMaterial: "Stainless Steel", caseDiameter: "41mm",
    waterResistance: "100m", dial: "Blue Enamel", strap: "Brown Leather",
    image: "assets/img/cal.jpeg",
    description: "The Globemaster represents a renaissance of Omega dress watches — certified as the world's first Master Chronometer with an annual calendar.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "The pie-pan dial is a work of art.", author: "F. Moreau" },
      { stars: 5, text: "Annual calendar at this price is exceptional value.", author: "H. Nielsen" }
    ]
  },
  {
    id: 9, brand: "Omega", name: "Seamaster Aqua Terra GMT", ref: "231.10.43.22.03.001",
    price: 7500, priceDisplay: "$7,500", year: 2023,
    movement: "Co-Axial Cal. 8605", caseMaterial: "Stainless Steel", caseDiameter: "43mm",
    waterResistance: "150m", dial: "Grey Teak", strap: "Stainless Bracelet",
    image: "assets/img/terra.avif",
    description: "The globe-trotter's companion. The Aqua Terra GMT tracks two time zones simultaneously with effortless elegance.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Perfect for frequent travelers. Clear, useful GMT function.", author: "B. Schmidt" },
      { stars: 4, text: "Excellent build quality. Very wearable.", author: "I. Popov" }
    ]
  },
  {
    id: 10, brand: "Omega", name: "Speedmaster 57 Co-Axial", ref: "332.10.41.51.01.001",
    price: 8200, priceDisplay: "$8,200", year: 2022,
    movement: "Co-Axial Master Chronometer Cal. 9908",
    caseMaterial: "Stainless Steel", caseDiameter: "40.5mm",
    waterResistance: "60m", dial: "Black Trilogy", strap: "Black Leather",
    image: "assets/img/co.webp",
    description: "A tribute to the original 1957 Speedmaster, the '57 brings vintage soul into the modern era with master chronometer precision.",
    buyLinks: [
      { name: "Omega Official", url: "https://www.omegawatches.com" },
      { name: "Hodinkee Shop", url: "https://shop.hodinkee.com" }
    ],
    reviews: [
      { stars: 5, text: "The vintage-inspired design is perfectly executed.", author: "G. Ferreira" },
      { stars: 5, text: "Smaller than the Moonwatch but equally charismatic.", author: "O. Larsson" }
    ]
  },

  // ===== ROLEX =====
  {
    id: 11, brand: "Rolex", name: "Submariner Date", ref: "126610LB",
    price: 10100, priceDisplay: "$10,100", year: 2023,
    movement: "Perpetual Cal. 3235", caseMaterial: "Oystersteel", caseDiameter: "41mm",
    waterResistance: "300m", dial: "Blue", strap: "Oyster Bracelet",
    image: "assets/img/submarine.jpg",
    description: "The Submariner is the archetypal diver's watch — since 1953, it has set the standard by which all other dive watches are measured. The ultimate status symbol of the seas.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" },
      { name: "Bob's Watches", url: "https://www.bobswatches.com" }
    ],
    reviews: [
      { stars: 5, text: "The benchmark of all dive watches. Simply perfect.", author: "A. Nakamura" },
      { stars: 5, text: "Waited 3 years at retail. Worth every second.", author: "C. O'Brien" }
    ]
  },
  {
    id: 12, brand: "Rolex", name: "Daytona Panda", ref: "116500LN",
    price: 15500, priceDisplay: "$15,500", year: 2023,
    movement: "Perpetual Cal. 4130", caseMaterial: "Oystersteel", caseDiameter: "40mm",
    waterResistance: "100m", dial: "White Panda", strap: "Oysterflex Bracelet",
    image: "assets/img/panda.webp",
    description: "Named for the Daytona International Speedway, this legendary chronograph is the most sought-after sports watch in existence. The Panda dial is horological royalty.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The unicorn of watches. Near impossible to acquire at retail.", author: "M. Okafor" },
      { stars: 5, text: "Worth every penny and then some.", author: "P. Sorensen" }
    ]
  },
  {
    id: 13, brand: "Rolex", name: "GMT-Master II Pepsi", ref: "126710BLRO",
    price: 12200, priceDisplay: "$12,200", year: 2023,
    movement: "Perpetual Cal. 3285", caseMaterial: "Oystersteel", caseDiameter: "40mm",
    waterResistance: "100m", dial: "Black", strap: "Jubilee Bracelet",
    image: "assets/img/pepsi.jpeg",
    description: "The iconic Pepsi bezel — red and blue — is one of watchmaking's most recognizable design elements. Developed for Pan Am pilots, now a global icon of adventure.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The Pepsi bezel never gets old. A timeless design.", author: "J. Beaumont" },
      { stars: 5, text: "Jubilee bracelet is incredibly comfortable.", author: "Y. Kowalski" }
    ]
  },
  {
    id: 14, brand: "Rolex", name: "Datejust 41 Fluted", ref: "126334",
    price: 8600, priceDisplay: "$8,600", year: 2023,
    movement: "Perpetual Cal. 3235", caseMaterial: "Oystersteel/White Gold", caseDiameter: "41mm",
    waterResistance: "100m", dial: "Silver Roman", strap: "Jubilee Bracelet",
    image: "assets/img/date.jpg",
    description: "The Datejust has graced more wrists than any other Rolex. Timeless, understated, and impeccably crafted — it's the first choice of discerning gentlemen worldwide.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "Classic perfection. The fluted bezel is gorgeous.", author: "H. Bergmann" },
      { stars: 5, text: "My daily watch for 5 years. Not a single issue.", author: "F. Taniguchi" }
    ]
  },
  {
    id: 15, brand: "Rolex", name: "Day-Date 40 President", ref: "228235",
    price: 38500, priceDisplay: "$38,500", year: 2023,
    movement: "Perpetual Cal. 3255", caseMaterial: "Everose Gold", caseDiameter: "40mm",
    waterResistance: "100m", dial: "Champagne Diamond", strap: "President Bracelet",
    image: "assets/img/day.webp",
    description: "The Oyster Perpetual Day-Date has been worn by statesmen, royalty, and visionaries since 1956. The President bracelet and day display make it the ultimate Rolex.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The president's watch. Power and prestige personified.", author: "A. DeVries" },
      { stars: 5, text: "Rose gold is breathtaking in person. Museum-quality.", author: "C. Fontaine" }
    ]
  },
  {
    id: 16, brand: "Rolex", name: "Yacht-Master II", ref: "116681",
    price: 21900, priceDisplay: "$21,900", year: 2023,
    movement: "Perpetual Cal. 4161", caseMaterial: "Rolesor", caseDiameter: "44mm",
    waterResistance: "100m", dial: "Blue", strap: "Oyster Bracelet",
    image: "assets/img/ya.jpg",
    description: "Purpose-built for offshore racing, the Yacht-Master II features a programmable countdown with a patented mechanical memory.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The countdown bezel mechanism is engineering art.", author: "T. Svensson" },
      { stars: 4, text: "Huge but magnificent on the wrist.", author: "B. Laurent" }
    ]
  },
  {
    id: 17, brand: "Rolex", name: "Explorer II Polar", ref: "226570",
    price: 9200, priceDisplay: "$9,200", year: 2023,
    movement: "Perpetual Cal. 3285", caseMaterial: "Oystersteel", caseDiameter: "42mm",
    waterResistance: "100m", dial: "White Polar", strap: "Oyster Bracelet",
    image: "assets/img/expo.jpg",
    description: "Conceived for polar explorers, the Explorer II distinguishes day from night with a fixed 24-hour bezel — essential below the midnight sun.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The polar dial is one of Rolex's best-looking dials.", author: "K. Magnusson" },
      { stars: 5, text: "Underrated within the Rolex lineup. Sensational.", author: "N. Volkov" }
    ]
  },
  {
    id: 18, brand: "Rolex", name: "Milgauss GV", ref: "116400GV",
    price: 9550, priceDisplay: "$9,550", year: 2023,
    movement: "Perpetual Cal. 3131", caseMaterial: "Oystersteel", caseDiameter: "40mm",
    waterResistance: "100m", dial: "Blue with Green Crystal", strap: "Oyster Bracelet",
    image: "assets/img/mil.avif",
    description: "Designed for scientists working near powerful magnetic fields, the Milgauss is magnetic field resistant to 1,000 gauss. Unique, quirky, and unmistakably cool.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Bob's Watches", url: "https://www.bobswatches.com" }
    ],
    reviews: [
      { stars: 5, text: "The green crystal is unlike anything else. A true conversation piece.", author: "R. Kaminski" },
      { stars: 5, text: "Love the lightning bolt seconds hand. Pure personality.", author: "S. Mueller" }
    ]
  },
  {
    id: 19, brand: "Rolex", name: "Oyster Perpetual 41", ref: "124300",
    price: 7200, priceDisplay: "$7,200", year: 2023,
    movement: "Perpetual Cal. 3230", caseMaterial: "Oystersteel", caseDiameter: "41mm",
    waterResistance: "100m", dial: "Turquoise Blue", strap: "Oyster Bracelet",
    image: "assets/img/per.jpg",
    description: "The purest expression of Rolex DNA — no date, no complication, just a perfectly calibrated perpetual movement in an Oyster case. The connoisseur's choice.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "Turquoise dial is impossibly beautiful. Pure joy.", author: "M. Eriksen" },
      { stars: 5, text: "The most underrated Rolex. Perfect for purists.", author: "G. Russo" }
    ]
  },
  {
    id: 20, brand: "Rolex", name: "Sky-Dweller Two-Tone", ref: "326933",
    price: 18900, priceDisplay: "$18,900", year: 2023,
    movement: "Perpetual Cal. 9002", caseMaterial: "Rolesor", caseDiameter: "42mm",
    waterResistance: "100m", dial: "White Annual Calendar", strap: "Jubilee Bracelet",
    image: "assets/img/two.jpeg",
    description: "The most complex Rolex ever made, the Sky-Dweller offers an annual calendar, second time zone, and Ring Command bezel — all in Rolex's signature impeccable style.",
    buyLinks: [
      { name: "Rolex Official", url: "https://www.rolex.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Rolex's most sophisticated watch. Astonishing complexity.", author: "P. Vermeer" },
      { stars: 5, text: "The Ring Command bezel is ingenious. Worth every penny.", author: "A. Korhonen" }
    ]
  },

  // ===== RICHARD MILLE =====
  {
    id: 21, brand: "Richard Mille", name: "RM 011 Felipe Massa", ref: "RM 011-03",
    price: 175000, priceDisplay: "$175,000", year: 2023,
    movement: "Manual Winding RMAC2 Flyback", caseMaterial: "NTPT Carbon", caseDiameter: "50mm x 40mm",
    waterResistance: "50m", dial: "Skeletonized", strap: "Black Rubber",
    image: "assets/img/Rm.jpg",
    description: "Created in partnership with F1 legend Felipe Massa, the RM 011 features a flyback chronograph in a revolutionary carbon fiber case that withstands the stresses of Formula 1.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Like wearing a race car on your wrist. Extraordinary.", author: "L. Grossmann" },
      { stars: 5, text: "The NTPT carbon is a technological wonder.", author: "D. Ferreira" }
    ]
  },
  {
    id: 22, brand: "Richard Mille", name: "RM 035 Rafael Nadal", ref: "RM 035-02",
    price: 140000, priceDisplay: "$140,000", year: 2023,
    movement: "Manual Winding RM35-02", caseMaterial: "NTPT Carbon + TITALYT", caseDiameter: "49.94mm x 42.7mm",
    waterResistance: "50m", dial: "Skeletonized", strap: "Black Rubber",
    image: "assets/img/Nadal.webp",
    description: "The RM 035 is designed to survive the rigors of professional tennis. Rafael Nadal wears it during Grand Slams — an unprecedented watch for unprecedented athleticism.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "Nadal wears this in finals. Pure performance art.", author: "X. Bellagio" },
      { stars: 5, text: "Ultra-light and ultra-precise. Incredible engineering.", author: "W. Braun" }
    ]
  },
  {
    id: 23, brand: "Richard Mille", name: "RM 055 Bubba Watson", ref: "RM 055",
    price: 105000, priceDisplay: "$105,000", year: 2022,
    movement: "Manual Winding Cal. RMUL1", caseMaterial: "White Quartz TPT", caseDiameter: "49.65mm x 42.7mm",
    waterResistance: "50m", dial: "Skeletonized White", strap: "White Rubber",
    image: "assets/img/bubba.webp",
    description: "Created for golf champion Bubba Watson in pure white, the RM 055 is a vision in White Quartz TPT — bold, sporty, and technically extraordinary.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "White Quartz TPT is visually stunning. Zero compromises.", author: "E. Karlsson" },
      { stars: 5, text: "Featherlight and shockproof. Science and art combined.", author: "T. Ogawa" }
    ]
  },
  {
    id: 24, brand: "Richard Mille", name: "RM 027 Tourbillon Nadal", ref: "RM 027",
    price: 725000, priceDisplay: "$725,000", year: 2023,
    movement: "Manual Winding Tourbillon", caseMaterial: "LITAL Alloy", caseDiameter: "47.4mm x 39.7mm",
    waterResistance: "30m", dial: "Skeletonized Tourbillon", strap: "Black Rubber",
    image: "assets/img/tour.webp",
    description: "Weighing just 18 grams total, the RM 027 was worn by Nadal at Roland Garros. The lightest tourbillon ever made for sports use — a miracle of miniaturization.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "A genuine masterpiece. The lightest tourbillon imaginable.", author: "C. Blanchard" },
      { stars: 5, text: "This belongs in a museum. Truly exceptional.", author: "A. Metzger" }
    ]
  },
  {
    id: 25, brand: "Richard Mille", name: "RM 052 Skull", ref: "RM 052-01",
    price: 450000, priceDisplay: "$450,000", year: 2023,
    movement: "Manual Winding Tourbillon", caseMaterial: "Titanium", caseDiameter: "50mm x 42.7mm",
    waterResistance: "30m", dial: "Skull Tourbillon", strap: "Black Alligator",
    image: "assets/img/skull.jpg",
    description: "The RM 052 Skull is memento mori elevated to haute horlogerie. A titanium skull forms the tourbillon cage — part watch, part philosophical statement.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Phillips Watches", url: "https://www.phillips.com" }
    ],
    reviews: [
      { stars: 5, text: "Unforgettable. The skull tourbillon is beyond imagination.", author: "O. Dupont" },
      { stars: 5, text: "Memento mori in mechanical form. Absolute art.", author: "V. Christopoulos" }
    ]
  },
  {
    id: 26, brand: "Richard Mille", name: "RM 67-02 Sprinter", ref: "RM 67-02",
    price: 90000, priceDisplay: "$90,000", year: 2023,
    movement: "Automatic Cal. CRMA7", caseMaterial: "Carbon TPT", caseDiameter: "47.52mm x 38.7mm",
    waterResistance: "50m", dial: "Skeletonized", strap: "Rubber",
    image: "assets/img/sprint.webp",
    description: "Ultra-flat and ultra-light, the RM 67-02 is the pinnacle of ergonomic design. Worn by Olympic sprinters, it redefines what a sports watch can be.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Impossibly thin for the complexity inside. Genius.", author: "R. Sousa" },
      { stars: 5, text: "Perfect ergonomics. Disappears on the wrist.", author: "J. Virtanen" }
    ]
  },
  {
    id: 27, brand: "Richard Mille", name: "RM 016 Automatic", ref: "RM 016",
    price: 78000, priceDisplay: "$78,000", year: 2022,
    movement: "Automatic Calibre RMXP1", caseMaterial: "Titanium", caseDiameter: "45.5mm x 38mm",
    waterResistance: "50m", dial: "Skeletonized", strap: "Black Rubber",
    image: "assets/img/auto.jpeg",
    description: "The RM 016 is Richard Mille's entry into the automatic movement segment, offering the brand's distinctive skeletonized aesthetic with the convenience of self-winding.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "My introduction to Richard Mille. Life-changing.", author: "Z. Patel" },
      { stars: 4, text: "The skeletonized movement is a visual feast.", author: "Q. Hoffman" }
    ]
  },
  {
    id: 28, brand: "Richard Mille", name: "RM 010 Automatic", ref: "RM 010",
    price: 85000, priceDisplay: "$85,000", year: 2022,
    movement: "Automatic Calibre 6010", caseMaterial: "Titanium", caseDiameter: "48mm x 39.3mm",
    waterResistance: "50m", dial: "Skeletonized Tonneau", strap: "Grey Rubber",
    image: "assets/img/10.jpeg",
    description: "The RM 010 embodies Richard Mille's core philosophy: eliminating unnecessary material while maximizing precision and visual impact.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "The tonneau case shape is uniquely elegant. Pure Mille.", author: "U. Schneider" },
      { stars: 5, text: "Technical virtuosity made wearable.", author: "S. Ibarra" }
    ]
  },
  {
    id: 29, brand: "Richard Mille", name: "RM 50-03 McLaren F1", ref: "RM 50-03/01",
    price: 1100000, priceDisplay: "$1,100,000", year: 2022,
    movement: "Manual Tourbillon Split-Seconds", caseMaterial: "Graph TPT", caseDiameter: "49.94mm x 44.5mm",
    waterResistance: "30m", dial: "Skeletonized Carbon", strap: "McLaren Orange Rubber",
    image: "assets/img/F1.jpg",
    description: "The world's lightest split-seconds tourbillon chronograph. Co-designed with McLaren F1, the RM 50-03 weighs just 40 grams including the strap.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Sotheby's", url: "https://www.sothebys.com" }
    ],
    reviews: [
      { stars: 5, text: "Over a million dollars and worth every cent. Truly extraordinary.", author: "P. Montague" },
      { stars: 5, text: "The pinnacle of human watchmaking. Nothing else compares.", author: "X. Beaumont" }
    ]
  },
  {
    id: 30, brand: "Richard Mille", name: "RM 039 Aviation E6-B", ref: "RM 039",
    price: 980000, priceDisplay: "$980,000", year: 2022,
    movement: "Manual Tourbillon Flyback Chronograph", caseMaterial: "Grade 5 Titanium", caseDiameter: "57.4mm x 49.5mm",
    waterResistance: "30m", dial: "Aeronautical Computer", strap: "Black Rubber",
    image: "assets/img/wind.avif",
    description: "A mechanical flight computer on your wrist — the RM 039 incorporates a functional E6-B aviation computer, flyback chronograph, and tourbillon in one extraordinary piece.",
    buyLinks: [
      { name: "Richard Mille Official", url: "https://www.richardmille.com" },
      { name: "Christie's", url: "https://www.christies.com" }
    ],
    reviews: [
      { stars: 5, text: "The most complex watch I've ever seen. Aviation magic.", author: "L. Vandermeer" },
      { stars: 5, text: "This is what happens when you have no limits. Extraordinary.", author: "F. Andriessen" }
    ]
  },

  // ===== PATEK PHILIPPE =====
  {
    id: 31, brand: "Patek Philippe", name: "Nautilus 5711/1A", ref: "5711/1A-010",
    price: 35000, priceDisplay: "$35,000", year: 2021,
    movement: "Self-Winding Cal. 26-330", caseMaterial: "Stainless Steel", caseDiameter: "40mm",
    waterResistance: "120m", dial: "Blue", strap: "Integrated Steel Bracelet",
    image: "assets/img/PP.webp",
    description: "Designed by Gérald Genta in 1976, the Nautilus is the most coveted sports watch in the world. Its octagonal bezel and horizontal embossed dial are instantly iconic.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" },
      { name: "Phillips Watches", url: "https://www.phillips.com" }
    ],
    reviews: [
      { stars: 5, text: "The holy grail of watches. Nothing compares to a Nautilus.", author: "B. Hartmann" },
      { stars: 5, text: "20-year waitlist and worth every year.", author: "C. Yamamoto" }
    ]
  },
  {
    id: 32, brand: "Patek Philippe", name: "Aquanaut 5168G", ref: "5168G-010",
    price: 28500, priceDisplay: "$28,500", year: 2023,
    movement: "Self-Winding Cal. 324 S C", caseMaterial: "White Gold", caseDiameter: "42.2mm",
    waterResistance: "120m", dial: "Khaki Green", strap: "Tropical Composite",
    image: "assets/img/aquanot.jpg",
    description: "The Aquanaut is Patek's younger, sportier icon. The khaki green dial in white gold is a masterpiece of contemporary luxury watchmaking.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The green dial is contemporary perfection. Love it.", author: "N. Bergstrom" },
      { stars: 5, text: "White gold with tropical strap is the perfect combo.", author: "Y. Sato" }
    ]
  },
  {
    id: 33, brand: "Patek Philippe", name: "Calatrava 5196P", ref: "5196P-001",
    price: 22000, priceDisplay: "$22,000", year: 2022,
    movement: "Manual Cal. 215 PS", caseMaterial: "Platinum", caseDiameter: "37mm",
    waterResistance: "25m", dial: "Silver Guilloché", strap: "Black Alligator",
    image: "assets/img/P.jpg",
    description: "The Calatrava is the purest expression of Patek Philippe's values — austere, refined, and technically extraordinary. The 5196 in platinum is a masterwork of minimalism.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "Simplicity elevated to an art form. The ultimate dress watch.", author: "G. Fonteneau" },
      { stars: 5, text: "Three generations of Pateks in my family. Heirlooms.", author: "E. Richter" }
    ]
  },
  {
    id: 34, brand: "Patek Philippe", name: "Grand Complications 5204G", ref: "5204G-001",
    price: 185000, priceDisplay: "$185,000", year: 2023,
    movement: "Manual CHR 29-535 PS", caseMaterial: "White Gold", caseDiameter: "40mm",
    waterResistance: "30m", dial: "Black Split-Seconds", strap: "Black Alligator",
    image: "assets/img/01.jpg",
    description: "The split-seconds chronograph with perpetual calendar is the apex of horological complexity. The 5204G represents decades of accumulated watchmaking genius.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Sotheby's", url: "https://www.sothebys.com" }
    ],
    reviews: [
      { stars: 5, text: "Split-seconds perpetual calendar. The pinnacle of watchmaking.", author: "A. Vossberg" },
      { stars: 5, text: "I wept the first time I held this. Genuinely.", author: "T. Christophe" }
    ]
  },
  {
    id: 35, brand: "Patek Philippe", name: "Perpetual Calendar 5327G", ref: "5327G-001",
    price: 68000, priceDisplay: "$68,000", year: 2023,
    movement: "Self-Winding Cal. 240 Q", caseMaterial: "White Gold", caseDiameter: "38.5mm",
    waterResistance: "30m", dial: "Blue Annual", strap: "Blue Alligator",
    image: "assets/img/calen.jpg",
    description: "A perpetual calendar that will not need manual date correction until March 2100. In white gold with a blue dial, the 5327G is ethereally beautiful.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Needs no adjustment until 2100. Speechless.", author: "M. Vandenberg" },
      { stars: 5, text: "The moonphase is incredibly accurate. Masterful.", author: "P. Delacroix" }
    ]
  },
  {
    id: 36, brand: "Patek Philippe", name: "World Time 5230G", ref: "5230G-010",
    price: 42000, priceDisplay: "$42,000", year: 2023,
    movement: "Self-Winding Cal. 240 HU", caseMaterial: "White Gold", caseDiameter: "38.5mm",
    waterResistance: "30m", dial: "Blue Enamel World", strap: "Blue Alligator",
    image: "assets/img/world.jpg",
    description: "Inspired by Louis Cottier's original world-time mechanism, the 5230G displays all 24 world time zones simultaneously on a stunning enamel dial.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Every city in the world at a glance. Romantic and practical.", author: "K. Lindstrom" },
      { stars: 5, text: "The cloisonné enamel dial is a painting.", author: "I. Berenguer" }
    ]
  },
  {
    id: 37, brand: "Patek Philippe", name: "Annual Calendar 5396R", ref: "5396R-012",
    price: 48000, priceDisplay: "$48,000", year: 2023,
    movement: "Self-Winding Cal. 324 S QA LU 24H", caseMaterial: "Rose Gold", caseDiameter: "38.5mm",
    waterResistance: "30m", dial: "Silver Moon", strap: "Brown Alligator",
    image: "assets/img/5.jpeg",
    description: "The annual calendar is a Patek Philippe invention that distinguishes between short and long months. The 5396 in rose gold is quintessential Patek elegance.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "WatchBox", url: "https://www.thewatchbox.com" }
    ],
    reviews: [
      { stars: 5, text: "Annual calendar only needs setting once a year. Brilliant.", author: "U. Garbrecht" },
      { stars: 5, text: "Rose gold with moonphase is romantic perfection.", author: "V. Leclerc" }
    ]
  },
  {
    id: 38, brand: "Patek Philippe", name: "Chronograph 5172G", ref: "5172G-010",
    price: 55000, priceDisplay: "$55,000", year: 2023,
    movement: "Manual Cal. CHR 29-535 PS", caseMaterial: "White Gold", caseDiameter: "41mm",
    waterResistance: "30m", dial: "Blue Guilloché", strap: "Blue Alligator",
    image: "assets/img/chro.jpg",
    description: "The 5172G represents Patek's most beautiful manual chronograph, with a column wheel mechanism and pulsometer scale on a breathtaking blue guilloché dial.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The column-wheel rattrapante is mechanical perfection.", author: "J. Vanderhoeven" },
      { stars: 5, text: "Blue guilloché dial is exquisite. My finest piece.", author: "W. Kastner" }
    ]
  },
  {
    id: 39, brand: "Patek Philippe", name: "Tourbillon 5016A", ref: "5016A-010",
    price: 220000, priceDisplay: "$220,000", year: 2022,
    movement: "Manual Cal. RTO 27 PS QR SID LU CL", caseMaterial: "Steel", caseDiameter: "36mm",
    waterResistance: "25m", dial: "Midnight Blue", strap: "Black Alligator",
    image: "assets/img/bill.jpeg",
    description: "The 5016A in steel combines a tourbillon, perpetual calendar, and minute repeater — three grand complications in a 36mm steel case. One of the rarest Pateks.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Phillips Watches", url: "https://www.phillips.com" }
    ],
    reviews: [
      { stars: 5, text: "Three grand complications. A tourbillon Patek in steel. Unreal.", author: "O. Hartenstein" },
      { stars: 5, text: "This is the watch collectors dream of. Magnificent.", author: "Q. Bernard" }
    ]
  },
  {
    id: 40, brand: "Patek Philippe", name: "Ellipse d'Or 3738/100", ref: "3738/100G-010",
    price: 18500, priceDisplay: "$18,500", year: 2022,
    movement: "Manual Cal. 240", caseMaterial: "White Gold", caseDiameter: "35.5mm",
    waterResistance: "25m", dial: "Blue Enamel", strap: "Blue Alligator",
    image: "assets/img/el.jpeg",
    description: "Based on the Golden Ratio, the Ellipse's oval case is a mathematical masterpiece. The blue enamel dial and ultra-slim profile make it the ultimate statement of refined taste.",
    buyLinks: [
      { name: "Patek Philippe Official", url: "https://www.patek.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "The Golden Ratio applied to watchmaking. Mathematical perfection.", author: "T. Reinholt" },
      { stars: 5, text: "Slim, elegant, understated. The Patek for people who truly know.", author: "S. Bonneau" }
    ]
  },

  // ===== TAG HEUER =====
  {
    id: 41, brand: "Tag Heuer", name: "Carrera Heuer-02", ref: "CBN2A1B.BA0643",
    price: 5250, priceDisplay: "$5,250", year: 2023,
    movement: "Automatic Heuer-02", caseMaterial: "Stainless Steel", caseDiameter: "45mm",
    waterResistance: "100m", dial: "Black Skeleton", strap: "Black Rubber",
    image: "assets/img/TAG.webp",
    description: "The in-house Heuer-02 movement is visible through the open-worked dial — a chronograph of exceptional quality at a compelling price point.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "In-house movement at this price is remarkable value.", author: "A. Lindqvist" },
      { stars: 4, text: "Skeleton dial gives it real sportiness. Love it.", author: "B. Nakagawa" }
    ]
  },
  {
    id: 42, brand: "Tag Heuer", name: "Monaco Calibre 11", ref: "CAW211P.FC6356",
    price: 5800, priceDisplay: "$5,800", year: 2023,
    movement: "Automatic Calibre 11", caseMaterial: "Stainless Steel", caseDiameter: "39mm",
    waterResistance: "100m", dial: "Blue Race", strap: "Blue Leather",
    image: "assets/img/monaco.jpg",
    description: "Steve McQueen made the Monaco immortal in Le Mans (1971). The square case, blue dial, and left-crown crown are unmistakable. The watch of the King of Cool.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Steve McQueen's watch. Forever iconic. Bold choice.", author: "C. Brantley" },
      { stars: 5, text: "Square case chronograph with a legendary soul.", author: "D. Takahashi" }
    ]
  },
  {
    id: 43, brand: "Tag Heuer", name: "Aquaracer Professional 300", ref: "WBP201A.FT6197",
    price: 3200, priceDisplay: "$3,200", year: 2023,
    movement: "Automatic Calibre 5", caseMaterial: "Stainless Steel", caseDiameter: "43mm",
    waterResistance: "300m", dial: "Blue Sunray", strap: "Steel Bracelet",
    image: "assets/img/pro.webp",
    description: "A serious diver built to professional standards. The Aquaracer 300 combines robust water resistance with the kind of dial clarity that matters at depth.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Best value dive watch in its class. Punches above its weight.", author: "E. Murphy" },
      { stars: 4, text: "The bracelet clasp is excellent. Very secure.", author: "F. Holmqvist" }
    ]
  },
  {
    id: 44, brand: "Tag Heuer", name: "Formula 1 Calibre 16", ref: "CAZ2012.BA0876",
    price: 2650, priceDisplay: "$2,650", year: 2023,
    movement: "Automatic Calibre 16", caseMaterial: "Stainless Steel", caseDiameter: "44mm",
    waterResistance: "200m", dial: "Red Racetrack", strap: "Black Rubber",
    image: "assets/img/calibre.jpg",
    description: "The TAG Heuer Formula 1 embodies the spirit of motorsport — bold, precise, and built to perform at the limit. The racetrack tachymeter is a nod to F1's heritage.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 4, text: "Perfect entry-level TAG. Bold on the wrist.", author: "G. Vargas" },
      { stars: 5, text: "Motorsport on your wrist. Incredibly fun to wear.", author: "H. Johansson" }
    ]
  },
  {
    id: 45, brand: "Tag Heuer", name: "Autavia Isograph", ref: "CBE2111.FC8226",
    price: 3900, priceDisplay: "$3,900", year: 2023,
    movement: "Automatic Calibre 5 Isograph", caseMaterial: "Stainless Steel", caseDiameter: "42mm",
    waterResistance: "100m", dial: "Black Panda", strap: "Brown Leather",
    image: "assets/img/iso.jpg",
    description: "The Autavia blends aviation and automotive heritage in one compelling package. The Isograph hairspring provides superior accuracy regardless of magnetic fields.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Isograph hairspring is a genuine innovation. Impressive.", author: "I. Andersen" },
      { stars: 4, text: "Vintage-inspired design with modern tech. Perfect balance.", author: "J. Magnusson" }
    ]
  },
  {
    id: 46, brand: "Tag Heuer", name: "Carrera MikroGraph", ref: "CAR5A8Z.FT6044",
    price: 8500, priceDisplay: "$8,500", year: 2022,
    movement: "Manual Calibre 360", caseMaterial: "Stainless Steel", caseDiameter: "45mm",
    waterResistance: "100m", dial: "Silver Chronograph", strap: "Black Leather",
    image: "assets/img/miko.webp",
    description: "The MikroGraph was a revolution — a chronograph that measured to 1/100th of a second with two independent oscillators. Engineering at its most daring.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "1/100th of a second precision. TAG Heuer at their absolute best.", author: "K. Fischer" },
      { stars: 5, text: "Two oscillators is engineering poetry.", author: "L. Petersen" }
    ]
  },
  {
    id: 47, brand: "Tag Heuer", name: "Connected Calibre E4 45mm", ref: "SBR8A80.BT6259",
    price: 1800, priceDisplay: "$1,800", year: 2023,
    movement: "Quartz Connected", caseMaterial: "Titanium Grade 2", caseDiameter: "45mm",
    waterResistance: "50m", dial: "Digital Black", strap: "Black Rubber",
    image: "assets/img/connected.jpg",
    description: "TAG Heuer's luxury smartwatch melds Swiss prestige with connected technology. Wear a real mechanical watch face at events, switch to smart mode for workouts.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" }
    ],
    reviews: [
      { stars: 4, text: "The smartwatch for people who love mechanical watches.", author: "M. Rivera" },
      { stars: 4, text: "Titanium keeps it incredibly light. Very comfortable.", author: "N. Ogawa" }
    ]
  },
  {
    id: 48, brand: "Tag Heuer", name: "Monza Calibre 36", ref: "CR5111.BA0722",
    price: 4500, priceDisplay: "$4,500", year: 2022,
    movement: "Automatic Calibre 36", caseMaterial: "Stainless Steel", caseDiameter: "42mm",
    waterResistance: "30m", dial: "Black Sunray", strap: "Black Leather",
    image: "assets/img/36.jpg",
    description: "Named for the legendary Italian circuit, the Monza celebrates TAG Heuer's victory with Ferrari at the 1975 F1 World Championship. Bold and historically rich.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Ferrari-commissioned watch. A piece of F1 history.", author: "O. Bellotti" },
      { stars: 4, text: "The black case with silver subdials is very handsome.", author: "P. Novotny" }
    ]
  },
  {
    id: 49, brand: "Tag Heuer", name: "Carrera Glassbox", ref: "CV201AL.BA0723",
    price: 3150, priceDisplay: "$3,150", year: 2023,
    movement: "Automatic Calibre 5", caseMaterial: "Stainless Steel", caseDiameter: "39mm",
    waterResistance: "100m", dial: "Silver Vintage", strap: "Brown Alligator",
    image: "assets/img/glass.webp",
    description: "The Glassbox edition recreates the vintage Carrera of the 1960s with a domed sapphire crystal that refracts the dial in a nostalgic, beautiful way.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 5, text: "Domed crystal gives it a gorgeous vintage feel.", author: "Q. Lindberg" },
      { stars: 5, text: "39mm is the perfect size. Elegant Carrera.", author: "R. Hoffmann" }
    ]
  },
  {
    id: 50, brand: "Tag Heuer", name: "Link Calibre 18", ref: "WAT231C.BA0790",
    price: 2200, priceDisplay: "$2,200", year: 2023,
    movement: "Quartz Calibre 18", caseMaterial: "Stainless Steel", caseDiameter: "41mm",
    waterResistance: "200m", dial: "Silver Sunray", strap: "Stainless Link Bracelet",
    image: "assets/img/18.jpeg",
    description: "The Link is defined by its distinctive S-shaped curved bracelet — ergonomically brilliant and visually distinctive. A versatile Swiss watch for every occasion.",
    buyLinks: [
      { name: "TAG Heuer Official", url: "https://www.tagheuer.com" },
      { name: "Chrono24", url: "https://www.chrono24.com" }
    ],
    reviews: [
      { stars: 4, text: "The S-link bracelet is uniquely comfortable. No pressure points.", author: "S. Carlsson" },
      { stars: 4, text: "Great everyday watch. Reliable and stylish.", author: "T. Beauchamp" }
    ]
  }
];
