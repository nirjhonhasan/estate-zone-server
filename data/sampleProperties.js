// 24 sample properties for testing the website.
// Run `npm run seed` to put them in the database.

// Short helper: Unsplash photo id -> full image link
const photo = (id) => `https://images.unsplash.com/photo-${id}?w=1200&q=80`;

const baseProperties = [
  // ---------- Apartments for sale ----------
  {
    title: "Lake-view apartment in Gulshan 2",
    description:
      "Bright 3-bed apartment facing Gulshan Lake, with a large balcony, modern kitchen and 24/7 security.",
    price: 32500000,
    purpose: "sale",
    category: "apartment",
    location: { city: "Dhaka", area: "Gulshan" },
    bedrooms: 3,
    bathrooms: 3,
    size: 2100,
    images: [photo("1502672260266-1c1ef2d93688"), photo("1522708323590-d24dbb6b0267")],
    featured: true,
  },
  {
    title: "Modern family flat in Dhanmondi",
    description:
      "Quiet residential road near Dhanmondi Lake. Lift, generator and covered car parking.",
    price: 18500000,
    purpose: "sale",
    category: "apartment",
    location: { city: "Dhaka", area: "Dhanmondi" },
    bedrooms: 3,
    bathrooms: 2,
    size: 1650,
    images: [photo("1560448204-e02f11c3d0e2"), photo("1484154218962-a197022b5858")],
    featured: false,
  },
  {
    title: "Ready flat in Bashundhara R/A",
    description: "Brand new, ready to move in. Close to schools, hospitals and Jamuna Future Park.",
    price: 12800000,
    purpose: "sale",
    category: "apartment",
    location: { city: "Dhaka", area: "Bashundhara" },
    bedrooms: 3,
    bathrooms: 3,
    size: 1450,
    images: [photo("1493809842364-78817add7ffb"), photo("1600210492486-724fe5c67fb0")],
    featured: false,
  },
  {
    title: "Compact starter home in Uttara",
    description:
      "Perfect first home for a small family. Sector 13, walking distance to the metro station.",
    price: 8500000,
    purpose: "sale",
    category: "apartment",
    location: { city: "Dhaka", area: "Uttara" },
    bedrooms: 2,
    bathrooms: 2,
    size: 1100,
    images: [photo("1600566753190-17f0baa2a6c3"), photo("1615571022219-eb45cf7faa9d")],
    featured: false,
  },
  {
    title: "Hill-side apartment in Khulshi",
    description: "Green views over the Khulshi hills, cool breeze all year, and a rooftop garden.",
    price: 14500000,
    purpose: "sale",
    category: "apartment",
    location: { city: "Chattogram", area: "Khulshi" },
    bedrooms: 3,
    bathrooms: 3,
    size: 1750,
    images: [photo("1600607687939-ce8a6c25118c"), photo("1502672260266-1c1ef2d93688")],
    featured: true,
  },
  {
    title: "Sea-view condo in Kolatoli",
    description: "Holiday apartment a short walk from the beach. Great for living or renting out.",
    price: 9800000,
    purpose: "sale",
    category: "apartment",
    location: { city: "Cox's Bazar", area: "Kolatoli" },
    bedrooms: 2,
    bathrooms: 2,
    size: 1050,
    images: [photo("1522708323590-d24dbb6b0267"), photo("1600585154526-990dced4db0d")],
    featured: false,
  },

  // ---------- Apartments for rent ----------
  {
    title: "Furnished studio in Banani",
    description: "Fully furnished, ideal for professionals. Near Banani 11 cafes and offices.",
    price: 45000,
    purpose: "rent",
    category: "apartment",
    location: { city: "Dhaka", area: "Banani" },
    bedrooms: 1,
    bathrooms: 1,
    size: 750,
    images: [photo("1484154218962-a197022b5858"), photo("1560448204-e02f11c3d0e2")],
    featured: false,
  },
  {
    title: "Luxury penthouse in Baridhara",
    description:
      "Top-floor penthouse in the diplomatic zone with a private terrace and pool access.",
    price: 250000,
    purpose: "rent",
    category: "apartment",
    location: { city: "Dhaka", area: "Baridhara" },
    bedrooms: 4,
    bathrooms: 4,
    size: 3800,
    images: [photo("1600210492486-724fe5c67fb0"), photo("1615571022219-eb45cf7faa9d")],
    featured: true,
  },
  {
    title: "Family apartment in Mirpur DOHS",
    description: "Safe, clean DOHS area with a playground and community mosque nearby.",
    price: 35000,
    purpose: "rent",
    category: "apartment",
    location: { city: "Dhaka", area: "Mirpur DOHS" },
    bedrooms: 3,
    bathrooms: 2,
    size: 1350,
    images: [photo("1493809842364-78817add7ffb"), photo("1600566753190-17f0baa2a6c3")],
    featured: false,
  },
  {
    title: "City flat in Agrabad",
    description: "Right in the business hub of Chattogram. Easy access to banks and the port.",
    price: 28000,
    purpose: "rent",
    category: "apartment",
    location: { city: "Chattogram", area: "Agrabad" },
    bedrooms: 2,
    bathrooms: 2,
    size: 1150,
    images: [photo("1600607687939-ce8a6c25118c"), photo("1522708323590-d24dbb6b0267")],
    featured: false,
  },
  {
    title: "Cozy flat near Zindabazar",
    description: "Central Sylhet location, close to shopping, restaurants and the university road.",
    price: 22000,
    purpose: "rent",
    category: "apartment",
    location: { city: "Sylhet", area: "Zindabazar" },
    bedrooms: 2,
    bathrooms: 1,
    size: 950,
    images: [photo("1600585154526-990dced4db0d"), photo("1484154218962-a197022b5858")],
    featured: false,
  },

  // ---------- Houses ----------
  {
    title: "Duplex house in Uttara Sector 4",
    description: "Two-storey family home with a private garden, garage and rooftop space.",
    price: 65000000,
    purpose: "sale",
    category: "house",
    location: { city: "Dhaka", area: "Uttara" },
    bedrooms: 5,
    bathrooms: 4,
    size: 3600,
    images: [photo("1568605114967-8130f3a36994"), photo("1570129477492-45c003edd2be")],
    featured: true,
  },
  {
    title: "Garden house in Upashahar",
    description: "Peaceful home with a big lawn and fruit trees, in one of Sylhet's best areas.",
    price: 28000000,
    purpose: "sale",
    category: "house",
    location: { city: "Sylhet", area: "Upashahar" },
    bedrooms: 4,
    bathrooms: 3,
    size: 2800,
    images: [photo("1580587771525-78b9dba3b914"), photo("1572120360610-d971b9d7767c")],
    featured: false,
  },
  {
    title: "Family house in Nasirabad",
    description: "Solid three-storey house, can be used as one home or split into rental units.",
    price: 42000000,
    purpose: "sale",
    category: "house",
    location: { city: "Chattogram", area: "Nasirabad" },
    bedrooms: 6,
    bathrooms: 5,
    size: 4200,
    images: [photo("1600047509807-ba8f99d2cdde"), photo("1583608205776-bfd35f0d9f83")],
    featured: false,
  },
  {
    title: "Town house for rent in Banani",
    description: "Independent house with parking for two cars. Suits a family or a small office.",
    price: 180000,
    purpose: "rent",
    category: "house",
    location: { city: "Dhaka", area: "Banani" },
    bedrooms: 4,
    bathrooms: 4,
    size: 3200,
    images: [photo("1605276374104-dee2a0ed3cd6"), photo("1600047509358-9dc75507daeb")],
    featured: false,
  },
  {
    title: "Weekend house in Gazipur",
    description:
      "Countryside home surrounded by greenery, one hour from Dhaka. Great for weekends.",
    price: 15500000,
    purpose: "sale",
    category: "house",
    location: { city: "Gazipur", area: "Rajendrapur" },
    bedrooms: 3,
    bathrooms: 2,
    size: 2200,
    images: [photo("1564013799919-ab600027ffc6"), photo("1599809275671-b5942cabc7a2")],
    featured: false,
  },

  // ---------- Villas ----------
  {
    title: "Contemporary villa in Gulshan 1",
    description: "Glass-front villa with a swimming pool, home theater and smart home system.",
    price: 150000000,
    purpose: "sale",
    category: "villa",
    location: { city: "Dhaka", area: "Gulshan" },
    bedrooms: 6,
    bathrooms: 7,
    size: 7500,
    images: [photo("1613490493576-7fde63acd811"), photo("1600596542815-ffad4c1539a9")],
    featured: true,
  },
  {
    title: "Pool villa in Baridhara",
    description: "Private villa with a heated pool and landscaped garden in a gated street.",
    price: 120000000,
    purpose: "sale",
    category: "villa",
    location: { city: "Dhaka", area: "Baridhara" },
    bedrooms: 5,
    bathrooms: 6,
    size: 6200,
    images: [photo("1600585154340-be6161a56a0c"), photo("1613977257363-707ba9348227")],
    featured: false,
  },
  {
    title: "Beach villa in Inani",
    description:
      "Wake up to the sea. Private path to Inani beach, open terraces and an outdoor kitchen.",
    price: 85000000,
    purpose: "sale",
    category: "villa",
    location: { city: "Cox's Bazar", area: "Inani" },
    bedrooms: 4,
    bathrooms: 4,
    size: 4800,
    images: [photo("1600563438938-a9a27216b4f5"), photo("1628624747186-a941c476b7ef")],
    featured: true,
  },
  {
    title: "Tea-garden villa in Sylhet",
    description: "Quiet villa next to the tea gardens, with mountain views from every room.",
    price: 350000,
    purpose: "rent",
    category: "villa",
    location: { city: "Sylhet", area: "Khadimnagar" },
    bedrooms: 4,
    bathrooms: 4,
    size: 4000,
    images: [photo("1600585152220-90363fe7e115"), photo("1564078516393-cf04bd966897")],
    featured: false,
  },
  {
    title: "Modern villa in Purbachal",
    description: "New-build villa in the planned Purbachal city, close to the expressway.",
    price: 72000000,
    purpose: "sale",
    category: "villa",
    location: { city: "Narayanganj", area: "Purbachal" },
    bedrooms: 5,
    bathrooms: 5,
    size: 5000,
    images: [photo("1512917774080-9991f1c4c750"), photo("1600573472550-8090b5e0745e")],
    featured: false,
  },

  // ---------- Land ----------
  {
    title: "5 katha plot in Purbachal",
    description: "RAJUK plot with all papers ready, on a 40-feet road in Sector 15.",
    price: 25000000,
    purpose: "sale",
    category: "land",
    location: { city: "Narayanganj", area: "Purbachal" },
    size: 3600,
    images: [photo("1500382017468-9049fed747ef")],
    featured: false,
  },
  {
    title: "Corner plot in Bashundhara",
    description: "3 katha corner plot in Block N, ready for construction.",
    price: 45000000,
    purpose: "sale",
    category: "land",
    location: { city: "Dhaka", area: "Bashundhara" },
    size: 2160,
    images: [photo("1500382017468-9049fed747ef")],
    featured: false,
  },
  {
    title: "Resort land near Marine Drive",
    description:
      "1 bigha of land near the Marine Drive road, ideal for a resort or holiday cottages.",
    price: 60000000,
    purpose: "sale",
    category: "land",
    location: { city: "Cox's Bazar", area: "Marine Drive" },
    size: 14400,
    images: [photo("1500382017468-9049fed747ef")],
    featured: true,
  },
];

