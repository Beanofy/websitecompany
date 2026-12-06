/*
 * Xtra Pack product catalogue: the single source of product data for the website.
 *
 * To add a product, copy one entry and change its fields:
 *   id            unique, lowercase, hyphenated (also used for the image file name)
 *   name          display name
 *   category      one of: paper, plastic, aluminium-foam, hygiene
 *   description   short factual description (no prices or unverified claims)
 *   details       what customers can ask the sales team about
 *   image         path to a WebP image in assets/images/products/
 *   width/height  pixel size of that image
 *   illustrative  true when the photo is a representative image, not the exact item supplied
 *   keywords      extra search terms (comma separated)
 *   confirmAvailability  optional: shows a note that availability must be confirmed by sales
 *   featured      optional: 1-6, order of the six products shown first
 */
window.XP_CATEGORIES = [
  { id: 'paper', label: 'Paper', title: 'Paper Products' },
  { id: 'plastic', label: 'Plastic', title: 'Plastic Products' },
  { id: 'aluminium-foam', label: 'Aluminium & Foam', title: 'Aluminium & Foam Products' },
  { id: 'hygiene', label: 'Hygiene', title: 'Hygiene & Cleaning Products' }
];

window.XP_PRODUCTS = [
  {
    id: "paper-cups",
    name: "Paper Cups",
    category: "paper",
    description: "Stackable paper cups for serving drinks at café counters, office stations and catered events.",
    details: "Cup capacity and compatible lids",
    image: "assets/images/products/paper-cups.webp",
    width: 512,
    height: 512,
    illustrative: true,
    keywords: "coffee cups, tea cups, hot drinks, takeaway cups, disposable cups",
    featured: 1
  },
  {
    id: "paper-plates",
    name: "Paper Plates",
    category: "paper",
    description: "Disposable paper plates for serving snacks, meals and desserts at counters or events.",
    details: "Plate diameter and serving weight",
    image: "assets/images/products/paper-plates.webp",
    width: 512,
    height: 512,
    illustrative: true,
    keywords: "disposable plates, party plates, catering plates"
  },
  {
    id: "paper-bags",
    name: "Paper Bags",
    category: "paper",
    description: "Handled paper bags for carrying takeaway orders and retail purchases.",
    details: "Bag dimensions and handle options",
    image: "assets/images/products/paper-bags.webp",
    width: 512,
    height: 512,
    illustrative: true,
    keywords: "kraft bags, takeaway bags, shopping bags, carry bags",
    featured: 5
  },
  {
    id: "sandwich-paper",
    name: "Sandwich Paper",
    category: "paper",
    description: "Paper sheets for wrapping sandwiches and lining takeaway packs.",
    details: "Sheet dimensions and grease resistance",
    image: "assets/images/products/sandwich-paper.webp",
    width: 577,
    height: 595,
    illustrative: false,
    keywords: "wrapping paper, greaseproof, butter paper, food wrap, burger paper"
  },
  {
    id: "maxi-roll-tissue",
    name: "Maxi Roll Tissue",
    category: "paper",
    description: "Large paper rolls for wiping down workstations and service counters.",
    details: "Roll length and dispenser fit",
    image: "assets/images/products/maxi-roll-tissue.webp",
    width: 373,
    height: 431,
    illustrative: false,
    keywords: "centre pull, paper towel, kitchen roll, wiping roll"
  },
  {
    id: "toilet-roll",
    name: "Toilet Roll",
    category: "paper",
    description: "Rolled tissue for washroom dispensers in customer and staff facilities.",
    details: "Ply, roll length and core diameter",
    image: "assets/images/products/toilet-roll.webp",
    width: 569,
    height: 521,
    illustrative: false,
    keywords: "toilet paper, washroom tissue, bathroom roll"
  },
  {
    id: "facial-tissue",
    name: "Facial Tissue",
    category: "paper",
    description: "Boxed tissues for reception desks, guest rooms and shared spaces.",
    details: "Sheet count and box dimensions",
    image: "assets/images/products/facial-tissue.webp",
    width: 410,
    height: 322,
    illustrative: false,
    keywords: "tissue box, face tissue, tissues"
  },
  {
    id: "medi-roll",
    name: "Medi Roll",
    category: "paper",
    description: "Disposable paper roll for covering examination couches between appointments.",
    details: "Roll width and perforation length",
    image: "assets/images/products/medi-roll.webp",
    width: 600,
    height: 600,
    illustrative: false,
    keywords: "couch roll, examination roll, clinic, hospital, medical roll"
  },
  {
    id: "interfold-tissue",
    name: "Interfold Tissue",
    category: "paper",
    description: "Interlocking folded sheets that dispense one at a time for hand drying.",
    details: "Fold pattern and dispenser fit",
    image: "assets/images/products/interfold-tissue.webp",
    width: 391,
    height: 272,
    illustrative: false,
    keywords: "hand towel, paper towel, z fold, hand drying"
  },
  {
    id: "napkin-tissue",
    name: "Napkin Tissue",
    category: "paper",
    description: "Folded paper napkins for table settings, takeaway bags and café counters.",
    details: "Sheet size, ply and fold",
    image: "assets/images/products/napkin-tissue.webp",
    width: 465,
    height: 334,
    illustrative: false,
    keywords: "serviettes, napkins, table napkins, restaurant"
  },
  {
    id: "food-containers",
    name: "Food Containers",
    category: "plastic",
    description: "Containers for portioning prepared food and packing takeaway orders.",
    details: "Capacity, lid fit and temperature suitability",
    image: "assets/images/products/food-containers.webp",
    width: 463,
    height: 376,
    illustrative: false,
    keywords: "takeaway containers, deli containers, meal boxes, packaging",
    featured: 2
  },
  {
    id: "plastic-cups",
    name: "Plastic Cups",
    category: "plastic",
    description: "Clear plastic cups for displaying and serving cold drinks.",
    details: "Cup capacity and lid options",
    image: "assets/images/products/plastic-cups.webp",
    width: 512,
    height: 512,
    illustrative: true,
    keywords: "clear cups, cold drinks, juice cups, disposable cups",
    confirmAvailability: true
  },
  {
    id: "microwavable-containers",
    name: "Microwavable Containers",
    category: "plastic",
    description: "Meal containers for portions intended for reheating. Follow the instructions for the specific container and lid.",
    details: "Capacity and approved reheating conditions",
    image: "assets/images/products/microwavable-containers.webp",
    width: 439,
    height: 247,
    illustrative: false,
    keywords: "microwave containers, meal prep, takeaway, reheating"
  },
  {
    id: "plastic-cutlery",
    name: "Plastic Cutlery",
    category: "plastic",
    description: "Disposable utensils for packed lunches, catering trays and takeaway orders.",
    details: "Utensil types and pack quantities",
    image: "assets/images/products/plastic-cutlery.webp",
    width: 598,
    height: 504,
    illustrative: false,
    keywords: "spoons, forks, knives, disposable cutlery, utensils",
    confirmAvailability: true
  },
  {
    id: "dustbin-bags",
    name: "Dustbin Bags",
    category: "plastic",
    description: "Bin liners for collecting everyday waste in offices and service areas.",
    details: "Bin capacity and liner dimensions",
    image: "assets/images/products/dustbin-bags.webp",
    width: 474,
    height: 418,
    illustrative: false,
    keywords: "bin liners, trash bags, waste bags"
  },
  {
    id: "garbage-bags",
    name: "Garbage Bags",
    category: "plastic",
    description: "Bags for gathering and moving waste during cleaning rounds.",
    details: "Bag size and thickness",
    image: "assets/images/products/garbage-bags.webp",
    width: 575,
    height: 582,
    illustrative: false,
    keywords: "trash bags, refuse bags, waste bags, bin bags"
  },
  {
    id: "plastic-carry-bags",
    name: "Plastic Carry Bags",
    category: "plastic",
    description: "Handled carrier bags for packing purchases at retail counters.",
    details: "Dimensions and handle style",
    image: "assets/images/products/plastic-carry-bags.webp",
    width: 424,
    height: 345,
    illustrative: false,
    keywords: "shopping bags, carrier bags, retail bags",
    confirmAvailability: true
  },
  {
    id: "zip-lock-bags",
    name: "Zip Lock Bags",
    category: "plastic",
    description: "Resealable bags for organising small items or holding separate portions.",
    details: "Bag dimensions and intended use",
    image: "assets/images/products/zip-lock-bags.webp",
    width: 450,
    height: 391,
    illustrative: false,
    keywords: "resealable bags, ziplock, storage bags, freezer bags"
  },
  {
    id: "stretch-film",
    name: "Stretch Film",
    category: "plastic",
    description: "Stretchable film for bundling cartons and securing loads during handling.",
    details: "Roll width, thickness and application",
    image: "assets/images/products/stretch-film.webp",
    width: 310,
    height: 386,
    illustrative: false,
    keywords: "pallet wrap, shrink wrap, packing film, cartons"
  },
  {
    id: "cling-film",
    name: "Cling Film",
    category: "plastic",
    description: "Wrapping film for covering prepared food and containers during storage.",
    details: "Roll dimensions and food-contact suitability",
    image: "assets/images/products/cling-film.webp",
    width: 462,
    height: 401,
    illustrative: false,
    keywords: "food wrap, plastic wrap, kitchen film"
  },
  {
    id: "aluminium-containers",
    name: "Aluminium Containers",
    category: "aluminium-foam",
    description: "Foil trays for portioning meals for catering and takeaway service.",
    details: "Tray capacity and matching lids",
    image: "assets/images/products/aluminium-containers.webp",
    width: 512,
    height: 512,
    illustrative: true,
    keywords: "foil trays, foil containers, catering trays, takeaway",
    featured: 3
  },
  {
    id: "aluminium-foil",
    name: "Aluminium Foil",
    category: "aluminium-foam",
    description: "Rolled aluminium sheet for wrapping portions and covering trays.",
    details: "Roll width, length and gauge",
    image: "assets/images/products/aluminium-foil.webp",
    width: 437,
    height: 211,
    illustrative: false,
    keywords: "foil roll, kitchen foil, food wrap, aluminum"
  },
  {
    id: "foam-plates",
    name: "Foam Plates",
    category: "aluminium-foam",
    description: "Lightweight disposable plates for serving meals at catered gatherings.",
    details: "Plate diameter and compartment options",
    image: "assets/images/products/foam-plates.webp",
    width: 230,
    height: 242,
    illustrative: false,
    keywords: "styrofoam plates, disposable plates, catering",
    confirmAvailability: true
  },
  {
    id: "foam-cups",
    name: "Foam Cups",
    category: "aluminium-foam",
    description: "Lightweight foam drinking cups for beverage service.",
    details: "Cup capacity and beverage suitability",
    image: "assets/images/products/foam-cups.webp",
    width: 512,
    height: 512,
    illustrative: true,
    keywords: "styrofoam cups, disposable cups, hot drinks",
    confirmAvailability: true
  },
  {
    id: "handwash-liquid",
    name: "Handwash Liquid",
    category: "hygiene",
    description: "Liquid hand soap for staff and customer wash stations.",
    details: "Pack volume and dispenser compatibility",
    image: "assets/images/products/handwash-liquid.webp",
    width: 640,
    height: 640,
    illustrative: false,
    keywords: "hand soap, liquid soap, hand wash",
    featured: 4
  },
  {
    id: "antiseptic-disinfectant",
    name: "Antiseptic Disinfectant",
    category: "hygiene",
    description: "A hygiene liquid for the applications specified on its product label.",
    details: "Intended application and label directions",
    image: "assets/images/products/antiseptic-disinfectant.webp",
    width: 640,
    height: 640,
    illustrative: false,
    keywords: "disinfectant, antiseptic liquid, sanitising"
  },
  {
    id: "glass-cleaner",
    name: "Glass Cleaner",
    category: "hygiene",
    description: "Cleaning liquid for glass panes, mirrors and display surfaces.",
    details: "Surface compatibility and pack size",
    image: "assets/images/products/glass-cleaner.webp",
    width: 348,
    height: 317,
    illustrative: false,
    keywords: "window cleaner, mirror cleaner, glass spray"
  },
  {
    id: "all-purpose-cleaner",
    name: "All-Purpose Cleaner",
    category: "hygiene",
    description: "General cleaning liquid for routine care of compatible washable surfaces.",
    details: "Surface compatibility and dilution directions",
    image: "assets/images/products/all-purpose-cleaner.webp",
    width: 416,
    height: 488,
    illustrative: false,
    keywords: "multi-purpose cleaner, surface cleaner, cleaning liquid"
  },
  {
    id: "hand-sanitizer",
    name: "Hand Sanitizer",
    category: "hygiene",
    description: "Hand hygiene product for reception points and staff stations.",
    details: "Format, pack volume and dispenser fit",
    image: "assets/images/products/hand-sanitizer.webp",
    width: 640,
    height: 640,
    illustrative: false,
    keywords: "sanitiser, hand gel, hand rub"
  },
  {
    id: "toilet-cleaner",
    name: "Toilet Cleaner",
    category: "hygiene",
    description: "A cleaning product for routine washroom and toilet bowl maintenance.",
    details: "Application directions and pack volume",
    image: "assets/images/products/toilet-cleaner.webp",
    width: 640,
    height: 640,
    illustrative: false,
    keywords: "washroom cleaner, bathroom cleaner, toilet bowl"
  },
  {
    id: "dishwash",
    name: "Dishwash",
    category: "hygiene",
    description: "Dishwashing liquid for washing crockery, utensils and kitchenware.",
    details: "Pack volume and washing method",
    image: "assets/images/products/dishwash.webp",
    width: 792,
    height: 540,
    illustrative: false,
    keywords: "dish soap, washing up liquid, dishwashing"
  },
  {
    id: "steel-wool",
    name: "Steel Wool",
    category: "hygiene",
    description: "Metal scouring pads for lifting stubborn residue from suitable hard surfaces.",
    details: "Pad grade and surface suitability",
    image: "assets/images/products/steel-wool.webp",
    width: 519,
    height: 497,
    illustrative: false,
    keywords: "scrubber, scouring pad, wire wool, steel scrubber"
  },
  {
    id: "brush",
    name: "Brush",
    category: "hygiene",
    description: "Handheld cleaning brush for scrubbing work areas and washable surfaces.",
    details: "Brush dimensions and bristle type",
    image: "assets/images/products/brush.webp",
    width: 540,
    height: 425,
    illustrative: false,
    keywords: "scrubbing brush, cleaning brush"
  },
  {
    id: "cotton-mop",
    name: "Cotton Mop",
    category: "hygiene",
    description: "Absorbent cotton mop for wet cleaning floors in shared spaces.",
    details: "Head weight and handle fitting",
    image: "assets/images/products/cotton-mop.webp",
    width: 270,
    height: 382,
    illustrative: false,
    keywords: "floor mop, mop head, mopping"
  },
  {
    id: "heavy-duty-sponge",
    name: "Heavy Duty Sponge",
    category: "hygiene",
    description: "A sponge with a scouring face for kitchen and utility cleaning.",
    details: "Sponge dimensions and surface suitability",
    image: "assets/images/products/heavy-duty-sponge.webp",
    width: 392,
    height: 396,
    illustrative: false,
    keywords: "scouring sponge, scrub sponge, kitchen sponge",
    featured: 6
  },
  {
    id: "disposable-gloves",
    name: "Disposable Gloves",
    category: "hygiene",
    description: "Single-use hand coverings for tasks requiring a fresh pair between uses.",
    details: "Material, sizing and intended application",
    image: "assets/images/products/disposable-gloves.webp",
    width: 428,
    height: 428,
    illustrative: false,
    keywords: "gloves, nitrile, vinyl, latex, food handling"
  },
  {
    id: "disposable-mask",
    name: "Disposable Mask",
    category: "hygiene",
    description: "Single-use face covering for workplace hygiene routines.",
    details: "Fit, specifications and pack quantity",
    image: "assets/images/products/disposable-mask.webp",
    width: 441,
    height: 466,
    illustrative: false,
    keywords: "face mask, surgical style mask, ppe"
  },
  {
    id: "disposable-hairnet",
    name: "Disposable Hairnet",
    category: "hygiene",
    description: "Lightweight hair covering for staff in food preparation and handling areas.",
    details: "Fit, material and pack quantity",
    image: "assets/images/products/disposable-hairnet.webp",
    width: 391,
    height: 301,
    illustrative: false,
    keywords: "hair net, hair cover, food handling, kitchen"
  }
];
