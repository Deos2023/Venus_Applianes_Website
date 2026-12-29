import { acProducts } from "./ac-selection-data";
import { getPopularACsByBrand, fixGalleryImage } from "./gallery-service";

export interface ACModel {
  id: string;
  brand: string;
  type: string;
  inverter: "inverter" | "non-inverter";
  tonnage: string;
  starRating: string;
  price: number;
  modelNumber: string;
  features: string[];
  image: string;
  description: string;
}

// This would typically come from an API, but for this demo we'll hard-code some data
export const acModels: ACModel[] = [
  {
    id: "hitachi-split-1t-inv-5star-rak-e512pcdib-rac-512wcdie",
    brand: "hitachi",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "RAK.E512PCDIB/RAC.512WCDIE",
    price: 37600,
    features: ["Toushi Plus 5400SXL", "4-Way Swing", "Ice Clean FrostWash"],
    image: "/lovable-uploads/hitachi/RAK.E512PCBIB-RAC.512WCBIE/1.webp",
    description: "HITACHI 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - TOUSHI PLUS 5400SXL (RAK.E512PCDIB/RAC.512WCDIE)",
  },
  {
    id: "hitachi-split-1t-inv-5star-rak-v512pcdist-rac-512wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "RAK.V512PCDIST/RAC.512WCDIE",
    price: 38100,
    features: ["Yoshi 5500STXL", "4-Way Swing & Display", "FrostWash"],
    image: "/lovable-uploads/hitachi/E512PCAIB/1.webp",
    description: "HITACHI 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - YOSHI 5500STXL (RAK.V512PCDIST/RAC.512WCDIE)",
  },
  {
    id: "hitachi-split-1t-inv-3star-rak-e312pcdib-rac-312wcdie",
    brand: "hitachi",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "RAK.E312PCDIB/RAC.312WCDIE",
    price: 32100,
    features: ["Toushi Plus 3400SXL", "4-Way Swing", "100% Copper"],
    image: "/lovable-uploads/hitachi/RAK.E312PCAIBS-RAC.312WCAIE/1.webp",
    description: "HITACHI 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - TOUSHI PLUS 3400SXL (RAK.E312PCDIB/RAC.312WCDIE)",
  },
  {
    id: "hitachi-split-1t-noninv-2star-rak-b312pcaiba1-rac-312wcaid",
    brand: "hitachi",
    type: "split",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "2★",
    modelNumber: "RAK.B312PCAIBA1/RAC.312WCAID",
    price: 33500,
    features: ["Senpai 3200FL", "4-Way Swing", "Tropical Rotary"],
    image: "/lovable-uploads/hitachi/RAK.B312PCAIBA1-RAC312WCAID/1.webp",
    description: "HITACHI 1.0T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SENPAI 3200FL (RAK.B312PCAIBA1/RAC.312WCAID)",
  },
  {
    id: "hitachi-split-1-8t-inv-5star-rak-v522pcdiot",
    brand: "hitachi",
    type: "split",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "RAK.V522PCDIOT",
    price: 61200,
    features: ["Yoshi 5500STXL", "4-Way Swing & Display", "FrostWash"],
    image: "/lovable-uploads/hitachi/E522PCBIB/1.webp",
    description: "HITACHI 1.8T INVERTER 5 STAR SPLIT AC R32 GAS - YOSHI 5500STXL (RAK.V522PCDIOT)",
  },
  {
    id: "hitachi-split-1-8t-inv-3star-rak-e322pcdib-rac-322wcdie",
    brand: "hitachi",
    type: "split",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "RAK.E322PCDIB/RAC.322WCDIE",
    price: 47500,
    features: ["Toushi Plus 3400SXL", "4-Way Swing", "100% Copper"],
    image: "/lovable-uploads/hitachi/E312PCAIBS/1.webp",
    description: "HITACHI 1.8T INVERTER 3 STAR SPLIT AC R32 GAS - TOUSHI PLUS 3400SXL (RAK.E322PCDIB/RAC.322WCDIE)",
  },
  {
    id: "hitachi-split-2-0t-inv-3star-rak-y324pcdisl-rac-324wcdie",
    brand: "hitachi",
    type: "split",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "RAK.Y324PCDISL/RAC.324WCDIE",
    price: 52400,
    features: ["Sumo 3700XXL", "Wi-Fi Voice Command", "4-Way Swing"],
    image: "/lovable-uploads/hitachi/G324PCBISF/1.webp",
    description: "HITACHI 2.0T INVERTER 3 STAR SPLIT AC R32 GAS - SUMO 3700XXL (WI-FI VOICE COMMAND)",
  },
  // LG models
  {
    id: "lg-split-1-0t-inv-5star-us-q14enze",
    brand: "lg",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "US-Q14ENZE",
    price: 42500,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/lg/US-Q14ENZE/7.webp",
    description: "LG 1.0T INV 5★ US-Q14ENZE Split AC",
  },
  {
    id: "lg-split-1-0t-inv-3star-us-q12cnxe",
    brand: "lg",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "US-Q12CNXE",
    price: 36500,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/lg/US-Q12CNXE/1.webp",
    description: "LG 1.0T INV 3★ US-Q12CNXE Split AC",
  },
  {
    id: "lg-split-1-5t-inv-5star-us-q19fwze-wifi",
    brand: "lg",
    type: "split",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "US-Q19FWZE",
    price: 50500,
    features: ["Inverter", "Wi-Fi", "Energy Efficient"],
    image: "/lovable-uploads/lg/Q19FWZE/1.webp",
    description: "LG 1.5T INV 5★ US-Q19FWZE (WI-FI) Split AC",
  },
  {
    id: "lg-split-1-5t-inv-4star-us-q18nye",
    brand: "lg",
    type: "split",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "4★",
    modelNumber: "US-Q18JNYE",
    price: 42600,
    features: ["Inverter", "Wi-Fi", "Energy Efficient"],
    image: "/lovable-uploads/lg/Q18JNYE/1.webp",
    description: "LG 1.5T INV 4★ US-Q18JNYE   Split AC",
  },
  {
    id: "lg-split-1-5t-inv-3star-us-q18kwxe-wifi",
    brand: "lg",
    type: "split",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "US-Q18KWXE",
    price: 41500,
    features: ["Inverter", "Wi-Fi", "Energy Efficient"],
    image: "/lovable-uploads/lg/Q18TNXE/1.webp",
    description: "LG 1.5T INV 3★ US-Q18KWXE (WI-FI) Split AC",
  },
  {
    id: "lg-split-2-0t-inv-3star-us-q24enxe",
    brand: "lg",
    type: "split",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "US-Q24ENXE",
    price: 56500,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/lg/US-Q24ENXE/1.webp",
    description: "LG 2.0T INV 3★ US-Q24ENXE Split AC",
  },
  // Voltas models
  {
    id: "voltas-1.0t-noninv-3star-123vectraplatina",
    brand: "voltas",
    type: "window",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "123 VECTRA PLATINA",
    price: 28200,
    features: ["High cooling", "Energy efficient"],
    image: "/lovable-uploads/voltas/123 VECTRA PLATINA/1.webp",
    description: "VOLTAS 1.0T NON INV 3★ 123 VECTRA PLATINA Window AC",
  },
  {
    id: "voltas-split-1-0t-inv-5star-125v-vectra-elite-dup",
    brand: "voltas",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "125V_VECTRA_ELITE",
    price: 36700,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/voltas/125V_VECTRA_ELITE/1.webp",
    description: "VOLTAS 1.0T INV 5★ 125V VECTRA ELITE Split AC",
  },
  {
    id: "voltas-split-1-0t-inv-3star-123v-vectra-elite-dup",
    brand: "voltas",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "123V_VECTRA_ELITE",
    price: 31700,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/voltas/123V_VECTRA_ELITE/1.webp",
    description: "VOLTAS 1.0T INV 3★ 123V VECTRA ELITE Split AC",
  },
  {
    id: "voltas-1.5t-inv-5star-185vvectrapearl",
    brand: "voltas",
    type: "window",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "185V VECTRA PEARL",
    price: 36500,
    features: ["Inverter compressor", "High efficiency"],
    image: "/lovable-uploads/voltas/185V VECTRA PEARL/1.webp",
    description: "VOLTAS 1.5T INV 5★ 185V VECTRA PEARL Window AC",
  },
  {
    id: "voltas-1.5t-noninv-3star-183vectrapearl",
    brand: "voltas",
    type: "window",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183 VECTRA PEARL",
    price: 30831,
    features: ["Energy saving", "Turbo cooling"],
    image: "/lovable-uploads/voltas/183 VECTRA PEARL/1.webp",
    description: "VOLTAS 1.5T NON INV 3★ 183 VECTRA PEARL Window AC",
  },
  // Daikin models
  {
    id: "daikin-split-1-0t-inv-3star-gtkc35uv16-ftkc35uv16",
    brand: "daikin",
    type: "split",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "GTKC35UV16/FTKC35UV16",
    price: 34300,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/daikin/GTKC35UV16/1.webp",
    description: "DAIKIN 1.0T INV 3★ GTKC35UV16/FTKC35UV16 Split AC",
  },
  {
    id: "daikin-split-1-5t-inv-3star-gtkc50uv16-ftkc50uv16",
    brand: "daikin",
    type: "split",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "GTKC50UV16/FTKC50UV16",
    price: 37500,
    features: ["Inverter", "Energy Efficient"],
    image: "/lovable-uploads/daikin/GTKC35UV16/1.webp",
    description: "DAIKIN 1.5T INV 3★ GTKC50UV16/FTKC50UV16 Split AC",
  }
];