// ---------- Extra details, added to every sample ----------

// More photos for the gallery
const interiors = [
  "1502672260266-1c1ef2d93688",
  "1522708323590-d24dbb6b0267",
  "1560448204-e02f11c3d0e2",
  "1493809842364-78817add7ffb",
  "1484154218962-a197022b5858",
  "1600210492486-724fe5c67fb0",
  "1600566753190-17f0baa2a6c3",
  "1600607687939-ce8a6c25118c",
  "1615571022219-eb45cf7faa9d",
  "1600585154526-990dced4db0d",
];
const landscapes = [
  "1470071459604-3b5ec3a7fe05",
  "1501785888041-af3ef285b470",
  "1500530855697-b586d89ba3ee",
];

const amenitiesByCategory = {
  apartment: [
    "Lift",
    "Generator backup",
    "24/7 security",
    "CCTV",
    "Car parking",
    "Gas connection",
    "Rooftop access",
    "Intercom",
  ],
  house: [
    "Private garden",
    "Car garage",
    "Rooftop terrace",
    "Generator backup",
    "Deep tube well",
    "CCTV",
    "Servant quarter",
  ],
  villa: [
    "Swimming pool",
    "Private garden",
    "Home theater",
    "Smart home",
    "Gym",
    "Generator backup",
    "24/7 security",
    "Car garage",
  ],
  land: [
    "Road access",
    "Electricity line nearby",
    "Gas line nearby",
    "Clear papers",
    "Ready for construction",
  ],
};
const furnishing = ["Unfurnished", "Semi-furnished", "Fully furnished"];
const facings = ["South", "North", "East", "West", "South-East"];
const parkingByCategory = { apartment: 1, house: 2, villa: 3 };

function addDetails(property, i) {
  const isLand = property.category === "land";

  // 5 photos in total (land: its own photo + 3 landscapes)
  const extra = isLand
    ? landscapes.map(photo)
    : [0, 1, 2, 3].map((n) => photo(interiors[(i * 3 + n) % interiors.length]));
  const images = [...new Set([...property.images, ...extra])].slice(0, 5);

  // A different mix of features for each home
  const list = amenitiesByCategory[property.category];
  const amenities = list.filter((_, n) => (n + i) % 4 !== 0);

  return {
    ...property,
    images,
    amenities,
    ...(isLand
      ? { facing: facings[i % facings.length] }
      : {
          yearBuilt: 2014 + (i % 11),
          parking: parkingByCategory[property.category],
          furnished: furnishing[i % furnishing.length],
          facing: facings[i % facings.length],
        }),
  };
}

export const sampleProperties = baseProperties.map(addDetails);