export const getTonnageOptions = (brand: string): string[] => {
  const normalized = brand.toLowerCase().trim();
  const tonnages = new Set<string>();

  acProducts
    .filter((model) => model.brand.toLowerCase() === normalized)
    .forEach((model) => tonnages.add(model.tonnage));

  if (tonnages.size === 0) {
    acModels
      .filter((model) => model.brand.toLowerCase() === normalized)
      .forEach((model) => tonnages.add(model.tonnage));
  }

  return Array.from(tonnages).sort((a, b) => parseFloat(a) - parseFloat(b));
};

export const getStarRatings = (brand: string, tonnage: string): string[] => {
  const normalized = brand.toLowerCase().trim();
  const ratings = new Set<string>();

  acProducts
    .filter((model) => model.brand.toLowerCase() === normalized && model.tonnage === tonnage)
    .forEach((model) => ratings.add(model.starRating));

  if (ratings.size === 0) {
    acModels
      .filter((model) => model.brand.toLowerCase() === normalized && model.tonnage === tonnage)
      .forEach((model) => ratings.add(model.starRating));
  }

  return Array.from(ratings).sort((a, b) => parseInt(a) - parseInt(b));
};

export const getACModel = (
  brand: string,
  tonnage: string,
  starRating: string
): ACModel | undefined => {
  const normalized = brand.toLowerCase().trim();
  const product = acProducts.find(
    (model) =>
      model.brand.toLowerCase() === normalized &&
      model.tonnage === tonnage &&
      model.starRating === starRating
  );
  if (product) {
    return {
      id: product.id,
      brand: product.brand,
      type: product.type,
      inverter: product.inverter,
      tonnage: product.tonnage,
      starRating: product.starRating,
      price: product.price,
      modelNumber: product.modelNumber,
      features: product.features || [],
      image: productFixImage(product.image || (product.images && product.images[0]) || ""),
      description: product.description || `${product.brand.toUpperCase()} ${product.tonnage} ${product.starRating} AC`,
    };
  }
  return acModels.find(
    (model) =>
      model.brand.toLowerCase() === normalized &&
      model.tonnage === tonnage &&
      model.starRating === starRating
  );
};

export const getACModels = (brand: string): ACModel[] => {
  const normalized = brand.toLowerCase().trim();
  // Return top 10 recently popular models with individual original images
  const popular = getPopularACsByBrand(normalized, "all", 10);
  if (popular.length > 0) {
    return popular.map((p) => ({
      id: p.id,
      brand: p.brand,
      type: p.type,
      inverter: p.inverter,
      tonnage: p.tonnage,
      starRating: p.starRating,
      price: p.price,
      modelNumber: p.modelNumber,
      features: p.features || [],
      image: fixGalleryImage(p.image || (p.images && p.images[0]) || ""),
      description: p.description || `${p.brand.toUpperCase()} ${p.tonnage} ${p.starRating} AC`,
    }));
  }
  return acModels.filter((model) => model.brand.toLowerCase() === normalized);
};

function productFixImage(img?: string): string {
  return fixGalleryImage(img);
}
