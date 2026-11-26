export interface ACProduct {
  id: string;
  type: ACType;
  brand: Brand;
  inverter: InverterType;
  tonnage: string;
  starRating: string;
  modelNumber: string;
  price: number;
  mrp?: number; // Maximum Retail Price
  features: string[];
  image: string; // Main image (for backward compatibility)
  images: string[]; // Array of images for product gallery
  description: string;
  coolingCapacity?: string; // CC in watts
  indoorUnitDimensions?: string; // IDU dimensions
  outdoorUnitDimensions?: string; // ODU dimensions
  productUrl?: string; // Product specification URL
  gasType?: string; // R32, R410A etc
  specialFeatures?: string[]; // Additional special features like Streamer Discharge
  airWing?: string;
}

export type ACType =
  | "split"
  | "window"
  | "cassette"
  | "multi-split"
  | "one-way-cassette"
  | "tower"
  | "geyser";
export type Brand =
  | "o-general"
  | "mitsubishi-heavy"
  | "mitsubishi-electric"
  | "mitsubishi-akabishi"
  | "daikin"
  | "panasonic"
  | "blue-star"
  | "carrier"
  | "hitachi"
  | "lg"
  | "voltas"
  | "hisense"
  | "godrej"
  | "lloyd"
  | "vestar"
  | "haier"
  | "bpl"
  | "IFB";
export type InverterType = "inverter" | "non-inverter";

export const acTypes: { id: ACType; name: string; image: string }[] = [
  {
    id: "split",
    name: "SPLIT AC",
    image: "/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.png",
  },
  {
    id: "window",
    name: "WINDOW AC",
    image: "/lovable-uploads/e9e6f48b-038f-4a14-9b10-baead8c7a7e8.png",
  },
  {
    id: "one-way-cassette",
    name: "1-WAY CASSETTE AC",
    image: "/lovable-uploads/0c6a71d3-919c-4b3f-96dd-09055ff138b8.png",
  },
  {
    id: "cassette",
    name: "4-WAY CASSETTE AC",
    image: "/lovable-uploads/7994dc55-fdbd-440b-8eca-97984f41f39b.png",
  },
  {
    id: "multi-split",
    name: "MULTI AC",
    image: "/lovable-uploads/31389003-e760-4a88-b98d-1952c74143ec.png",
  },
  {
    id: "geyser",
    name: "WATER GEYSER",
    image: "/lovable-uploads/geysers/venus-water-geyser.png",
  },
];

export const brands: { id: Brand; name: string; logo: string }[] = [
  {
    id: "o-general",
    name: "O GENERAL",
    logo: "/lovable-uploads/1524253e-afab-4038-9a4e-2af8f24418c1.png",
  },
  {
    id: "mitsubishi-heavy",
    name: "MITSUBISHI HEAVY INDUSTRIES",
    logo: "/lovable-uploads/2b6a0337-071e-49f0-8853-b8d4ad5c5f6d.png",
  },
  {
    id: "mitsubishi-electric",
    name: "MITSUBISHI ELECTRIC",
    logo: "/lovable-uploads/97d42845-0d65-42cd-9e69-51af08f84088.png",
  },
  {
    id: "mitsubishi-akabishi",
    name: "MITSUBISHI ELECTRIC AKABISHI",
    logo: "/lovable-uploads/97d42845-0d65-42cd-9e69-51af08f84088.png",
  },
  {
    id: "daikin",
    name: "DAIKIN",
    logo: "/lovable-uploads/94100e13-1446-47ff-8bb4-4cd8fb95035f.png",
  },
  {
    id: "panasonic",
    name: "PANASONIC",
    logo: "/lovable-uploads/43b71c61-896e-4271-a7b2-a9a165a9f892.png",
  },
  {
    id: "blue-star",
    name: "BLUE STAR",
    logo: "/lovable-uploads/72002498-a99e-40af-8002-2a7eddb8ffc5.png",
  },
  {
    id: "carrier",
    name: "CARRIER",
    logo: "/lovable-uploads/4e7ddae9-0f68-40af-a6e0-27ecaa0e02ca.png",
  },
  {
    id: "hitachi",
    name: "HITACHI",
    logo: "/lovable-uploads/833f8e8e-835d-435d-9db4-82dc17c80ebb.png",
  },
  {
    id: "lg",
    name: "LG",
    logo: "/lovable-uploads/19ec5cdd-688a-4aa4-8d7f-df035add0390.png",
  },
  {
    id: "voltas",
    name: "VOLTAS",
    logo: "/lovable-uploads/8ff31e4e-43c0-4f22-ad82-55bca8c06340.png",
  },
  {
    id: "hisense",
    name: "HISENSE",
    logo: "/lovable-uploads/47dd82e6-33be-4d8e-b007-32a8c50c3375.png",
  },
  {
    id: "godrej",
    name: "GODREJ",
    logo: "/lovable-uploads/0695482c-4008-45c0-9890-f4ce6044eaab.png",
  },
  {
    id: "lloyd",
    name: "LLOYD",
    logo: "/lovable-uploads/61f614fc-2d7d-41ac-8c3a-78da8cf34f77.png",
  },
  {
    id: "vestar",
    name: "VESTAR",
    logo: "/lovable-uploads/f9296fe5-440f-4f69-93f6-77b88ffc76aa.png",
  },

];

export const inverterTypes: { id: InverterType; name: string }[] = [
  { id: "inverter", name: "Inverter AC" },
  { id: "non-inverter", name: "Non-Inverter AC" },
];

export const tonnageOptions = [
  "1.0T",
  "1.1T",
  "1.14T",
  "1.3T",
  "1.5T",
  "1.6T",
  "1.8T",
  "1.95T",
  "2.0T",
  "2.1T",
  "2.2T",
  "2.5T",
  "2.6T",
  "3.0T",
  "3.6T",
  ".8T",
];
export const starRatings = ["1★", "2★", "3★", "4★", "5★"];

// VOLTAS

// This is just a subset of the data for example purposes
// In a real application, you would have a complete database
// Duplicate products by modelNumber removed (kept first occurrence only)
export const acProducts: ACProduct[] = [
  {
    id: "carrier-tower-2-0t-inv-cfii-070r1-0csr5",
    type: "tower",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "CFII-070R1-0CSR5",
    price: 89000,
    mrp: 89000,
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:42259efa-2821-4549-b08d-d7fc71ed5c86",
    features: [
      "Inverter",
      "3 Star"
    ],
    image: "/lovable-uploads/carrier/carrier-2-0t-inv/1.jpg",
    images: [
      "/lovable-uploads/carrier/carrier-2-0t-inv/1.jpg",
      "/lovable-uploads/carrier/carrier-2-0t-inv/2.jpg"
    ],
    description: "Carrier 2.0T Inverter 3 Star Tower AC R32 Gas- CFII-070R1-0CSR5. Only product without pipe. ₹89000/-."
  },
  {
    id: "carrier-tower-3-0t-inv-cfii-109r1-0csr5",
    type: "tower",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "3★",
    modelNumber: "CFII-109R1-0CSR5",
    price: 112000,
    mrp: 112000,
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:42259efa-2821-4549-b08d-d7fc71ed5c86",
    features: [
      "Inverter",
      "3 Star"
    ],
    image: "/lovable-uploads/tower/carrier-3-0t-inv/1.jpg",
    images: [
      "/lovable-uploads/tower/carrier-3-0t-inv/1.jpg",
      "/lovable-uploads/tower/carrier-3-0t-inv/2.webp"
    ],
    description: "Carrier 3.0 Inverter 3 Star Tower AC R32 Gas- CFII-109R1-0CSR5. Only product without pipe. ₹112000/-."
  },
  {
    id: "voltas-tower-3-0t-noninv-fac36czmm",
    type: "tower",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "3.0T",
    starRating: "",
    modelNumber: "FAC 36 CZMM",
    price: 96100,
    mrp: 108900,
    indoorUnitDimensions: "H-70.8\" X W-21.6\" X 13.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:118c86c1-c5ab-461a-9e07-4c08135e31a4",
    features: [
      "Non-Inverter",
      "3 Phase 440V Needed"
    ],
    image: "/lovable-uploads/tower/voltas-3-0t-noninv/1.webp",
    images: [
      "/lovable-uploads/tower/voltas-3-0t-noninv/1.webp",
      "/lovable-uploads/tower/voltas-3-0t-noninv/2.webp",
      "/lovable-uploads/tower/voltas-3-0t-noninv/3.jpg"
    ],
    description: "Voltas 3.0T (Non Inverter) Tower AC R32 Gas- FAC 36 CZMM. Only product without pipe. MRP 108900, 96100/-"
  },
  {
    id: "carrier-tower-4-0t-inv-cfii-135r1-0csr5",
    type: "tower",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "3★",
    modelNumber: "CFII-135R1-0CSR5",
    price: 138000,
    mrp: 138000,
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:42259efa-2821-4549-b08d-d7fc71ed5c86",
    features: [
      "Inverter",
      "3 Star"
    ],
    image: "/lovable-uploads/tower/carrier-3-0t-inv/1.jpg",
    images: [
      "/lovable-uploads/tower/carrier-3-0t-inv/1.jpg",
      "/lovable-uploads/tower/carrier-3-0t-inv/2.webp"
    ],
    description: "Carrier 4.0 Inverter 3 Star Tower AC R32 Gas- CFII-135R1-0CSR5. Only product without pipe. ₹138000/-."
  },
  {
    id: "voltas-tower-4-0t-noninv-fac48czmm",
    type: "tower",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "4.0T",
    starRating: "",
    modelNumber: "FAC 48 CZMM",
    price: 114500,
    mrp: 127990,
    indoorUnitDimensions: "H-70.8\" X W-21.6\" X 13.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:118c86c1-c5ab-461a-9e07-4c08135e31a4",
    features: [
      "Non-Inverter"
    ],
    image: "/lovable-uploads/tower/voltas-4-0t-noninv/1.jpg",
    images: [
      "/lovable-uploads/tower/voltas-4-0t-noninv/1.jpg",
      "/lovable-uploads/tower/voltas-4-0t-noninv/2.jpg",
      "/lovable-uploads/tower/voltas-4-0t-noninv/3.jpg"
    ],
    description: "Voltas 4.0T (Non Inverter) Tower AC R32 Gas- FAC 48 CZMM. Only product without pipe. MRP 127990, 114500/-"
  },
  {
    id: "panasonic-split-1-5t-inv-5star-cscu-eu18bky5x",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "CS/CU-EU18BKY5X",
    price: 44551,
    mrp: 64400,
    coolingCapacity: "5100W",
    indoorUnitDimensions: "W-40.9\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu18bky5xf.html",
    features: [
      "Inverter",
      "7 in 1"
    ],
    image: "/lovable-uploads/panasonic/EU18BKY5X/1.png",
    images: [
      "/lovable-uploads/panasonic/EU18BKY5X/1.png",
      "/lovable-uploads/panasonic/EU18BKY5X/2.jpg",
      "/lovable-uploads/panasonic/EU18BKY5X/3.jpg"
    ],
    description: "Panasonic 1.5T Inverter 5 Star Split AC R32 Gas - CS/CU-EU18BKY5X (7 in 1), MRP 64400, 44551/-"
  },
  {
    id: "panasonic-split-1-5t-inv-5star-cscu-eu18bky5xfm-wifi",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "CS/CU-EU18BKY5XFM",
    price: 45531,
    mrp: 68900,
    coolingCapacity: "5100W",
    indoorUnitDimensions: "W-40.9\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu18bky5xfm.html",
    features: [
      "Inverter",
      "7 in 1",
      "Wi-Fi"
    ],
    image: "/lovable-uploads/panasonic/CSCU-EU18BKY5XFM/1.jpg",
    images: [
      "/lovable-uploads/panasonic/CSCU-EU18BKY5XFM/1.jpg",
      "/lovable-uploads/panasonic/CSCU-EU18BKY5XFM/2.avif",
      "/lovable-uploads/panasonic/CSCU-EU18BKY5XFM/3.jpg"
    ],
    description: "Panasonic 1.5T Inverter 5 Star Split AC R32 Gas - CS/CU-EU18BKY5XFM (7 in 1, Wi-Fi), MRP 68900, 45531/-"
  },
  {
    id: "panasonic-split-1-5t-inv-3star-cscu-ru18bky",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "CS/CU-RU18BKY",
    price: 37035,
    mrp: 56400,
    coolingCapacity: "5100W",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-ru18bky.html",
    features: [
      "Inverter",
      "7 in 1"
    ],
    image: "/lovable-uploads/panasonic/CSCU-RU18BKY/1.png",
    images: [
      "/lovable-uploads/panasonic/CSCU-RU18BKY/1.png",
      "/lovable-uploads/panasonic/CSCU-RU18BKY/2.webp",
      "/lovable-uploads/panasonic/CSCU-RU18BKY/3.webp"
    ],
    description: "Panasonic 1.5T Inverter 3 Star Split AC R32 Gas - CS/CU-RU18BKY (7 in 1), MRP 56400, 37035/-"
  },
  {
    id: "panasonic-split-1-5t-inv-3star-cscu-ru18bky1",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "CS/CU-RU18BKY1",
    price: 36221,
    mrp: 55400,
    coolingCapacity: "4800W",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-ru18bky-1.html",
    features: [
      "Inverter",
      "7 in 1"
    ],
    image: "/lovable-uploads/panasonic/CSCU-RU18BKY1/1.jpg",
    images: [
      "/lovable-uploads/panasonic/CSCU-RU18BKY1/1.jpg",
      "/lovable-uploads/panasonic/CSCU-RU18BKY1/2.jpg",
      "/lovable-uploads/panasonic/CSCU-RU18BKY1/3.webp"
    ],
    description: "Panasonic 1.5T Inverter 3 Star Split AC R32 Gas - CS/CU-RU18BKY1 (7 in 1), MRP 55400, 36221/-"
  },
  {
    id: "panasonic-split-1-5t-inv-3star-cscu-eu18bky3",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "CS/CU-EU18BKY3",
    price: 38671,
    mrp: 56400,
    coolingCapacity: "5050W",
    indoorUnitDimensions: "W-34.2\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu18bky3.html",
    features: [
      "Inverter",
      "7 in 1"
    ],
    image: "/lovable-uploads/panasonic/CSCU-EU18BKY3/1.png",
    images: [
      "/lovable-uploads/panasonic/CSCU-EU18BKY3/1.png",
      "/lovable-uploads/panasonic/CSCU-EU18BKY3/2.jpg",
      "/lovable-uploads/panasonic/CSCU-EU18BKY3/3.jpg",
      "/lovable-uploads/panasonic/CSCU-EU18BKY3/4.jpeg"
    ],
    description: "Panasonic 1.5T Inverter 3 Star Split AC R32 Gas - CS/CU-EU18BKY3 (7 in 1), MRP 56400, 38671/-"
  },
  {
    id: "panasonic-split-1-5t-inv-3star-cscu-eu18bky3fm-wifi",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "CS/CU-EU18BKY3FM",
    price: 40033,
    mrp: 60900,
    coolingCapacity: "5050W",
    indoorUnitDimensions: "W-34.2\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu18bky3fm.html",
    features: [
      "Inverter",
      "7 in 1",
      "Wi-Fi"
    ],
    image: "/lovable-uploads/panasonic/CSCU-EU18BKY3FM/1.png",
    images: [
      "/lovable-uploads/panasonic/CSCU-EU18BKY3FM/1.png",
      "/lovable-uploads/panasonic/CSCU-EU18BKY3FM/2.jpg",
      "/lovable-uploads/panasonic/CSCU-EU18BKY3FM/3.webp"
    ],
    description: "Panasonic 1.5T Inverter 3 Star Split AC R32 Gas - CS/CU-EU18BKY3FM (7 in 1, Wi-Fi), MRP 60900, 40033/-"
  },
  {
    id: "daikin-split-1t-inv-5star",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKU35UV16",
    price: 38600,
    mrp: 41500,
    coolingCapacity: "3500W",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/product/ftku35uv16",
    features: [
      "Power Chill Operation",
      "Econo Mode",
      "Coanda Airflow",
      "PM 2.5 Filter",
      "Wi-Fi Optional",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTKU35UV16/1.png",
    images: [
      "/lovable-uploads/daikin/FTKU35UV16/1.png",
      "/lovable-uploads/daikin/FTKU35UV16/2.jpg",
      "/lovable-uploads/daikin/FTKU35UV16/3.jpg"
    ],
    description: "DAIKIN 1.0T INV 5* FTKU35UV16 with advanced Japanese technology"
  },
  {
    id: "lg-split-1-5t-inv-5star",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "US-Q19BNZE",
    price: 46000,
    mrp: 48500,
    coolingCapacity: "5000W",
    indoorUnitDimensions: "W-39.3\" X H-13.6\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/lg-us-q19bnze",
    features: [
      "Dual Inverter Compressor",
      "AI Convertible 6-in-1 Cooling",
      "HD Filter with Anti-Virus Protection",
      "Smart Diagnosis",
      "4-Way Swing"
    ],
    image: "/lovable-uploads/lg/US-Q19BNZE/1.avif",
    images: [
      "/lovable-uploads/lg/US-Q19BNZE/1.avif",
      "/lovable-uploads/lg/US-Q19BNZE/2.avif",
      "/lovable-uploads/lg/US-Q19BNZE/3.avif",
      "/lovable-uploads/lg/US-Q19BNZE/4.avif"
    ],
    description: "LG 1.5T INV 5* US-Q19BNZE with AI technology and superior cooling"
  },
  {
    id: "lg-split-1-5t-inv-5star-us-q19enze",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "US-Q19ENZE",
    price: 47200,
    mrp: 51490,
    coolingCapacity: "5000W",
    indoorUnitDimensions: "W-39.3\" X H-13.6\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q19enze/?srsltid=AfmBOooEr8oOViuMGaCvEUsBx3i3_McDRsLZ-upCrCpo1alGYR23QWf1",
    features: [
      "Dual Inverter Compressor",
      "AI Convertible 6-in-1 Cooling",
      "HD Filter with Anti-Virus Protection",
      "Smart Diagnosis",
      "4-Way Swing"
    ],
    image: "/lovable-uploads/lg/Q19ENZE/1.jpeg",
    images: [
      "/lovable-uploads/lg/Q19ENZE/1.jpeg",
      "/lovable-uploads/lg/Q19ENZE/2.jpg",
      "/lovable-uploads/lg/Q19ENZE/3.jpeg",
      "/lovable-uploads/lg/Q19ENZE/4.jpg"
    ],
    description: "LG 1.5T INV 5* US-Q19ENZE with AI technology and superior cooling"
  },
  {
    id: "lg-split-1-5t-inv-5star-us-q19fnze",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "US-Q19FNZE ",
    price: 49200,
    mrp: 85990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-39.3\" X H-13.6\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q19fnze/?srsltid=AfmBOoqkiZUMcG5ThhcSPTkLVrvbwuGe9JCDRHyOMSS8P9F5gqD2C80H",
    features: [
      "Dual Inverter Compressor",
      "AI Convertible 6-in-1 Cooling",
      "HD Filter with Anti-Virus Protection",
      "Smart Diagnosis",
      "4-Way Swing"
    ],
    image: "/lovable-uploads/lg/Q19ENZE/1.jpeg",
    images: [
      "/lovable-uploads/lg/Q19ENZE/1.jpeg",
      "/lovable-uploads/lg/Q19ENZE/2.jpg",
      "/lovable-uploads/lg/Q19ENZE/3.jpeg",
      "/lovable-uploads/lg/Q19ENZE/4.jpg"
    ],
    description: "LG 1.5T INV 5* US-Q19FNZE  with AI technology and superior cooling"
  },
  {
    id: "voltas-window-1-5t-inv-5star-185v-vertis-elite-a",
    type: "window",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "185V VERTIS ELITE A",
    price: 36500,
    mrp: 49990,
    coolingCapacity: "5050",
    indoorUnitDimensions: "H-17\" X W-26\" X D-27.8\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-inverter-window-ac-1-5-ton-5-star-185v-vertis-elite-a?srsltid=AfmBOoqxkzMb-76o-Btv5fcJGesZsVjpBQSXCVVebixuLRG8NXoakTnb",
    features: [
      "High Energy Efficiency",
      "Anti-dust Filter",
      "Sleep Mode",
      "Self Diagnosis",
      "Copper Condenser"
    ],
    image: "/lovable-uploads/voltas/185V VECTRA PEARL/1.webp",
    images: [
      "/lovable-uploads/voltas/185V VECTRA PEARL/1.webp",
      "/lovable-uploads/voltas/185V VECTRA PEARL/2.webp",
      "/lovable-uploads/voltas/185V VECTRA PEARL/3.webp",
      "/lovable-uploads/voltas/185V VECTRA PEARL/4.webp"
    ],
    description: "VOLTAS 1.5T INV 5* 185V VERTIS ELITE Window AC with modern features"
  },
  {
    id: "voltas-window-1-5t-inv-3star-183v-vertis-elite",
    type: "window",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183V VERTIS ELITE",
    price: 32963,
    mrp: 32963,
    coolingCapacity: "4900",
    indoorUnitDimensions: "H-17\" X W-26\" X D-27.8\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-split-ac-1-5-ton-3-star-183v-vertis-elite?srsltid=AfmBOooCs3SsKZl11aPtina9r78dLunhkWalPsAJMYYqInHFl9esm71r",
    features: [
      "High Energy Efficiency",
      "Anti-dust Filter",
      "Sleep Mode",
      "Self Diagnosis",
      "Copper Condenser"
    ],
    image: "/lovable-uploads/voltas/185V VECTRA PEARL/1.webp",
    images: [
      "/lovable-uploads/voltas/185V VECTRA PEARL/1.webp",
      "/lovable-uploads/voltas/185V VECTRA PEARL/2.webp",
      "/lovable-uploads/voltas/185V VECTRA PEARL/3.webp",
      "/lovable-uploads/voltas/185V VECTRA PEARL/4.webp"
    ],
    description: "VOLTAS 1.5T INV 3* 183V VERTIS ELITE Window AC with modern features"
  },
  {
    id: "daikin-split-1-5t-inv-5star-ftkm50uv16u",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FTKM50UV16U",
    price: 45000,
    mrp: 67200,
    coolingCapacity: "5280",
    indoorUnitDimensions: "W-34.8\" X H-11.7\" ",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkm/5/ftkm",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "DAIKIN 1.5T INV 5★ FTKM60UV16 Split AC"
  },
  {
    id: "daikin-split-1-8t-inv-5star-jtkj60uv16u",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "JTKJ60UV16U",
    price: 66000,
    mrp: 92200,
    coolingCapacity: "6200",
    indoorUnitDimensions: " W-34.8\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/jtkj/6.0/jtkj",
    specialFeatures: [
          "Streamer Discharge"
    ],
    features: [
      "Digital Inverter Technology",
      "Streamer Discharge",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/2.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/3.webp"
    ],
    description: "DAIKIN 1.8T INVERTER 5 STAR SPLIT AC R32 GAS STREAMER DISCHARGE"
  },
  {
    id: "daikin-split-1-5t-inv-5star-atkm50uv16u",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "ATKM50UV16U",
    price: 46000,
    mrp: 67200,
    coolingCapacity: "5280",
    indoorUnitDimensions: "W-34.8\" X H-11.7\" ",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/atkm/5.28/atkm50u",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "DAIKIN 1.5T INV 5★ ATKM50UV16U Split AC"
  },
  {
    id: "daikin-split-1-5t-inv-3star-atkl50uv16v",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "ATKL50UV16V",
    price: 38000,
    mrp: 58400,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-35.7\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/atkl/5.0/atkl",
    features: [
      "Digital Inverter Technology",
      "Energy efficient",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/ATKL35UV16W/1.jpg",
    images: [
      "/lovable-uploads/daikin/ATKL35UV16W/1.jpg",
      "/lovable-uploads/daikin/ATKL35UV16W/2.jpg",
      "/lovable-uploads/daikin/ATKL35UV16W/3.webp"
    ],
    description: "DAIKIN 1.5T INVERTER 3 STAR SPLIT AC R32 GAS"
  },
  {
    id: "daikin-split-1-8t-inv-5star-ftkm60uv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "FTKM60UV16",
    price: 61100,
    mrp: 83900,
    coolingCapacity: "6200",
    indoorUnitDimensions: "W-34.8\" X  H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkm/6/ftkm",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "DAIKIN 1.8T INV 5★ FTKM60UV16 Split AC"
  },
  {
    id: "daikin-split-1-8t-inv-3star-ftkl60uv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "FTKL60UV16",
    price: 50900,
    mrp: 72900,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-34.8\" X  H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkl/6.0/ftkl",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL60UV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTKL60UV16/1.jpg",
      "/lovable-uploads/daikin/FTKL60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL60UV16/3.jpg"
    ],
    description: "DAIKIN 1.8T INV 3★ FTKL60UV16 Split AC"
  },
  {
    id: "daikin-split-1-8t-inv-3star-atkl60uv16v",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "ATKL60UV16V",
    price: 50900,
    mrp: 72900,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-35.7\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/atkl/6.0/atkl",
    features: [
      "Digital Inverter Technology",
      "Energy efficient",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/ATKL35UV16W/1.jpg",
    images: [
      "/lovable-uploads/daikin/ATKL35UV16W/1.jpg",
      "/lovable-uploads/daikin/ATKL35UV16W/2.jpg",
      "/lovable-uploads/daikin/ATKL35UV16W/3.webp"
    ],
    description: "DAIKIN 1.8T INVERTER 3 ATKL60UV16V STAR SPLIT AC R32 GAS"
  },
  {
    id: "daikin-split-1-5t-inv-3star-ftkl50uv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "FTKL50UV16",
    price: 38000,
    mrp: 58400,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-35.7\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkl/5.0/ftkl",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL60UV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTKL60UV16/1.jpg",
      "/lovable-uploads/daikin/FTKL60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL60UV16/3.jpg"
    ],
    description: "DAIKIN 1.5T INV 3★ FTKL50UV16 Split AC"
  },
  {
    id: "daikin-split-1t-inv-3star-hot-cold-ftht60uv16u",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "FTHT60UV16U",
    price: 55600,
    mrp: 76600,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-34.8\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftht/6/ftht",
    specialFeatures: [
          "Hot & Cold"
    ],
    features: [
      "Digital Inverter Technology",
      "Hot & Cold",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
      "/lovable-uploads/daikin/FTHT35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTHT35UV16W/3.webp"
    ],
    description: "DAIKIN 1.0T INVERTER 3 FTHT60UV16U  STAR SPLIT AC HOT & COLD R32 GAS"
  },
  {
    id: "daikin-split-2-02t-inv-3star-ftkl71uv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.02T",
    starRating: "3★",
    modelNumber: "FTKL71UV16",
    price: 62400,
    mrp: 86800,
    coolingCapacity: "7030",
    indoorUnitDimensions: "W-43.3\" X  H-13\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkl/7.1/ftkl",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL71UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKL71UV16/1.webp",
      "/lovable-uploads/daikin/FTKL71UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/3.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/4.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/5.jpg"
    ],
    description: "DAIKIN 2.02T INV 3★ FTKL71UV16 Split AC"
  },
  {
    id: "daikin-split-2-5t-inv-4star-ftkl90uv16l",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.5T",
    starRating: "4★",
    modelNumber: "FTKL90UV16L",
    price: 87500,
    mrp: 87500,
    indoorUnitDimensions: "W-48\" X  H-12.8\" ",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/ftkl/9.15/ftkl90",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL90UV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTKL90UV16/1.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/3.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/4.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/5.jpg"
    ],
    description: "DAIKIN 2.5T INV 4★ FTKL90UV16L Split AC"
  },
  {
    id: "voltas-cassette-4-0t-inv-hot-cold",
    type: "cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "",
    modelNumber: "",
    price: 148500,
    mrp: 218718,
    gasType: "R32",
    features: [
      "Inverter",
      "Hot & Cold"
    ],
    image: "/lovable-uploads/cassette/voltas-4-0t-inv-hot-cold/1.jpg",
    images: [
      "/lovable-uploads/cassette/voltas-4-0t-inv-hot-cold/1.jpg"
    ],
    description: "Voltas 4.0 Ton Inverter Hot & Cold Cassette AC - R32. Only product without pipe. MRP 218718, 148500/-"
  },
  {
    id: "lg-cassette-4-0t-inv-ztnq48gnlh2-ztuq48gnlh2",
    type: "cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "5★",
    modelNumber: "ZTNQ48GNLH2/ZTUQ48GNLH2",
    price: 124000,
    mrp: 124000,
    coolingCapacity: "14070 ",
    indoorUnitDimensions: "W-33\" x 33\" x H-11.3\"; Grill-W-37.4\" x 37.4\" x H-1.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2387b7ef-b339-4256-bca9-8a88797f22f8",
    features: [
      "Inverter",
      "5 Star",
      "1 Phase 220V Needed"
    ],
    image: "/lovable-uploads/lg/4way_casset_Ac/1.png",
    images: [
      "/lovable-uploads/lg/4way_casset_Ac/1.png",
      "/lovable-uploads/lg/4way_casset_Ac/2.png",
      "/lovable-uploads/lg/4way_casset_Ac/3.png",
      "/lovable-uploads/lg/4way_casset_Ac/4.png",
      "/lovable-uploads/lg/4way_casset_Ac/5.png"
    ],
    description: "LG 4.0T Inverter 5 Star Cassette AC R32 Gas- ZTNQ48GNLH2/ZTUQ48GNLH2. CC 14070 WT. 1 Phase 220V needed. Only product without pipe. 124000/-"
  },
  {
    id: "carrier-split-1-0t-inv-5star-xcel-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "XCEL_EDGE_FXI",
    price: 37150,
    mrp: 66590,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/2.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/3.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/4.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/5.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/6.webp"
    ],
    description: "CARRIER 1.0T INV 5★ XCEL EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-5star-xcel-edge-fxi-wifi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "XCEL_EDGE_FXI_WIFI",
    price: 37150,
    mrp: 66590,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/2.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/3.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/4.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/5.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/6.webp"
    ],
    description: "CARRIER 1.0T INV 5★ XCEL EDGE FXI WI-FI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-3star-xcel-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "XCEL_EDGE_FXI",
    price: 32828,
    mrp: 57490,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/2.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/3.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/4.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/5.webp"
    ],
    description: "CARRIER 1.0T INV 3★ XCEL EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-5star-xcel-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "XCEL_EDGE_FXI",
    price: 42432,
    mrp: 76090,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-37\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XTREM EDGE/1.jpg",
    images: [
      "/lovable-uploads/carrier/XTREM EDGE/1.jpg",
      "/lovable-uploads/carrier/XTREM EDGE/2.webp",
      "/lovable-uploads/carrier/XTREM EDGE/3.jpg",
      "/lovable-uploads/carrier/XTREM EDGE/4.jpg"
    ],
    description: "CARRIER 1.5T INV 5★ XCEL EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-xcel-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XCEL_LUMO_FXI",
    price: 36670,
    mrp: 70490,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-wi-fi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/Xcel-Lumo-Fxi/1.jpg",
    images: [
      "/lovable-uploads/carrier/Xcel-Lumo-Fxi/1.jpg",
      "/lovable-uploads/carrier/Xcel-Lumo-Fxi/2.webp",
      "/lovable-uploads/carrier/Xcel-Lumo-Fxi/3.webp"
    ],
    description: "CARRIER 1.5T INV 3★ XCEL LUMO FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-xcel-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XCEL_EDGE_FXI",
    price: 36094,
    mrp: 68290,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-37\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/2.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/3.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/4.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/5.webp"
    ],
    description: "CARRIER 1.5T INV 3★ XCEL EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-noninv-3star-xtreme-edge-ex",
    type: "split",
    brand: "carrier",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XTREME EDGE EX",
    price: 38303,
    mrp: 54590,
    coolingCapacity: "3600",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xtreme-edge-ex-3-star-fixed-speed/",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XTREM EDGE/1.jpg",
    images: [
      "/lovable-uploads/carrier/XTREM EDGE/1.jpg",
      "/lovable-uploads/carrier/XTREM EDGE/2.webp",
      "/lovable-uploads/carrier/XTREM EDGE/3.jpg",
      "/lovable-uploads/carrier/XTREM EDGE/4.jpg"
    ],
    description: "CARRIER 1.5T NON INV 3★ XTREME EDGE EX Split AC"
  },
  {
    id: "carrier-split-2-0t-inv-5star-xcel-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "XCEL_EDGE_FXI",
    price: 54630,
    mrp: 91690,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/2.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/3.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/4.webp"
    ],
    description: "CARRIER 2.0T INV 5★ XCEL EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-5star-indus-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "INDUS FXI",
    price: 38015,
    mrp: 70190,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.0T INV 5★ INDUS FXI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-3star-indus-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "INDUS FXI",
    price: 32968,
    mrp: 60590,
    coolingCapacity: "3450",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/indus-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.0T INV 3★ INDUS FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-5star-indus-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "INDUS FXI",
    price: 42670,
    mrp: 80890,
    coolingCapacity: "5230",
    indoorUnitDimensions: "W-38\" X  H-12.7\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/indus-fxi-smart-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.5T INV 5★ INDUS FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-indus-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "INDUS FXI",
    price: 36094,
    mrp: 71290,
    coolingCapacity: "5130",
    indoorUnitDimensions: "W-41.1\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/indus-fxi-smart-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.5T INV 3★ INDUS FXI Split AC"
  },
  {
    id: "carrier-split-2t-inv-5star-indus-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2T",
    starRating: "5★",
    modelNumber: "INDUS FXI",
    price: 56166,
    mrp: 96390,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-41.2\" X  H-12.6\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/indus-fxi-smart-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 2T INV 5★ INDUS FXI Split AC"
  },
  {
    id: "carrier-split-2t-inv-3star-indus-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2T",
    starRating: "3★",
    modelNumber: "INDUS FXI",
    price: 47811,
    mrp: 84490,
    coolingCapacity: "6300",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/indus-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 2T INV 3★ INDUS FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-xpert-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XPERT EDGE FXI",
    price: 36574,
    mrp: 71290,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-34.3\" X  H-12.9\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-edge-fxi-3-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCELedge/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.5T INV 3★ XPERT EDGE FXI Split AC"
  },
  {
    id: "carrier-split-2t-inv-3star-xpert-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2T",
    starRating: "3★",
    modelNumber: "XPERT EDGE FXI",
    price: 48387,
    mrp: 82090,
    coolingCapacity: "6300",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-edge-fxi-3-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 2T INV 3★ XPERT EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-3star-xpert-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "XPERT EDGE FXI",
    price: 33405,
    mrp: 60590,
    coolingCapacity: "3630",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-edge-fxi-3-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.0T INV 3★ XPERT EDGE FXI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-5star-xpert-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "XPERT LUMO FXI",
    price: 38300,
    mrp: 70690,
    coolingCapacity: "3500",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-lumo-fxi-wi-fi-5-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.0T INV 5★ XPERT LUMO FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-xpert-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XPERT LUMO FXI",
    price: 37246,
    mrp: 70490,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-37\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-lumo-fxi-3-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.5T INV 3★ XPERT LUMO FXI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-3star-xpert-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "XPERT LUMO FXI",
    price: 33885,
    mrp: 70690,
    coolingCapacity: "3630",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-lumo-fxi-3-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 1.0T INV 3★ XPERT LUMO FXI Split AC"
  },
  {
    id: "carrier-split-2-0t-inv-3star-xpert-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "XPERT LUMO FXI",
    price: 49059,
    mrp: 84990,
    coolingCapacity: "6300",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xpert-lumo-fxi-3-star-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/INDUS_FXI/1.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/2.jpg",
      "/lovable-uploads/carrier/INDUS_FXI/3.webp"
    ],
    description: "CARRIER 2.0T INV 3★ XPERT LUMO FXI Split AC"
  },
  {
    id: "carrier-split-2-0t-inv-5star-xcel-lumo-fxi-wifi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "XCEL_LUMO_FXI_WIFI",
    price: 55398,
    mrp: 94590,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-wi-fi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/4.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/5.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/6.webp"
    ],
    description: "CARRIER 2.0T INV 5★ XCEL LUMO FXI WI-FI Split AC"
  },
  {
    id: "carrier-split-2-0t-inv-3star-xcel-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "XCEL_LUMO_FXI",
    price: 48579,
    mrp: 82590,
    coolingCapacity: "6300",
    indoorUnitDimensions: "W-41\" X  H-12.4\" ",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/4.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/5.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/6.webp"
    ],
    description: "CARRIER 2.0T INV 3★ XCEL LUMO FXI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-5star-xcel-lumo-fxi-wifi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "XCEL_LUMO_FXI_WIFI",
    price: 43009,
    mrp: 78990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-37\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-wi-fi-5-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/4.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/5.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/6.webp"
    ],
    description: "CARRIER 1.5T INV 5★ XCEL LUMO FXI WI-FI Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-xcel-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XCEL_LUMO_FXI",
    price: 36670,
    mrp: 70490,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-3-star-split-inverter",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/4.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/5.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/6.webp"
    ],
    description: "CARRIER 1.5T INV 3★ XCEL LUMO FXI  Split AC"
  },
  {
    id: "carrier-split-1-5t-inv-3star-xcel-lumo-exi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "XCEL_LUMO_EXI",
    price: 36670,
    mrp: 69490,
    coolingCapacity: "5000 ",
    indoorUnitDimensions: "W-37\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-3-star-split-inverter",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_EXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_EXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_EXI/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_EXI/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_EXI/4.webp"
    ],
    description: "CARRIER 1.5T INV 3★ XCEL LUMO EXI  Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-5star-xcel-lumo-fxi-wifi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "XCEL_LUMO_FXI_WIFI",
    price: 37966,
    mrp: 68290,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/4.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/5.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/6.webp"
    ],
    description: "CARRIER 1.0T INV 5★ XCEL LUMO FXI WI-FI Split AC"
  },
  {
    id: "carrier-split-1-0t-inv-3star-xcel-lumo-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "XCEL_LUMO_FXI",
    price: 33405,
    mrp: 58690,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-31.5\" X  H-10.8\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-lumo-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/1.jpg",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/2.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/3.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/4.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/5.webp",
      "/lovable-uploads/carrier/XCEL_LUMO_FXI I/6.webp"
    ],
    description: "CARRIER 1.0T INV 3★ XCEL LUMO FXI Split AC"
  },
  {
    id: "carrier-split-2-0t-inv-3star-xcel-edge-fxi",
    type: "split",
    brand: "carrier",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "XCEL_EDGE_FXI",
    price: 47811,
    mrp: 81390,
    coolingCapacity: "6300",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xcel-edge-fxi-3-star-split-inverter-ac/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
    images: [
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/1.jpg",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/2.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/3.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/4.webp",
      "/lovable-uploads/carrier/XCEL_EDGE_FXI/5.webp"
    ],
    description: "CARRIER 2.0T INV 3★ XCEL EDGE FXI Split AC"
  },
  {
    id: "carrier-split-2-0t-noninv-3star-durawhite-ex",
    type: "split",
    brand: "carrier",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "DURAWHITE_EX",
    price: 50404,
    mrp: 75090,
    coolingCapacity: "6050",
    indoorUnitDimensions: "W-41\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/durawhite-ex-3-star-fixed-speed/",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/DURAWHITE/1.jpg",
    images: [
      "/lovable-uploads/carrier/DURAWHITE/1.jpg",
      "/lovable-uploads/carrier/DURAWHITE/2.jpg",
      "/lovable-uploads/carrier/DURAWHITE/3.jpg"
    ],
    description: "CARRIER 2.0T NON INV 3★ DURAWHITE EX Split AC"
  },
  {
    id: "carrier-split-1-0t-noninv-3star-xtreme-edge-ex",
    type: "split",
    brand: "carrier",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "XTREME EDGE EX",
    price: 33597,
    mrp: 54590,
    coolingCapacity: "3600",
    gasType: "R32",
    productUrl: "https://carriermideaindia.com/product/xtreme-edge-ex-3-star-fixed-speed/",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/carrier/XTREM EDGE/1.jpg",
    images: [
      "/lovable-uploads/carrier/XTREM EDGE/1.jpg",
      "/lovable-uploads/carrier/XTREM EDGE/2.webp",
      "/lovable-uploads/carrier/XTREM EDGE/3.jpg"
    ],
    description: "CARRIER 1.0T NON INV 3★ XTREME EDGE EX Split AC"
  },
  {
    id: "bpl-split-1-5t-inv-3star-f182atfc",
    type: "split",
    brand: "bpl",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "F182ATFC",
    price: 29525,
    mrp: 44490,
    indoorUnitDimensions: " W-37.3\"X H-12.4\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/bpl/V243PBYG/1.webp",
    images: [
      "/lovable-uploads/bpl/V243PBYG/1.webp",
      "/lovable-uploads/bpl/V243PBYG/2.jpg",
      "/lovable-uploads/bpl/V243PBYG/3.avif",
      "/lovable-uploads/bpl/V243PBYG/4.webp"
    ],
    description: "BPL 2.0T INV 3★ F182ATFC Split AC"
  },
  {
    id: "bpl-split-2t-inv-3star-v243pbyg",
    type: "split",
    brand: "bpl",
    inverter: "non-inverter",
    tonnage: "2T",
    starRating: "3★",
    modelNumber: "V243PBYG",
    price: 38810,
    mrp: 38810,
    indoorUnitDimensions: " W-37.3\"X H-12.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:220b320e-069f-4a77-a1d5-2a919c636cff",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/bpl/V243PBYG/1.webp",
    images: [
      "/lovable-uploads/bpl/V243PBYG/1.webp",
      "/lovable-uploads/bpl/V243PBYG/2.jpg",
      "/lovable-uploads/bpl/V243PBYG/3.avif",
      "/lovable-uploads/bpl/V243PBYG/4.webp",
      "/lovable-uploads/bpl/V243PBYG/5.jpeg"
    ],
    description: "BPL 2.0T INV 3★ V243PBYG  Split AC"
  },
  {
    id: "hisense-split-1-0t-inv-5star-as-12tr4r5aj",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "AS-12TR4R5AJ",
    price: 35000,
    mrp: 48500,
    coolingCapacity: "3460",
    indoorUnitDimensions: "W-32.7\" X  H-11.6\" ",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-12TR4R5AJ/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-12TR4R5AJ/1.jpg",
      "/lovable-uploads/hisense/AS-12TR4R5AJ/2.jpg",
      "/lovable-uploads/hisense/AS-12TR4R5AJ/3.jpg"
    ],
    description: "HISENSE 1.0T INV 5★ AS-12TR4R5AJ Split AC"
  },
  {
    id: "hisense-split-1-0t-inv-3star-as-12tr4r3am",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "AS-12TR4R3AM",
    price: 31000,
    mrp: 42500,
    coolingCapacity: "3400",
    indoorUnitDimensions: "W-29.1\" X  H-11.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-12TF4R3AJ/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-12TF4R3AJ/1.jpg"
    ],
    description: "HISENSE 1.0T INV 3★ AS-12TR4R3AM Split AC"
  },
  {
    id: "hisense-split-1-0t-noninv-3star-as-12tf4r3aj",
    type: "split",
    brand: "hisense",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "AS-12TF4R3AJ",
    price: 33000,
    mrp: 49990,
    coolingCapacity: "3350",
    indoorUnitDimensions: "W-32.7\" X  H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-12TF4R3AJ/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-12TF4R3AJ/1.jpg",
      "/lovable-uploads/hisense/AS-12TF4R3AJ/2.webp",
      "/lovable-uploads/hisense/AS-12TF4R3AJ/3.webp"
    ],
    description: "HISENSE 1.0T NON INV 3★ AS-12TF4R3AJ Split AC"
  },
  {
    id: "hisense-split-1-5t-inv-5star-as-18tr4r5aj1",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "AS-18TR4R5AJ1",
    price: 40000,
    mrp: 56500,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-40.5\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 1.5T INV 5★ AS-18TR4R5AJ1 Split AC"
  },
  {
    id: "hisense-split-1-5t-inv-5star-as-18tr4r5aj2",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "AS-18TR4R5AJ2",
    price: 41000,
    mrp: 59500,
    coolingCapacity: "5100",
    indoorUnitDimensions: "W-40.5\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 1.5T INV 5★ AS-18TR4R5AJ2 Split AC"
  },
  {
    id: "hisense-split-1-5t-inv-5star-as-18tr4r3ak1",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "AS-18TR4R3AK1",
    price: 33500,
    mrp: 45500,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-35.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 1.5T INV 5★ AS-18TR4R3AK1 Split AC"
  },
  {
    id: "hisense-split-1-5t-inv-3star-as-18tr4r3ak2",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "AS-18TR4R3AK2",
    price: 34500,
    mrp: 47900,
    coolingCapacity: "5100 ",
    indoorUnitDimensions: "W-35.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 1.5T INV 3★ AS-18TR4R3AK2 Split AC"
  },
  {
    id: "hisense-split-1-5t-noninv-3star-as-18tf4r3aj1",
    type: "split",
    brand: "hisense",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "AS-18TF4R3AJ1",
    price: 37000,
    mrp: 55990,
    coolingCapacity: "4850",
    indoorUnitDimensions: "W-40.5\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 1.5T NON INV 3★ AS-18TF4R3AJ1 Split AC"
  },
  {
    id: "hisense-split-1-5t-noninv-3star-as-18tf4r3aj2",
    type: "split",
    brand: "hisense",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "AS-18TF4R3AJ2",
    price: 38000,
    mrp: 58990,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-40.5\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 1.5T NON INV 3★ AS-18TF4R3AJ2 Split AC"
  },
  {
    id: "hisense-split-2-0t-inv-5star-as-22tr4r5ai4",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "AS-22TR4R5AI4",
    price: 48000,
    mrp: 71990,
    coolingCapacity: "6250",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 2.0T INV 5★ AS-22TR4R5AI4 Split AC"
  },
  {
    id: "hisense-split-2-0t-inv-3star-as-22tr4r3aj",
    type: "split",
    brand: "hisense",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "AS-22TR4R3AJ",
    price: 43000,
    mrp: 59990,
    coolingCapacity: "6250",
    indoorUnitDimensions: "W-40.5\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 2.0T INV 3★ AS-22TR4R3AJ Split AC"
  },
  {
    id: "hisense-split-2-0t-noninv-3star-as-22tf4r3ai401",
    type: "split",
    brand: "hisense",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "AS-22TF4R3AI401",
    price: 47000,
    mrp: 69990,
    coolingCapacity: "6100",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4d9fe7b7-3686-4805-a43f-a8147d923644",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
    images: [
      "/lovable-uploads/hisense/AS-18TR4R3AK1/1.jpg",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/2.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/3.webp",
      "/lovable-uploads/hisense/AS-18TR4R3AK1/4.webp"
    ],
    description: "HISENSE 2.0T NON INV 3★ AS-22TF4R3AI401 Split AC"
  },
  {
    id: "godrej-split-1-0t-inv-5star-ei-12iinv5r32_wwr",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "EI_12IINV5R32_WWR",
    price: 34000,
    mrp: 48900,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-31.9\" X  H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-0T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-0T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-0T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-0T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-0T-INV-5STAR/4.jpg"
    ],
    description: "GODREJ 1.0T INV 5★ Split AC R32 Gas"
  },
  {
    id: "godrej-split-1-0t-inv-3star-ei-12tinv3r32_gwa",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "EI_12TINV3R32_GWA",
    price: 30000,
    mrp: 42990,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-33.4\" X  H-11.4\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-0T-INV-3STAR/1.webp",
    images: [
      "/lovable-uploads/godrej/1-0T-INV-3STAR/1.webp",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/2.jpg",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/3.jpg",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/4.jpg",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/5.jpg"
    ],
    description: "GODREJ 1.0T INV 3★ Split AC R32 Gas"
  },
  {
    id: "godrej-split-1-5t-inv-5star-sic-18itc5-wys",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "SIC_18ITC5-WYS",
    price: 37000,
    mrp: 54990,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 1.5T INV 5★ Split AC SIC 18ITC5-WYS"
  },
  {
    id: "godrej-split-2-5t-inv-3star-sic-30ltc3-gwr",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "2.5T",
    starRating: "3★",
    modelNumber: "SIC_30LTC3-GWR",
    price: 50500,
    mrp: 68000,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 2.5T INV 3★ Split AC SIC 30LTC3-GWR"
  },
  {
    id: "godrej-split-1-5t-inv-5star-ei-18iinv5r32-wys",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "EI_18IINV5R32-WYS",
    price: 37000,
    mrp: 54990,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 1.5T INV 5★ EI_18IINV5R32-WYS Split AC"
  },
  {
    id: "godrej-split-1-5t-inv-5star-ei-18ii5t-wzs",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "EI 18II5T-WZS",
    price: 37000,
    mrp: 54990,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 1.5T INV 5★ EI_18II5T-WZS Split AC"
  },
  {
    id: "godrej-split-1-5t-inv-3star",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "SIC 18PT3-WZT",
    price: 32000,
    mrp: 54990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-38.2\" X H-11.8\"",
    gasType: "R32",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/34000/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 1.5T INV 3★ Split AC"
  },
  {
    id: "godrej-split-1-5t-inv-3star-sic-18ttc3-wwa",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "SIC 18TTC3-WWA",
    price: 32500,
    mrp: 54990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-38.2\" X H-11.8\"",
    gasType: "R32",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 1.5T INV 3★ SIC 18TTC3-WWA Split AC"
  },
  {
    id: "godrej-split-1-5t-noninv-3star-sic-18ttc3-wwa",
    type: "split",
    brand: "godrej",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "SFC 18STC3 WYP",
    price: 35500,
    mrp: 47990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-37.8\" X H-12.6\"",
    gasType: "R32",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 1.5T NON INV 3★ SIC 18TTC3-WWA Split AC"
  },
  {
    id: "godrej-split-2t-inv-5star-sic-24ltc5-wwr",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "2T",
    starRating: "5★",
    modelNumber: "SFC 24LTC5 WWWR",
    price: 50500,
    mrp: 69000,
    coolingCapacity: "5000",
    gasType: "R32",
    productUrl: "https://www.godrejenterprises.com/home-appliances/air-conditioners/split-ac/p/ac-2-t-sic-24-ltc-5-wwr",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/2-0T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 2T NON INV 5★ SIC 24LTC5-WWR  Split AC"
  },
  {
    id: "godrej-split-2t-inv-3star-ei-24i3t-wzs",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "2T",
    starRating: "3★",
    modelNumber: "EI 24I3T-WZS",
    price: 41000,
    mrp: 61000,
    coolingCapacity: "5050",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
    images: [
      "/lovable-uploads/godrej/1-5T-INV-5STAR/1.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/2.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/3.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/4.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/5.jpg",
      "/lovable-uploads/godrej/1-5T-INV-5STAR/6.jpg"
    ],
    description: "GODREJ 2T INV 3★ EI_243I3T-WZS Split AC"
  },
  {
    id: "godrej-split-1-0t-inv-3star-ei-12tinv3r32_gwa",
    type: "split",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "EI_12TINV3R32_GWA",
    price: 30000,
    mrp: 42990,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-33.4\" X  H-11.4\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/1-0T-INV-3STAR/1.webp",
    images: [
      "/lovable-uploads/godrej/1-0T-INV-3STAR/1.webp",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/2.jpg",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/3.jpg",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/4.jpg",
      "/lovable-uploads/godrej/1-0T-INV-3STAR/5.jpg"
    ],
    description: "GODREJ 1.0T INV 3★ Split AC R32 Gas"
  },
  {
    id: "godrej-split-1-5t-inv-5star-ei-18utc5-wwa",
    type: "window",
    brand: "godrej",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "18UTC5_WWA",
    price: 36000,
    mrp: 41900,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-26\" x H-17\" x  D-26\"",
    gasType: "R32",
    productUrl: "https://www.godrejenterprises.com/home-appliances/air-conditioners/window-ac/p/ac-1-t-wfc-12-utc-3-wwa-window-3-s",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/WFC12UTC3/1.jpg",
    images: [
      "/lovable-uploads/godrej/WFC12UTC3/1.jpg",
      "/lovable-uploads/godrej/WFC12UTC3/2.jpg",
      "/lovable-uploads/godrej/WFC12UTC3/3.jpg",
      "/lovable-uploads/godrej/WFC12UTC3/4.jpg"
    ],
    description: "GODREJ 1.5T INV 5★ Window AC R32 Gas 18UTC5 WWA"
  },
  {
    id: "godrej-split-1-5t-noninv-5star-ei-18utc3-wwb",
    type: "window",
    brand: "godrej",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "18UTC3_WWB",
    price: 29000,
    mrp: 41900,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-26\" x H-17\" x  D-26\"",
    gasType: "R32",
    productUrl: "https://www.godrejenterprises.com/home-appliances/air-conditioners/window-ac/p/wfc-18-utc-3-wwa",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/godrej/WFC12UTC3/1.jpg",
    images: [
      "/lovable-uploads/godrej/WFC12UTC3/1.jpg",
      "/lovable-uploads/godrej/WFC12UTC3/2.jpg",
      "/lovable-uploads/godrej/WFC12UTC3/3.jpg",
      "/lovable-uploads/godrej/WFC12UTC3/4.jpg"
    ],
    description: "GODREJ 1.5T NON INV 5★ Window AC R32 Gas 18UTC3 WWB"
  },
  {
    id: "lloyd-split-1-0t-inv-5star-gls12i5fogec",
    type: "split",
    brand: "lloyd",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "GLS12I5FOGEC",
    price: 56990,
    mrp: 56990,
    coolingCapacity: "3200",
    indoorUnitDimensions: "W-34.3\" X  H-11.8\"",
    gasType: "R32",
    productUrl: "https://havells.com/classic-split-ac-10-5-star-gls12i5fogec.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS12I5FOGEC/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLS12I5FOGEC/1.jpg",
      "/lovable-uploads/lloyd/GLS12I5FOGEC/2.jpg",
      "/lovable-uploads/lloyd/GLS12I5FOGEC/3.webp",
      "/lovable-uploads/lloyd/GLS12I5FOGEC/4.webp"
    ],
    description: "LLOYD 1.0T INV 5★ GLS12I5FOGEC Split AC"
  },
  {
    id: "lloyd-split-1-0t-noninv-3star-gls12c3xwads",
    type: "split",
    brand: "lloyd",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "GLS12C3XWADS",
    price: 32500,
    mrp: 49990,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-34.3\" X  H-11.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0cd73967-70c9-40f9-8657-b33e01eb0b0a",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS12C3XWADS/1.avif",
    images: [
      "/lovable-uploads/lloyd/GLS12C3XWADS/1.avif",
      "/lovable-uploads/lloyd/GLS12C3XWADS/2.jpg",
      "/lovable-uploads/lloyd/GLS12C3XWADS/3.jpg",
      "/lovable-uploads/lloyd/GLS12C3XWADS/4.jpg",
      "/lovable-uploads/lloyd/GLS12C3XWADS/5.jpg",
      "/lovable-uploads/lloyd/GLS12C3XWADS/6.webp",
      "/lovable-uploads/lloyd/GLS12C3XWADS/7.webp"
    ],
    description: "LLOYD 1.0T NON INV 3★ GLS12C3XWADS Split AC"
  },
  {
    id: "lloyd-split-1-5t-inv-5star-gls18i5fogew",
    type: "split",
    brand: "lloyd",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "GLS18I5FOGEW",
    price: 40500,
    mrp: 67990,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-39.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://havells.com/lloyd/element-split-ac-15-5-star-gls18i5fogew.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS18I5FOGEW/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLS18I5FOGEW/1.jpg",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/2.jpg",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/3.webp",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/4.webp",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/5.jpeg"
    ],
    description: "LLOYD 1.5T INV 5★ GLS18I5FOGEW Split AC"
  },
  {
    id: "lloyd-split-1-5t-inv-3star-gls18i3kobbv",
    type: "split",
    brand: "lloyd",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "GLS18I3KOBBV",
    price: 33500,
    mrp: 59990,
    coolingCapacity: "4850",
    indoorUnitDimensions: "W-31.5\" X H-11.6\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS18I5FOGEW/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLS18I5FOGEW/1.jpg",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/2.jpg",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/3.webp",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/4.webp",
      "/lovable-uploads/lloyd/GLS18I5FOGEW/5.jpeg"
    ],
    description: "LLOYD 1.5T INV 3★ GLS18I3KOBBV Split AC"
  },
  {
    id: "lloyd-split-1-5t-noninv-3star-gls18c3ywads",
    type: "split",
    brand: "lloyd",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "GLS18C3YWADS",
    price: 35750,
    mrp: 62990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-39.4\" X H-12.9\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0cd73967-70c9-40f9-8657-b33e01eb0b0a",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS18C3YWADS/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLS18C3YWADS/1.jpg",
      "/lovable-uploads/lloyd/GLS18C3YWADS/2.jpg",
      "/lovable-uploads/lloyd/GLS18C3YWADS/3.webp",
      "/lovable-uploads/lloyd/GLS18C3YWADS/4.webp"
    ],
    description: "LLOYD 1.5T NON INV 3★ GLS18C3YWADS Split AC"
  },
  {
    id: "lloyd-split-2-0t-inv-5star-gls24i5fwgev",
    type: "split",
    brand: "lloyd",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "GLS24I5FWGEV",
    price: 53000,
    mrp: 85990,
    coolingCapacity: "6340 ",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0cd73967-70c9-40f9-8657-b33e01eb0b0a",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS24I5FWGEV/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLS24I5FWGEV/1.jpg",
      "/lovable-uploads/lloyd/GLS24I5FWGEV/2.jpg",
      "/lovable-uploads/lloyd/GLS24I5FWGEV/3.jpg",
      "/lovable-uploads/lloyd/GLS24I5FWGEV/4.jpg",
      "/lovable-uploads/lloyd/GLS24I5FWGEV/5.jpg"
    ],
    description: "LLOYD 2.0T INV 5★ GLS24I5FWGEV Split AC"
  },
  {
    id: "lloyd-split-2-0t-inv-3star-gls24i3fwsem",
    type: "split",
    brand: "lloyd",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "GLS24I3FWSEM",
    price: 46000,
    mrp: 77990,
    coolingCapacity: "6450",
    indoorUnitDimensions: "W-45.7\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://havells.com/lloyd/element-split-ac-20-3-star-gls24i3fwsem.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lloyd/GLS24I3FWSEM/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLS24I3FWSEM/1.jpg",
      "/lovable-uploads/lloyd/GLS24I3FWSEM/2.jpg",
      "/lovable-uploads/lloyd/GLS24I3FWSEM/3.jpg",
      "/lovable-uploads/lloyd/GLS24I3FWSEM/4.jpg",
      "/lovable-uploads/lloyd/GLS24I3FWSEM/5.jpg"
    ],
    description: "LLOYD 2.0T INV 3★ GLS24I3FWSEM Split AC"
  },
  {
    id: "ifb-split-2-0t-inv-3star-ci223sl32rgn1",
    type: "split",
    brand: "IFB",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "CI223SL32RGN1",
    price: 43000,
    mrp: 79990,
    gasType: "R32",
    productUrl: "https://www.ifbappliances.com/ci223sl32rgn1?srsltid=AfmBOoryB7ONEDyic4wx7DkjOujeG9VGTemYSMFc85PtlyzZYvY_ztyr",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/ifb/CI223SL32RGN1/1.avif",
    images: [
      "/lovable-uploads/ifb/CI223SL32RGN1/1.avif",
      "/lovable-uploads/ifb/CI223SL32RGN1/2.webp",
      "/lovable-uploads/ifb/CI223SL32RGN1/3.jpg",
      "/lovable-uploads/ifb/CI223SL32RGN1/4.jpg"
    ],
    description: "LLOYD 2.0T INV 3★ CI223SL32RGN1 Split AC"
  },
  {
    id: "vestar-split-1-0t-inv-3star-vaske123ia15h",
    type: "split",
    brand: "vestar",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "VASKE123IA15H",
    price: 28000,
    mrp: 41990,
    coolingCapacity: "3500",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-1ton-3star-inverter-ac-sku-vaskv223ikdg-100-copper-coil-with-hidden-display-eco-power-saving-mode-white-copy/?srsltid=AfmBOoqJbJyKYXyXpCmBPGgVOFba4ZtZY6piTJ1oLauxl-tr8Ui5t2md",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/2.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/3.jpg"
    ],
    description: "VESTAR 1.0T INV 3★ VASKE123IA15H Split AC"
  },
  {
    id: "vestar-split-1-0t-inv-3star-vaskv123ikdg",
    type: "split",
    brand: "vestar",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "VASKV123IKDG",
    price: 29000,
    mrp: 45000,
    coolingCapacity: "3500",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-2-ton-3-star-inverter-ac-100-copper-coil-with-hidden-display-eco-power-saving-mode-white/?srsltid=AfmBOorKJDm2Yy9NaIdUXemPDBge75Glpnz3YeGzYrr0z7ZizmcDl7KK",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKV123IKDG/1.webp",
    images: [
      "/lovable-uploads/vestar/VASKV123IKDG/1.webp",
      "/lovable-uploads/vestar/VASKV123IKDG/2.avif",
      "/lovable-uploads/vestar/VASKV123IKDG/3.jpg",
      "/lovable-uploads/vestar/VASKV123IKDG/4.jpg"
    ],
    description: "VESTAR 1.0T INV 3★ VASKV123IKDG Split AC"
  },
  {
    id: "vestar-split-1-0t-noninv-3star-vaskd123fi3g",
    type: "split",
    brand: "vestar",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "VASKD123FI3G",
    price: 31900,
    mrp: 46520,
    coolingCapacity: "3500",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-1-ton-3-star-split-ac-100-copper-coil-with-hidden-display-eco-power-saving-mode-white/?srsltid=AfmBOoq3b6bd1orgsUEVE--LYb47BWP3S9CCmxD-6i3cP35o6OFbzzEb",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/2.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/3.jpg"
    ],
    description: "VESTAR 1.0T NON INV 3★ VASKD123FI3G Split AC"
  },
  {
    id: "vestar-split-1-5t-inv-5star-vaskd185iei2g",
    type: "split",
    brand: "vestar",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "VASKD185IEI2G",
    price: 36500,
    mrp: 62990,
    coolingCapacity: "4950",
    indoorUnitDimensions: "W-37.8\" X H-12.5\"",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-1-5ton-3-star-inverter-ac-100-copper-coil-with-hidden-display-eco-power-saving-mode-white/?srsltid=AfmBOooC9mtDYYrYJac2YgHWA4qMafgWm0aJvY_TsGJ_A9ZrUev_Zfl5",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/2.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/3.jpg"
    ],
    description: "VESTAR 1.5T INV 5★ VASKD185IEI2G Split AC"
  },
  {
    id: "vestar-split-1-5t-inv-3star-vaskv183ikdg",
    type: "split",
    brand: "vestar",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "VASKV183IKDG ",
    price: 31400,
    mrp: 59500,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-37.8\" X H-12.5\"",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-1-5-ton-3-star-inverter-ac-100-copper-coil-with-hidden-display-eco-power-saving-mode-white/?srsltid=AfmBOopbDWhNgCR7GGfgu9SShHssZ4Yobk1V7qgXLUyJTQvsUTe_t2-M",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/2.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/3.jpg"
    ],
    description: "VESTAR 1.5T INV 3★ VASKD185IEI2G Split AC"
  },
  {
    id: "vestar-split-1-5t-noninv-3star-vaskd183fei2h",
    type: "split",
    brand: "vestar",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "VASKD183FEI2H",
    price: 35000,
    mrp: 54561,
    coolingCapacity: "5000",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-1-5ton-3-star-split-ac-100-copper-coil-with-hidden-display-eco-power-saving-mode-white-2/?srsltid=AfmBOoptqobjE_lb1BITV3ufkfHT5CJLx4q_PO3J7kNp8TfgSlPLzS_F",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKD183FEI2H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKD183FEI2H/1.jpg",
      "/lovable-uploads/vestar/VASKD183FEI2H/2.jpg",
      "/lovable-uploads/vestar/VASKD183FEI2H/3.jpg"
    ],
    description: "VESTAR 1.5T NON INV 3★ VASKD183FEI2H Split AC"
  },
  {
    id: "vestar-split-2-0t-inv-5star-vaskd225iei3g",
    type: "split",
    brand: "vestar",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "VASKD225IEI3G",
    price: 44500,
    mrp: 71990,
    coolingCapacity: "5900",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-2-0-ton-inverter-split-ac-100-copper-coil-with-hidden-display-eco-power-saving-mode-white-copy-copy/",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/2.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/3.jpg"
    ],
    description: "VESTAR 2.0T INV 5★ VASKD225IEI3G Split AC"
  },
  {
    id: "vestar-split-2-0t-inv-3star-vake223ia27h",
    type: "split",
    brand: "vestar",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "VAKE223IA27H",
    price: 40500,
    mrp: 61990,
    coolingCapacity: "6000",
    gasType: "R32",
    productUrl: "https://vestar.in/index.php/product/vestar-2ton-3star-inverter-ac-sku-vaske223ia27h-100-copper-coil-with-hidden-display-eco-power-saving-mode-white/?srsltid=AfmBOoqVOyPl4MIecCYgw7ZBKr2A-FabhIZk3PCBTsjlMgF8j5_z9gmM",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
    images: [
      "/lovable-uploads/vestar/VASKE123IA15H/1.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/2.jpg",
      "/lovable-uploads/vestar/VASKE123IA15H/3.jpg"
    ],
    description: "VESTAR 2.0T INV 3★ VAKE223IA27H Split AC"
  },
  {
    id: "panasonic-split-1-0t-inv-5star-eu12bky5",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "EU12BKY5",
    price: 41396,
    mrp: 56400,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-34.3\" X  H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu12bky5.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU12BKY5/1.png",
    images: [
      "/lovable-uploads/panasonic/EU12BKY5/1.png",
      "/lovable-uploads/panasonic/EU12BKY5/2.jpg",
      "/lovable-uploads/panasonic/EU12BKY5/3.jpg",
      "/lovable-uploads/panasonic/EU12BKY5/4.jpg",
      "/lovable-uploads/panasonic/EU12BKY5/5.jpg",
      "/lovable-uploads/panasonic/EU12BKY5/6.jpg",
      "/lovable-uploads/panasonic/EU12BKY5/7.jpg"
    ],
    description: "PANASONIC 1.0T INV 5★ EU12BKY5 Split AC"
  },
  {
    id: "panasonic-split-1-0t-inv-5star-eu12bky5fm-wifi",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "EU12BKY5FM",
    price: 42483,
    mrp: 60900,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-34.3\" X  H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu12bky5fm.html",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU12BKY5FM/1.png",
    images: [
      "/lovable-uploads/panasonic/EU12BKY5FM/1.png",
      "/lovable-uploads/panasonic/EU12BKY5FM/2.jpg",
      "/lovable-uploads/panasonic/EU12BKY5FM/3.jpg",
      "/lovable-uploads/panasonic/EU12BKY5FM/4.jpg",
      "/lovable-uploads/panasonic/EU12BKY5FM/5.jpg"
    ],
    description: "PANASONIC 1.0T INV 5★ EU12BKY5FM WI-FI Split AC"
  },
  {
    id: "panasonic-split-1-0t-inv-3star-ru12bky",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "RU12BKY",
    price: 33771,
    mrp: 49100,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-31.5\" X  H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-ru12bky.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/RU12BKY/1.png",
    images: [
      "/lovable-uploads/panasonic/RU12BKY/1.png",
      "/lovable-uploads/panasonic/RU12BKY/2.jpg",
      "/lovable-uploads/panasonic/RU12BKY/3.jpg",
      "/lovable-uploads/panasonic/RU12BKY/6.jpg"
    ],
    description: "PANASONIC 1.0T INV 3★ RU12BKY Split AC"
  },
  {
    id: "panasonic-split-1-5t-inv-5star-eu18aky5xfm-wifi",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "CS/CU-EU18AKY5XFM",
    price: 44600,
    mrp: 67900,
    coolingCapacity: "5100",
    indoorUnitDimensions: "W-40.9\" X  H-11.6\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu18aky5xfm.html",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU18AKY5XFM/1.png",
    images: [
      "/lovable-uploads/panasonic/EU18AKY5XFM/1.png",
      "/lovable-uploads/panasonic/EU18AKY5XFM/2.jpg",
      "/lovable-uploads/panasonic/EU18AKY5XFM/3.jpg",
      "/lovable-uploads/panasonic/EU18AKY5XFM/4.jpg",
      "/lovable-uploads/panasonic/EU18AKY5XFM/5.jpg"
    ],
    description: "PANASONIC 1.5T INV 5★ EU18AKY5XFM WI-FI Split AC"
  },
  {
    id: "panasonic-split-1-5t-inv-3star-ru18aky",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "RU18AKY",
    price: 36500,
    mrp: 60900,
    indoorUnitDimensions: " H-15 X W-22\" X D-22.8\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/RU18AKY/1.png",
    images: [
      "/lovable-uploads/panasonic/RU18AKY/1.png",
      "/lovable-uploads/panasonic/RU18AKY/2.jpg",
      "/lovable-uploads/panasonic/RU18AKY/3.jpg"
    ],
    description: "PANASONIC 1.5T INV 3★ RU18AKY Split AC"
  },
  {
    id: "panasonic-split-1-5t-inv-3star-eu18bky3fm-wifi",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "EU18BKY3FM",
    price: 40033,
    mrp: 60900,
    coolingCapacity: "5050",
    indoorUnitDimensions: " H-15 X W-22\" X D-22.8\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu18bky3fm.html",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU18BKY3FM/1.png",
    images: [
      "/lovable-uploads/panasonic/EU18BKY3FM/1.png",
      "/lovable-uploads/panasonic/EU18BKY3FM/2.jpg",
      "/lovable-uploads/panasonic/EU18BKY3FM/3.jpg",
      "/lovable-uploads/panasonic/EU18BKY3FM/4.jpg",
      "/lovable-uploads/panasonic/EU18BKY3FM/5.jpg"
    ],
    description: "PANASONIC 1.5T INV 3★ EU18BKY3FM WI-FI Split AC"
  },
  {
    id: "panasonic-split-2-0t-inv-5star-eu24bky5",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "EU24BKY5",
    price: 65072,
    mrp: 83400,
    coolingCapacity: "6100",
    indoorUnitDimensions: " H-15 X W-22\" X D-22.8\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu24bky5.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU24BKY5/1.png",
    images: [
      "/lovable-uploads/panasonic/EU24BKY5/1.png",
      "/lovable-uploads/panasonic/EU24BKY5/2.jpg",
      "/lovable-uploads/panasonic/EU24BKY5/3.jpg",
      "/lovable-uploads/panasonic/EU24BKY5/4.jpg",
      "/lovable-uploads/panasonic/EU24BKY5/5.jpg"
    ],
    description: "PANASONIC 2.0T INV 5★ EU24BKY5 Split AC"
  },
  {
    id: "panasonic-split-2-0t-inv-3star-eu24bky3",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "EU24BKY3",
    price: 50921,
    mrp: 71400,
    coolingCapacity: "6200",
    indoorUnitDimensions: " H-15 X W-22\" X D-22.8\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu24bky3.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU24BKY3/1.png",
    images: [
      "/lovable-uploads/panasonic/EU24BKY3/1.png",
      "/lovable-uploads/panasonic/EU24BKY3/2.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/3.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/4.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/5.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/6.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/7.jpg"
    ],
    description: "PANASONIC 2.0T INV 3★ EU24BKY3 Split AC"
  },
  {
    id: "panasonic-split-2-0t-inv-3star-eu24bky3fm",
    type: "split",
    brand: "panasonic",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "EU24BKY3FM",
    price: 52921,
    mrp: 71400,
    coolingCapacity: "6200",
    indoorUnitDimensions: " H-15 X W-22\" X D-22.8\"",
    gasType: "R32",
    productUrl: "https://www.panasonic.com/in/consumer/air-conditioners/split-ac/cs-cu-eu24bky3fm.html",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/panasonic/EU24BKY3/1.png",
    images: [
      "/lovable-uploads/panasonic/EU24BKY3/1.png",
      "/lovable-uploads/panasonic/EU24BKY3/2.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/3.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/4.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/5.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/6.jpg",
      "/lovable-uploads/panasonic/EU24BKY3/7.jpg"
    ],
    description: "PANASONIC 2.0T INV 3★ EU24BKY3FM WI-FI Split AC"
  },
  {
    id: "voltas-1.0t-noninv-3star-123vectraplatina",
    type: "window",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "123 VECTRA PLATINA",
    price: 28200,
    mrp: 35990,
    coolingCapacity: "3100",
    indoorUnitDimensions: " H-15 X W-22\" X D-22.8\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-fixed-speed-window-ac-1-ton-3-star-123-vectra-platina?srsltid=AfmBOopul3vP4ekuEz_Uxsc8157PyLo3rYcQ11s-prti6X7pl7KFRzga",
    features: [
      "High cooling",
      "Energy efficient"
    ],
    image: "/lovable-uploads/voltas/123 VECTRA PLATINA/1.jpg",
    images: [
      "/lovable-uploads/voltas/123 VECTRA PLATINA/1.jpg",
      "/lovable-uploads/voltas/123 VECTRA PLATINA/2.jpg",
      "/lovable-uploads/voltas/123 VECTRA PLATINA/3.jpg",
      "/lovable-uploads/voltas/123 VECTRA PLATINA/4.jpg",
      "/lovable-uploads/voltas/123 VECTRA PLATINA/5.jpg"
    ],
    description: "VOLTAS 1.0T NON INV 3★ 123 VECTRA PLATINA Window AC"
  },
  {
    id: "daikin-split-1-5t-inv-5star-ftku50uv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FTKU50UV16",
    price: 43700,
    mrp: 67200,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-34.8\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/ftku/5/ftku50",
    features: [
      "Inverter",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTL35UV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTL35UV16/1.jpg",
      "/lovable-uploads/daikin/FTL35UV16/2.jpg",
      "/lovable-uploads/daikin/FTL35UV16/3.jpg",
      "/lovable-uploads/daikin/FTL35UV16/4.webp",
      "/lovable-uploads/daikin/FTL35UV16/5.jpg",
      "/lovable-uploads/daikin/FTL35UV16/6.jpg"
    ],
    description: "DAIKIN 1.5T INV 5★ FTKU50UV16 Split AC"
  },
  {
    id: "lg-split-1-0t-inv-5star-us-q14enze",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "US-Q14ENZE",
    price: 42500,
    mrp: 75990,
    indoorUnitDimensions: "W-33\" x H- 12.1\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q14enze/?srsltid=AfmBOoryidqLboBElsyDjvT0SRLd7NXSLjLXV7o_dR7iIBixAl9QneEy",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/US-Q14ENZE/7.avif",
    images: [
      "/lovable-uploads/lg/US-Q14ENZE/7.avif",
      "/lovable-uploads/lg/US-Q14ENZE/1.avif",
      "/lovable-uploads/lg/US-Q14ENZE/2.avif",
      "/lovable-uploads/lg/US-Q14ENZE/3.webp",
      "/lovable-uploads/lg/US-Q14ENZE/4.jpg",
      "/lovable-uploads/lg/US-Q14ENZE/5.avif",
      "/lovable-uploads/lg/US-Q14ENZE/6.avif"
    ],
    description: "LG 1.0T INV 5★ US-Q14ENZE Split AC"
  },
  {
    id: "lg-split-1-0t-inv-3star-us-q12cnxe",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "US-Q12CNXE",
    price: 36500,
    mrp: 67990,
    indoorUnitDimensions: "W-33\" x H- 12.1\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q12cnxe/?srsltid=AfmBOooqZqRGqD2Gkf4mpVKKIE21BzYeUzBCLmCZv5asbwD7hXjDSTNy",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/US-Q12CNXE/1.jpg",
    images: [
      "/lovable-uploads/lg/US-Q12CNXE/1.jpg",
      "/lovable-uploads/lg/US-Q12CNXE/2.avif",
      "/lovable-uploads/lg/US-Q12CNXE/3.avif"
    ],
    description: "LG 1.0T INV 3★ US-Q12CNXE Split AC"
  },
  {
    id: "lg-split-1-5t-inv-5star-us-q19fwze-wifi",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "US-Q19FWZE",
    price: 50500,
    mrp: 91990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-39.3\" X H-13.6\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/ts-q19fwze/?srsltid=AfmBOorxt8hUrLj9m29lFTbhg0ThYdpm5SQgBGVLfUfidobVC3XWfzMm",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/Q19FWZE/1.webp",
    images: [
      "/lovable-uploads/lg/Q19FWZE/1.webp",
      "/lovable-uploads/lg/Q19FWZE/2.jpeg",
      "/lovable-uploads/lg/Q19FWZE/3.webp"
    ],
    description: "LG 1.5T INV 5★ US-Q19FWZE (WI-FI) Split AC"
  },
  {
    id: "lg-split-1-5t-inv-4star-us-q18nye",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "4★",
    modelNumber: "US-Q18JNYE",
    price: 42600,
    mrp: 81990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-39.3\" X H-13.6\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q19jnye/?srsltid=AfmBOorGuyFKw7ev3V8_f7b1mpMVt9eA4nAxb8dpRCnIRtOhWqGnyC4c",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/Q18JNYE/1.jpg",
    images: [
      "/lovable-uploads/lg/Q18JNYE/1.jpg",
      "/lovable-uploads/lg/Q18JNYE/2.webp",
      "/lovable-uploads/lg/Q18JNYE/3.jpg",
      "/lovable-uploads/lg/Q18JNYE/4.avif"
    ],
    description: "LG 1.5T INV 4★ US-Q18JNYE   Split AC"
  },
  {
    id: "lg-split-1-5t-inv-3star-us-q18tnxe",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "US-Q18TNXE",
    price: 37800,
    mrp: 78990,
    indoorUnitDimensions: "W-33\" X H-12\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q18tnxe/?srsltid=AfmBOop2HYZu2_nhf93ZV61Pb2Gs0H2TMRFiRH4spWvQeoHOQmuz5cWA",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/Q18TNXE/1.avif",
    images: [
      "/lovable-uploads/lg/Q18TNXE/1.avif",
      "/lovable-uploads/lg/Q18TNXE/2.jpg",
      "/lovable-uploads/lg/Q18TNXE/3.jpg"
    ],
    description: "LG 1.5T INV 3★ US-Q18TNXE Split AC"
  },
  {
    id: "lg-split-1-5t-inv-3star-us-q18kwxe-wifi",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "US-Q18KWXE",
    price: 41500,
    mrp: 91990,
    indoorUnitDimensions: " W-33\" X H-12\"",
    gasType: "R32",
    features: [
      "Inverter",
      "Wi-Fi",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/Q18TNXE/1.avif",
    images: [
      "/lovable-uploads/lg/Q18TNXE/1.avif",
      "/lovable-uploads/lg/Q18TNXE/2.jpg",
      "/lovable-uploads/lg/Q18TNXE/3.jpg"
    ],
    description: "LG 1.5T INV 3★ US-Q18KWXE (WI-FI) Split AC"
  },
  {
    id: "lg-split-2-0t-inv-3star-us-q24enxe",
    type: "split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "US-Q24ENXE",
    price: 56500,
    mrp: 95990,
    coolingCapacity: "6300",
    indoorUnitDimensions: "W-39.3\" x H-13.6\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/split-air-conditioners/us-q24enxe/?srsltid=AfmBOoqKzN4LHTQi76R6o0q5OmZpNhDC4xdaCBy69ahFfu_ZIPg0TLLm",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/US-Q24ENXE/1.avif",
    images: [
      "/lovable-uploads/lg/US-Q24ENXE/1.avif",
      "/lovable-uploads/lg/US-Q24ENXE/2.jpg",
      "/lovable-uploads/lg/US-Q24ENXE/3.jpg",
      "/lovable-uploads/lg/US-Q24ENXE/4.jpg"
    ],
    description: "LG 2.0T INV 3★ US-Q24ENXE Split AC"
  },
  {
    id: "voltas-1.5t-noninv-3star-183vectrapearl",
    type: "window",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183 VECTRA PEARL",
    price: 30831,
    mrp: 42990,
    coolingCapacity: "4750",
    indoorUnitDimensions: " H-17\" X W-26\" X D-29.3\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-fixed-speed-window-ac-1-5-ton-3-star-183-vectra-pearl?srsltid=AfmBOoqYivneCxZOO-tgvt86_2oLGWcURgWA_SfxLz79_LXffIVSEGc7",
    features: [
      "Energy saving",
      "Turbo cooling"
    ],
    image: "/lovable-uploads/voltas/183 VECTRA PEARL/1.jpg",
    images: [
      "/lovable-uploads/voltas/183 VECTRA PEARL/1.jpg",
      "/lovable-uploads/voltas/183 VECTRA PEARL/2.jpg",
      "/lovable-uploads/voltas/183 VECTRA PEARL/3.jpg",
      "/lovable-uploads/voltas/183 VECTRA PEARL/4.jpg"
    ],
    description: "VOLTAS 1.5T NON INV 3★ 183 VECTRA PEARL Window AC"
  },
  {
    id: "lg-1.5t-inv-5star-uw-q18wwza-wifi",
    type: "window",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "UW-Q18WWZA(WI-FI)",
    price: 45700,
    mrp: 80990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-26\" x H-17.7\" x  D-30.7\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/window-air-conditioners/uw-q18wwza/",
    features: [
      "Wi-Fi enabled",
      "Inverter compressor"
    ],
    image: "/lovable-uploads/lg/UW-Q18WWXA/1-5.jpg",
    images: [
      "/lovable-uploads/lg/UW-Q18WWXA/1-5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/2.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/3.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/4.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/6.jpg"
    ],
    description: "LG 1.5T INV 5★ UW-Q18WWZA (WI-FI) Window AC"
  },
  {
    id: "lg-1.5t-inv-5star-uw-q18wwxa-wifi",
    type: "window",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "UW-Q18WWXA (WI-FI)",
    price: 39500,
    mrp: 75990,
    coolingCapacity: "4700",
    indoorUnitDimensions: "W-26\" x H-17.7\" x  D-27.9\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/window-air-conditioners/tw-q18wwxa/?srsltid=AfmBOopbdqKCjE1VtnKG27IYiqi8yNxM7BNPrOCT2GdXl25s6d_GeVP2",
    features: [
      "Wi-Fi enabled",
      "Inverter compressor"
    ],
    image: "/lovable-uploads/lg/UW-Q18WWXA/1-5.jpg",
    images: [
      "/lovable-uploads/lg/UW-Q18WWXA/1-5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/2.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/3.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/4.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/6.jpg"
    ],
    description: "LG 1.5T INV 5★ UW-Q18WWXA (WI-FI) Window AC"
  },
  {
    id: "lg-1.5t-inv-5star-uw-q18wuza",
    type: "window",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "UW-Q18WUZA",
    price: 44000,
    mrp: 78990,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-26\" x H-17.7\" x  D-30.7\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/window-air-conditioners/uw-q18wuza/?srsltid=AfmBOopkS3c2D3yxRCyTD9xhfMNv-29-SjEFfRp_EaE8nfPMz0Zu-4zj",
    features: [
      "Inverter compressor",
      "High efficiency"
    ],
    image: "/lovable-uploads/lg/UW-Q18WWXA/1-5.jpg",
    images: [
      "/lovable-uploads/lg/UW-Q18WWXA/1-5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/2.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/3.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/4.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/6.jpg"
    ],
    description: "LG 1.5T INV 5★ UW-Q18WUZA Window AC"
  },
  {
    id: "lg-1.5t-inv-3star-uw-q18wuxa",
    type: "window",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "UW-Q18WUXA",
    price: 38500,
    mrp: 73990,
    coolingCapacity: "4700",
    indoorUnitDimensions: "W-26\" x H-17.7\" x  D-27.9\"",
    gasType: "R32 ",
    productUrl: "https://www.lg.com/in/air-conditioners/window-air-conditioners/uw-q18wuxa/?srsltid=AfmBOoryDghRRtOkC61kzFB3ENV50IoG0AMRceukQtUyfNpSXgyAIH6T",
    features: [
      "Inverter compressor",
      "Energy efficient"
    ],
    image: "/lovable-uploads/lg/UW-Q18WWXA/1-3.jpg",
    images: [
      "/lovable-uploads/lg/UW-Q18WWXA/1-3.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/2.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/3.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/4.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/6.jpg"
    ],
    description: "LG 1.5T INV 3★ UW-Q18WUXA Window AC"
  },
  {
    id: "lg-2.0t-inv-4star-uw-q24wwya-wifi",
    type: "window",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "4★",
    modelNumber: "UW-Q24WWYA (WI-FI)",
    price: 48900,
    mrp: 85990,
    coolingCapacity: "6200",
    indoorUnitDimensions: "W-26\" x H-17.7\" x  D-30.7\"",
    gasType: "R32",
    productUrl: "https://www.lg.com/in/air-conditioners/window-air-conditioners/uw-q24wwya/?srsltid=AfmBOopj1NYjOajJpiciS8-mSjS2ICuskI7zk4l-MSCW8ZnQ14vnZfsz",
    features: [
      "Wi-Fi enabled",
      "Large capacity"
    ],
    image: "/lovable-uploads/lg/UW-Q18WWXA/1.jpg",
    images: [
      "/lovable-uploads/lg/UW-Q18WWXA/1.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/2.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/3.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/4.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/5.jpg",
      "/lovable-uploads/lg/UW-Q18WWXA/6.jpg"
    ],
    description: "LG 2.0T INV 4★ UW-Q24WWYA (WI-FI) Window AC"
  },
  {
    id: "lloyd-1.0t-noninv-3star-glw12c3xwsew",
    type: "window",
    brand: "lloyd",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "GLW12C3XWSEW",
    price: 27738,
    mrp: 43990,
    coolingCapacity: "3200",
    indoorUnitDimensions: "H-15.1\" X W-24\" X D-23.6\"",
    gasType: "R32",
    productUrl: "https://havells.com/lloyd/ew-series-fixed-speed-window-ac-10-3-star-glw12c3xwsew.html",
    features: [
      "Energy efficient",
      "Turbo mode"
    ],
    image: "/lovable-uploads/lloyd/GLW12C2YWSEW/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLW12C2YWSEW/1.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/new2.jpg"
    ],
    description: "LLOYD 1.0T NON INV 3★ GLW12C3XWSEW Window AC"
  },
  {
    id: "lloyd-1.5t-inv-5star-glw18c5xwsea",
    type: "window",
    brand: "lloyd",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "GLW18C5XWSEA",
    price: 33405,
    mrp: 54990,
    coolingCapacity: "4850",
    indoorUnitDimensions: "W-26\" x H-17\" x  D-30.3\" ",
    gasType: "R32",
    productUrl: "https://havells.com/lloyd/ea-series-fixed-speed-window-ac-15-5-star-glw18c5xwsea.html",
    features: [
      "Inverter compressor",
      "High efficiency"
    ],
    image: "/lovable-uploads/lloyd/GLW12C2YWSEW/1-1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLW12C2YWSEW/1-1.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/2.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/3.jpg"
    ],
    description: "LLOYD 1.5T INV 5★ GLW18C5XWSEA Window AC"
  },
  {
    id: "lloyd-1.5t-noninv-3star-glw18c3ywsew",
    type: "window",
    brand: "lloyd",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "GLW18C3YWSEW",
    price: 29500,
    mrp: 47990,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-26\" x H-17\" x  D-30.3\"",
    gasType: "R32",
    productUrl: "https://havells.com/lloyd/ew-series-fixed-speed-window-ac-15-3-star-glw18c3ywsew.html",
    features: [
      "Energy efficient",
      "Turbo mode"
    ],
    image: "/lovable-uploads/lloyd/GLW12C2YWSEW/1.jpg",
    images: [
      "/lovable-uploads/lloyd/GLW12C2YWSEW/1.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/2.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/3.jpg"
    ],
    description: "LLOYD 1.5T NON INV 3★ GLW18C3YWSEW Window AC"
  },
  {
    id: "lloyd-2.0t-noninv-3star-glw24c3ywsmr",
    type: "window",
    brand: "lloyd",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "GLW24C3YWSMR",
    price: 38879,
    mrp: 59990,
    coolingCapacity: "6020",
    indoorUnitDimensions: "H-17\" X W-26\" X D-30.3\"",
    gasType: "R32",
    productUrl: "https://havells.com/lloyd/mr-series-fixed-speed-window-ac-20-3-star-glw24c3xwsmr.html",
    features: [
      "Large capacity",
      "Energy efficient"
    ],
    image: "/lovable-uploads/lloyd/GLW12C2YWSEW/1-2.jpg",
    images: [
      "/lovable-uploads/lloyd/GLW12C2YWSEW/1-2.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/1-1.jpg",
      "/lovable-uploads/lloyd/GLW12C2YWSEW/2.jpg"
    ],
    description: "LLOYD 2.0T NON INV 3★ GLW24C3YWSMR Window AC"
  },
  {
    id: "daikin-cassette-1-5t-inv-5star-fcmf50",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FCMF50",
    price: 86600,
    mrp: 103940,
    indoorUnitDimensions: "W-33\" x 33\" X H-10\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ100AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVFQ100AV16/1.jpg"
    ],
    description: "DAIKIN 1.5T INV 5★ FCMF50 4-way cassette AC"
  },
  {
    id: "daikin-cassette-1-5t-inv-4star-fcvf50",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "4★",
    modelNumber: "FCVF50",
    price: 83000,
    mrp: 98640,
    indoorUnitDimensions: "W-33\" x 33\" X H-10\"",
    gasType: "R32A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ125AV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FCVFQ125AV16/1.webp"
    ],
    description: "DAIKIN 1.5T INV 4★ FCVF50 4-way cassette AC"
  },
  {
    id: "daikin-cassette-2-0t-inv-4star-fcvf71",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "4★",
    modelNumber: "FCVF71",
    price: 91300,
    mrp: 108240,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-33\" x 33\" X H-10\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ140AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVFQ140AV16/1.jpg"
    ],
    description: "DAIKIN 2.0T INV 4★ FCVF71 4-way cassette AC"
  },
  {
    id: "daikin-cassette-2-6t-inv-5star-fcmf90",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.6T",
    starRating: "5★",
    modelNumber: "FCMF90",
    price: 130900,
    mrp: 156240,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF100ARV169/1.jpeg",
    images: [
      "/lovable-uploads/daikin/FCMF100ARV169/1.jpeg"
    ],
    description: "DAIKIN 2.6T INV 5★ FCMF90 4-way cassette AC"
  },
  {
    id: "daikin-cassette-2-6t-inv-4star-fcvf90",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.6T",
    starRating: "4★",
    modelNumber: "FCVF90",
    price: 123600,
    mrp: 146140,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF125ARV169/1.png",
    images: [
      "/lovable-uploads/daikin/FCMF125ARV169/1.png"
    ],
    description: "DAIKIN 2.6T INV 4★ FCVF90 4-way cassette AC"
  },
  {
    id: "daikin-cassette-2-6t-inv-3star-fcvfq90",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.6T",
    starRating: "3★",
    modelNumber: "FCVFQ90",
    price: 110800,
    mrp: 131140,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/cassette-air-conditioner/fcvfq-series-cooling-only/5.3/fcvfq-series-cooling-only",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF140ARV169/1.png",
    images: [
      "/lovable-uploads/daikin/FCMF140ARV169/1.png"
    ],
    description: "DAIKIN 2.6T INV 3★ FCVFQ90 4-way cassette AC"
  },
  {
    id: "voltas-cassette-1-5t-inv-3star-183vcz2mm",
    type: "cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183V_CZ2MM",
    price: 69900,
    mrp: 92000,
    indoorUnitDimensions: "W-33\" x 33\" X H-8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:118c86c1-c5ab-461a-9e07-4c08135e31a4",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/voltas/4way_casset_ac/1.png",
    images: [
      "/lovable-uploads/voltas/4way_casset_ac/1.png",
      "/lovable-uploads/voltas/4way_casset_ac/2.png",
      "/lovable-uploads/voltas/4way_casset_ac/3.png",
      "/lovable-uploads/voltas/4way_casset_ac/4.png",
      "/lovable-uploads/voltas/4way_casset_ac/5.png",
      "/lovable-uploads/voltas/4way_casset_ac/6.png"
    ],
    description: "VOLTAS 1.5T INV 3★ 183V CZ2MM 4-way cassette AC"
  },
  {
    id: "voltas-cassette-2-0t-inv-3star-243vcz2mm",
    type: "cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "243V_CZ2MM",
    price: 77300,
    mrp: 95000,
    indoorUnitDimensions: "W-33\" x 33\" X H-8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:118c86c1-c5ab-461a-9e07-4c08135e31a4",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/voltas/4way_casset_ac/1.png",
    images: [
      "/lovable-uploads/voltas/4way_casset_ac/1.png",
      "/lovable-uploads/voltas/4way_casset_ac/2.png",
      "/lovable-uploads/voltas/4way_casset_ac/3.png",
      "/lovable-uploads/voltas/4way_casset_ac/4.png",
      "/lovable-uploads/voltas/4way_casset_ac/5.png",
      "/lovable-uploads/voltas/4way_casset_ac/6.png"
    ],
    description: "VOLTAS 2.0T INV 3★ 243V CZ2MM 4-way cassette AC"
  },
  {
    id: "voltas-cassette-2-0t-noninv-3star-243cz2aa",
    type: "cassette",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "243_CZ2AA",
    price: 72800,
    mrp: 94000,
    indoorUnitDimensions: "W-33\" x 33\" X H-9.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:118c86c1-c5ab-461a-9e07-4c08135e31a4",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/voltas/4way_casset_ac/1.png",
    images: [
      "/lovable-uploads/voltas/4way_casset_ac/1.png",
      "/lovable-uploads/voltas/4way_casset_ac/2.png",
      "/lovable-uploads/voltas/4way_casset_ac/3.png",
      "/lovable-uploads/voltas/4way_casset_ac/4.png",
      "/lovable-uploads/voltas/4way_casset_ac/5.png",
      "/lovable-uploads/voltas/4way_casset_ac/6.png"
    ],
    description: "VOLTAS 2.0T NON INV 3★ 243 CZ2AA 4-way cassette AC"
  },
  {
    id: "lg-cassette-1-5t-inv-ztnq18gpla1",
    type: "cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "ZTNQ18GPLA1",
    price: 71500,
    mrp: 71500,
    coolingCapacity: "5150",
    indoorUnitDimensions: "W-33\" x 33\" X H-8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2387b7ef-b339-4256-bca9-8a88797f22f8",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/lg/4way_casset_Ac/1.png",
    images: [
      "/lovable-uploads/lg/4way_casset_Ac/1.png",
      "/lovable-uploads/lg/4way_casset_Ac/2.png",
      "/lovable-uploads/lg/4way_casset_Ac/3.png",
      "/lovable-uploads/lg/4way_casset_Ac/4.png",
      "/lovable-uploads/lg/4way_casset_Ac/5.png"
    ],
    description: "LG 1.5T INV ZTNQ18GPLA1 4-way cassette AC"
  },
  {
    id: "lg-cassette-1-5t-inv-5star-ztnq18gpla1",
    type: "cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "ZTNQ18GNLH1",
    price: 79500,
    mrp: 85000,
    coolingCapacity: "5270",
    indoorUnitDimensions: "33\" x 33\" X H-9.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2387b7ef-b339-4256-bca9-8a88797f22f8",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/lg/4way_casset_Ac/1.png",
    images: [
      "/lovable-uploads/lg/4way_casset_Ac/1.png",
      "/lovable-uploads/lg/4way_casset_Ac/2.png",
      "/lovable-uploads/lg/4way_casset_Ac/3.png",
      "/lovable-uploads/lg/4way_casset_Ac/4.png",
      "/lovable-uploads/lg/4way_casset_Ac/5.png"
    ],
    description: "LG 1.5T INV 5★ ZTNQ18GNLH1 4-way cassette AC"
  },
  {
    id: "lg-cassette-2-0t-inv-3star-ztnq24gnla1",
    type: "cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "ZTNQ24GNLA1",
    price: 78000,
    mrp: 78000,
    coolingCapacity: "6070",
    indoorUnitDimensions: "W-33\" x 33\" X H-9.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2387b7ef-b339-4256-bca9-8a88797f22f8",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/lg/4way_casset_Ac/1.png",
    images: [
      "/lovable-uploads/lg/4way_casset_Ac/1.png",
      "/lovable-uploads/lg/4way_casset_Ac/2.png",
      "/lovable-uploads/lg/4way_casset_Ac/3.png",
      "/lovable-uploads/lg/4way_casset_Ac/4.png",
      "/lovable-uploads/lg/4way_casset_Ac/5.png"
    ],
    description: "LG 2.0T INV 3★ ZTNQ24GNLA1 4-way cassette AC"
  },
  {
    id: "lg-cassette-2-0t-inv-5star-ztnq24gnlh1",
    type: "cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "ZTNQ24GNLH1",
    price: 93000,
    mrp: 93000,
    coolingCapacity: "7050",
    indoorUnitDimensions: "W-33\" x 33\" X H-9.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2387b7ef-b339-4256-bca9-8a88797f22f8",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/lg/4way_casset_Ac/1.png",
    images: [
      "/lovable-uploads/lg/4way_casset_Ac/1.png",
      "/lovable-uploads/lg/4way_casset_Ac/2.png",
      "/lovable-uploads/lg/4way_casset_Ac/3.png",
      "/lovable-uploads/lg/4way_casset_Ac/4.png",
      "/lovable-uploads/lg/4way_casset_Ac/5.png"
    ],
    description: "LG 2.0T INV 5★ ZTNQ24GNLH1 4-way cassette AC"
  },
  {
    id: "lg-cassette-3-0t-inv-5star-ztnq36gnlh1",
    type: "cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "5★",
    modelNumber: "ZTNQ36GNLH1",
    price: 100000,
    mrp: 101090,
    coolingCapacity: "10550",
    indoorUnitDimensions: "W-33\" x 33\" X H-9.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2387b7ef-b339-4256-bca9-8a88797f22f8",
    features: [
      "360° Airflow",
      "Energy Efficient",
      "Low Noise"
    ],
    image: "/lovable-uploads/lg/4way_casset_Ac/1.png",
    images: [
      "/lovable-uploads/lg/4way_casset_Ac/1.png",
      "/lovable-uploads/lg/4way_casset_Ac/2.png",
      "/lovable-uploads/lg/4way_casset_Ac/3.png",
      "/lovable-uploads/lg/4way_casset_Ac/4.png",
      "/lovable-uploads/lg/4way_casset_Ac/5.png"
    ],
    description: "LG 3.0T INV 5★ ZTNQ36GNLH1 4-way cassette AC"
  },
  {
    id: "lg-multi-hiwall-1-0t-s3nz12jm3fa",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "",
    modelNumber: "S3NZ12JM3FA",
    price: 14500,
    features: [
      "Multi I Hi Wall Indoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/S3NZ12JM3FA/1.jpg",
    images: [
      "/lovable-uploads/lg/multi-split/S3NZ12JM3FA/1.jpg"
    ],
    description: "LG 1.0T MULTI I HI WALL INDOOR S3NZ12JM3FA"
  },
  {
    id: "lg-multi-hiwall-1-5t-s3nz18km3fa",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "",
    modelNumber: "S3NZ18KM3FA",
    price: 17000,
    features: [
      "Multi I Hi Wall Indoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/S3NZ18KM3FA/1.jpg",
    images: [
      "/lovable-uploads/lg/multi-split/S3NZ18KM3FA/1.jpg"
    ],
    description: "LG 1.5T MULTI I HI WALL INDOOR S3NZ18KM3FA"
  },
  {
    id: "lg-multi-hiwall-2-0t-s3nz24km3fa",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "",
    modelNumber: "S3NZ24KM3FA",
    price: 17700,
    features: [
      "Multi I Hi Wall Indoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/S3NZ24KM3FA/1.webp",
    images: [
      "/lovable-uploads/lg/multi-split/S3NZ24KM3FA/1.webp"
    ],
    description: "LG 2.0T MULTI I HI WALL INDOOR S3NZ24KM3FA"
  },
  {
    id: "lg-multi-1way-1-0t-zmnq12gtua0",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "",
    modelNumber: "ZMNQ12GTUA0",
    price: 36900,
    features: [
      "Multi I 1 Way Cassette Indoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/ZMNQ12GTUA0/1.webp",
    images: [
      "/lovable-uploads/lg/multi-split/ZMNQ12GTUA0/1.webp"
    ],
    description: "LG 1.0T MULTI I 1 WAY CASSETTE INDOOR ZMNQ12GTUA0"
  },
  {
    id: "lg-multi-1way-1-5t-zmnq18gtta0",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "",
    modelNumber: "ZMNQ18GTTA0",
    price: 47100,
    features: [
      "Multi I 1 Way Cassette Indoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/ZMNQ18GTTA0/1.jpg",
    images: [
      "/lovable-uploads/lg/multi-split/ZMNQ18GTTA0/1.jpg"
    ],
    description: "LG 1.5T MULTI I 1 WAY CASSETTE INDOOR ZMNQ18GTTA0"
  },
  {
    id: "lg-multi-1way-2-0t-zmnq24gtta0",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "",
    modelNumber: "ZMNQ24GTTA0",
    price: 49000,
    features: [
      "Multi I 1 Way Cassette Indoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/ZMNQ24GTTA0/1.jpg",
    images: [
      "/lovable-uploads/lg/multi-split/ZMNQ24GTTA0/1.jpg"
    ],
    description: "LG 2.0T MULTI I 1 WAY CASSETTE INDOOR ZMNQ24GTTA0"
  },
  {
    id: "lg-multi-outdoor-2-0t-z2uq27gfa0",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "",
    modelNumber: "Z2UQ27GFA0",
    price: 49000,
    features: [
      "Multi I Outdoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/Z2UQ27GFA0/1.jpg",
    images: [
      "/lovable-uploads/lg/multi-split/Z2UQ27GFA0/1.jpg"
    ],
    description: "LG 2.0T MULTI I OUTDOOR Z2UQ27GFA0"
  },
  {
    id: "lg-multi-outdoor-3-0t-z2uq37gfa0",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "",
    modelNumber: "Z2UQ37GFA0",
    price: 72700,
    features: [
      "Multi I Outdoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/Z2UQ37GFA0/1.jpg",
    images: [
      "/lovable-uploads/lg/multi-split/Z2UQ37GFA0/1.jpg"
    ],
    description: "LG 3.0T MULTI I OUTDOOR Z2UQ37GFA0"
  },
  {
    id: "lg-multi-outdoor-4-0t-z2uq71gfa0",
    type: "multi-split",
    brand: "lg",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "",
    modelNumber: "Z2UQ71GFA0",
    price: 97000,
    features: [
      "Multi I Outdoor",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/multi-split/Z2UQ71GFA0/1.webp",
    images: [
      "/lovable-uploads/lg/multi-split/Z2UQ71GFA0/1.webp"
    ],
    description: "LG 4.0T MULTI I OUTDOOR Z2UQ71GFA0"
  },
  {
    id: "daikin-oneway-1-5t-inv-3star-fkcaq50av16",
    type: "one-way-cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "FKCAQ50AV16",
    price: 94700,
    features: [
      "1 Way Cassette",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FKCAQ50AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FKCAQ50AV16/1.jpg"
    ],
    description: "DAIKIN 1.5T ONE WAY INV 3★ FKCAQ50AV16"
  },
  {
    id: "daikin-oneway-2-0t-inv-3star-fkcaq71av16",
    type: "one-way-cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "FKCAQ71AV16",
    price: 104800,
    features: [
      "1 Way Cassette",
      "Energy Efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FKCAQ50AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FKCAQ50AV16/1.jpg"
    ],
    description: "DAIKIN 2.0T INV 3★ FKCAQ71AV16"
  },
  {
    id: "voltas-oneway-1-0t-inv",
    type: "one-way-cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "",
    modelNumber: "ONEWAY-1-0T",
    price: 87100,
    features: [
      "1 Way Cassette",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/ONEWAY-1-0T/1.jpg",
    images: [
      "/lovable-uploads/voltas/ONEWAY-1-0T/1.jpg"
    ],
    description: "VOLTAS 1.0T ONE WAY INV"
  },
  {
    id: "voltas-oneway-1-5t-inv",
    type: "one-way-cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "",
    modelNumber: "ONEWAY-1-5T",
    price: 95700,
    features: [
      "1 Way Cassette",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/ONEWAY-1-0T/1.jpg",
    images: [
      "/lovable-uploads/voltas/ONEWAY-1-0T/1.jpg"
    ],
    description: "VOLTAS 1.5T ONE WAY INV"
  },
  {
    id: "voltas-oneway-2-0t-inv",
    type: "one-way-cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "",
    modelNumber: "ONEWAY-2-0T",
    price: 100900,
    features: [
      "1 Way Cassette",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/ONEWAY-1-0T/1.jpg",
    images: [
      "/lovable-uploads/voltas/ONEWAY-1-0T/1.jpg"
    ],
    description: "VOLTAS 2.0T ONE WAY INV"
  },
  {
    id: "lg-oneway-1-0t-inv-3star-ztnq12gula1",
    type: "one-way-cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "ZTNQ12GULA1",
    price: 76500,
    features: [
      "1 Way Cassette",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/ZTNQ12GULA1/1.jpg",
    images: [
      "/lovable-uploads/lg/ZTNQ12GULA1/1.jpg",
      "/lovable-uploads/lg/ZTNQ12GULA1/2.png",
      "/lovable-uploads/lg/ZTNQ12GULA1/3.jpg",
      "/lovable-uploads/lg/ZTNQ12GULA1/4.jpg"
    ],
    description: "LG 1.0T ONE WAY INV 3★ ZTNQ12GULA1"
  },
  {
    id: "lg-oneway-1-5t-inv-3star-ztnq18gtla1",
    type: "one-way-cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "ZTNQ18GTLA1",
    price: 94500,
    features: [
      "1 Way Cassette",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/ZTNQ12GULA1/1.jpg",
    images: [
      "/lovable-uploads/lg/ZTNQ12GULA1/1.jpg",
      "/lovable-uploads/lg/ZTNQ12GULA1/2.png",
      "/lovable-uploads/lg/ZTNQ12GULA1/3.jpg",
      "/lovable-uploads/lg/ZTNQ12GULA1/4.jpg"
    ],
    description: "LG 1.5T ONE WAY INV 3★ ZTNQ18GTLA1"
  },
  {
    id: "lg-oneway-2-0t-inv-3star-ztnq24gtla1",
    type: "one-way-cassette",
    brand: "lg",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "ZTNQ24GTLA1",
    price: 108500,
    features: [
      "1 Way Cassette",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/lg/ZTNQ12GULA1/1.jpg",
    images: [
      "/lovable-uploads/lg/ZTNQ12GULA1/1.jpg",
      "/lovable-uploads/lg/ZTNQ12GULA1/2.png",
      "/lovable-uploads/lg/ZTNQ12GULA1/3.jpg",
      "/lovable-uploads/lg/ZTNQ12GULA1/4.jpg"
    ],
    description: "LG 2.0T ONE WAY INV 3★ ZTNQ24GTLA1"
  },
  {
    id: "voltas-split-1-0t-inv-5star-125v-vectra-elite-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "125V_VECTRA_ELITE",
    price: 36700,
    mrp: 63990,
    coolingCapacity: "3500 ",
    indoorUnitDimensions: " W-31.5\" X H-10.4\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-split-ac-1-ton-5-star-125v-vectra-elite?srsltid=AfmBOop5oKQuyNgPS65FSpKv0z4n-h0YVMmfCbEYGQf-XkZJCPnY6nAw",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/125V_VECTRA_ELITE/1.webp",
    images: [
      "/lovable-uploads/voltas/125V_VECTRA_ELITE/1.webp",
      "/lovable-uploads/voltas/125V_VECTRA_ELITE/2.webp",
      "/lovable-uploads/voltas/125V_VECTRA_ELITE/3.webp",
      "/lovable-uploads/voltas/125V_VECTRA_ELITE/4.webp",
      "/lovable-uploads/voltas/125V_VECTRA_ELITE/5.webp"
    ],
    description: "VOLTAS 1.0T INV 5★ 125V VECTRA ELITE Split AC"
  },
  {
    id: "voltas-split-1-0t-inv-3star-123v-vectra-elite-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "123V_VECTRA_ELITE",
    price: 31700,
    mrp: 56990,
    coolingCapacity: "3300",
    indoorUnitDimensions: "W-31.5\" X H-10.4\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-ac-1-ton-3-star-123v-vectra-elite?srsltid=AfmBOoolCTKUkZZVmw_tOkguWzMUFzLL2MhT9w5a9wb7zn6KejvP071_",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/123V_VECTRA_ELITE/1.png",
    images: [
      "/lovable-uploads/voltas/123V_VECTRA_ELITE/1.png",
      "/lovable-uploads/voltas/123V_VECTRA_ELITE/2.jpg",
      "/lovable-uploads/voltas/123V_VECTRA_ELITE/3.jpg",
      "/lovable-uploads/voltas/123V_VECTRA_ELITE/4.jpg"
    ],
    description: "VOLTAS 1.0T INV 3★ 123V VECTRA ELITE Split AC"
  },
  {
    id: "voltas-split-1-0t-noninv-3star-123-vectr-elegant-dup",
    type: "split",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "123_VECTR_ELEGANT",
    price: 32200,
    mrp: 55990,
    coolingCapacity: "3450",
    indoorUnitDimensions: "W-31.5\" X H-10.4\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/split-ac-1-ton-3-star-123-vectra-elegant?srsltid=AfmBOophzMjhahJSPU94jCGO7s-I3GQ3nQ8ma63py15oER0skhUOOlvJ",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/123_VECTR_ELEGANT/1.png",
    images: [
      "/lovable-uploads/voltas/123_VECTR_ELEGANT/1.png"
    ],
    description: "VOLT 1.0T NON INV 3★ 123 VECTR ELEGANT Split AC"
  },
  {
    id: "voltas-split-1-5t-inv-5star-185v-vectra-elegant-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "185V_VECTRA_ELEGANT",
    price: 41200,
    mrp: 75990,
    coolingCapacity: "4850",
    indoorUnitDimensions: "W-37.8\" X  H-12.4\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-ac-1-5-ton-5-star-185v-vectra-elegant?srsltid=AfmBOoqg2A1GFgWLXtL5eZhWT-P9HHhCcvzWVHps5TEN9GuRjawTwzzO",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/185V_VECTRA_PRISM/1.webp",
    images: [
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/1.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/2.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/3.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/4.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/5.webp"
    ],
    description: "VOLTAS 1.5T INV 5★ 185V VECTRA ELEGANT Split AC"
  },
  {
    id: "voltas-split-1-5t-inv-5star-185v-vectra-prism-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "185V_VECTRA_PRISM",
    price: 41494,
    mrp: 63990,
    gasType: "R32",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/185V_VECTRA_PRISM/1.webp",
    images: [
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/1.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/2.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/3.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/4.webp",
      "/lovable-uploads/voltas/185V_VECTRA_PRISM/5.webp"
    ],
    description: "VOLTAS 1.5T INV 5★ 185V VECTRA PRISM Split AC"
  },
  {
    id: "voltas-split-1-5t-inv-3star-183v-vectra-prime-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183V_VECTRA_PRIME",
    price: 34700,
    mrp: 64990,
    coolingCapacity: "4800",
    indoorUnitDimensions: "W-34.6\" X  H-10.6\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-split-ac-1-5-ton-3-star-183v-vectra-prime?srsltid=AfmBOooVXIu8gYkA0BAsmF1tyJOEbTWKG_zxMrbJQIKdOge7S5s2zXfp",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
    images: [
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/2.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/3.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/4.webp"
    ],
    description: "VOLTAS 1.5T INV 3★ 183V VECTRA PRIME Split AC"
  },
  {
    id: "voltas-split-1-5t-inv-3star-183v-vectra-zen-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183V_VECTRA_ZEN",
    price: 35700,
    mrp: 65990,
    coolingCapacity: "5200",
    indoorUnitDimensions: "W-35\" X  H-12.2\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-split-ac-1-5-ton-3-star-183v-zen-silver?srsltid=AfmBOor-d4fjk9vF5T5rSgaRuwZ92gU61HOo9PAHl-ZTnPFihGYlvGSn",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183V VECTRA ZEN/3.jpg",
    images: [
      "/lovable-uploads/voltas/183V VECTRA ZEN/1.webp",
      "/lovable-uploads/voltas/183V VECTRA ZEN/2.jpeg",
      "/lovable-uploads/voltas/183V VECTRA ZEN/3.jpg",
      "/lovable-uploads/voltas/183V VECTRA ZEN/4.jpeg"
    ],
    description: "VOLTAS 1.5T INV 3★ 183V VECTRA ZEN Split AC"
  },
  {
    id: "voltas-split-1-5t-noninv-3star-183-vectra-elegant-dup",
    type: "split",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "183_VECTRA_ELEGANT",
    price: 36700,
    mrp: 67990,
    coolingCapacity: "4900",
    indoorUnitDimensions: "W-37.8\" X H-12.4\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-fixed-speed-split-ac-1-5-ton-3-star-183-vectra-elegant?srsltid=AfmBOoo0WIyC5qeQTdFaMI2B7_6OkfltY5Lq-l_jT8q28CoktM4qGvGH",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
    images: [
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/2.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/3.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/4.webp"
    ],
    description: "VOLT 1.5T NON INV 3★ 183 VECTRA ELEGANT Split AC"
  },
  {
    id: "voltas-split-2-0t-inv-5star-245v-vectra-plus-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "245V_VECTRA_PLUS",
    price: 55200,
    mrp: 93990,
    coolingCapacity: "6200",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-split-ac-2-ton-5-star-245v-vectra-plus?srsltid=AfmBOoqRbKwHcFWznQuX-nTJTIqljV50eX8K638uwtiRB_uM5AQKMSWj",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
    images: [
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp"
    ],
    description: "VOLTAS 2.0T INV 5★ 245V VECTRA PLUS Split AC"
  },
  {
    id: "voltas-split-2-0t-inv-3star-243v-vectra-elite-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "243V_VECTRA_ELITE",
    price: 45200,
    mrp: 81990,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-37.8\" X H-12.5\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-adjustable-inverter-split-ac-2-ton-3-star-243v-vectra-elite?srsltid=AfmBOopg-NZssA6idUfAJSkyqhdwYxouOBS3nN2ksidGktfFywenZtt7",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
    images: [
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/2.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/3.webp"
    ],
    description: "VOLTAS 2.0T INV 3★ 243V VECTRA ELITE Split AC"
  },
  {
    id: "voltas-split-2-0t-noninv-3star-243-vectra-plus-dup",
    type: "split",
    brand: "voltas",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "243_VECTRA_PLUS",
    price: 48200,
    mrp: 81990,
    coolingCapacity: "6500",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://www.voltas.com/products/voltas-fixed-speed-split-ac-2-ton-3-star-243-vectra-plus?srsltid=AfmBOoqMxa8mm1S1j-7dKsrO0qG_wRQKoAbVtknrDrul4jp-H0N-xQfc",
    features: [
      "Non-Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
    images: [
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/3.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/2.webp",
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/5.webp"
    ],
    description: "VOLTAS 2.0T NON INV 3★ 243 VECTRA PLUS Split AC"
  },
  {
    id: "voltas-split-2-5t-inv-3star-303v-vectra-plus-dup",
    type: "split",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "2.5T",
    starRating: "3★",
    modelNumber: "303V_VECTRA_PLUS",
    price: 60000,
    mrp: 99990,
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:c2c7e64c-00c3-4824-9c88-2c4e23fb20ff",
    features: [
      "Inverter",
      "Energy Efficient"
    ],
    image: "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp",
    images: [
      "/lovable-uploads/voltas/183_VECTR_ELEGANT/1.webp"
    ],
    description: "VOLTAS 2.5T INV 3★ 303V VECTRA PLUS Split AC,1 Phase 220 volt line to be needed"
  },
  {
    id: "o-general-split-1t-inv-5star-asgg12cgab-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "ASGG12CGAB-B",
    price: 50800,
    mrp: 56010,
    coolingCapacity: "3500 WT",
    indoorUnitDimensions: "W-32.8\" X H-10.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "5 Star Energy Efficiency Inverter",
      "High Cooling Capacity 3500 WT",
      "Hyper Tropical Rotary Compressor",
      "100% Inner-Grooved Copper Heat Exchanger",
      "Anti-Corrosion Blue Fin Coating",
      "Coanda Airflow Technology",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/12CGAA/1.png",
    images: [
      "/lovable-uploads/o-general/12CGAA/1.png",
      "/lovable-uploads/o-general/12CGAA/2.png",
      "/lovable-uploads/o-general/12CGAA/3.png",
      "/lovable-uploads/o-general/12CGAA/4.png"
    ],
    description: "O GENERAL 1.0T Inverter 5 Star Split AC R32 Gas - ASGG12CGAB-B (CC 3500 WT) (IDU - W-32.8\" X H-10.6\") (MRP-56010) ₹50800.. 2026 Model with Coanda airflow and blue fin condenser."
  },
  {
    id: "o-general-split-1t-inv-3star-asgg12cpwa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "ASGG12CPWA-B",
    price: 41400,
    mrp: 44610,
    coolingCapacity: "3580 WT",
    indoorUnitDimensions: "W-32.8\" X H-10.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "3 Star Inverter High Performance",
      "Class-Leading Cooling Output 3580 WT",
      "100% Copper Condenser & Evaporator",
      "Blue Fin Anti-Corrosion Protection",
      "Compact IDU (W-32.8\" X H-10.6\")",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/ASGG12CPAB-B/1.webp",
    images: [
      "/lovable-uploads/o-general/ASGG12CPAB-B/1.webp",
      "/lovable-uploads/o-general/ASGG12CPAB-B/2.png",
      "/lovable-uploads/o-general/ASGG12CPAB-B/3.jpg"
    ],
    description: "O GENERAL 1.0T Inverter 3 Star Split AC R32 Gas - ASGG12CPWA-B (CC 3580 WT) (IDU - W-32.8\" X H-10.6\") (MRP-44610) ₹41400.. 2026 Model with high cooling output."
  },
  {
    id: "o-general-split-1t-inv-2star-asgg12cpab-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "2★",
    modelNumber: "ASGG12CPAB-B",
    price: 38500,
    mrp: 41810,
    coolingCapacity: "3520 WT",
    indoorUnitDimensions: "W-32.8\" X H-10.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "Inverter Rotary Compressor",
      "Cooling Capacity 3520 WT",
      "Compact Chassis (W-32.8\" X H-10.6\")",
      "100% Copper Heat Exchanger",
      "Blue Fin Condenser Protection",
      "R32 Refrigerant"
    ],
    image: "/lovable-uploads/o-general/12CPAB/2.webp",
    images: [
      "/lovable-uploads/o-general/12CPAB/2.webp",
      "/lovable-uploads/o-general/12CPAB/1.jpg",
      "/lovable-uploads/o-general/12CPAB/3.webp"
    ],
    description: "O GENERAL 1.0T Inverter 2 Star Split AC R32 Gas - ASGG12CPAB-B (CC 3520 WT) (IDU - W-32.8\" X H-10.6\") (MRP-41810) ₹38500.. 2026 Model."
  },
  {
    id: "o-general-split-114t-noninv-2star-asga14bmaa-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "1.14T",
    starRating: "2★",
    modelNumber: "ASGA14BMAA-B",
    price: 43600,
    mrp: 48000,
    coolingCapacity: "4000 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "Powerful 4000 WT Cooling Capacity",
      "Heavy Duty Non-Inverter Compressor",
      "Wide Chassis (W-39.4\" X H-11.6\") for High Airflow",
      "100% Copper Tubes with Blue Fin Coating",
      "Long-Distance Airflow Throw",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGA14BMAA-B/1.png",
    images: [
      "/lovable-uploads/o-general/ASGA14BMAA-B/1.png",
      "/lovable-uploads/o-general/ASGA14BMAA-B/2.webp",
      "/lovable-uploads/o-general/14BMAA/1.png",
      "/lovable-uploads/o-general/14BMAA/2.png"
    ],
    description: "O GENERAL 1.14T (Non Inverter) 2 Star Split AC R32 Gas - ASGA14BMAA-B (CC 4000 WT) (IDU - W-39.4\" X H-11.6\") (MRP-48000) ₹43600.. 2026 Model heavy-duty split AC."
  },
  {
    id: "o-general-split-109t-noninv-2star-hotcold-asga14nmwa-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "1.09T",
    starRating: "2★",
    modelNumber: "ASGA14NMWA-B",
    price: 46700,
    mrp: 51320,
    coolingCapacity: "3950 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hot & Cold",
          "All Season Climate Control"
    ],
    features: [
      "2026 Model Series",
      "Hot & Cold Dual All-Season Comfort",
      "3950 WT Real Cooling & Heating Power",
      "Heavy Duty Non-Inverter Compressor",
      "Wide Chassis (W-39.4\" X H-11.6\")",
      "100% Copper Condenser with Blue Fin Protection",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/14BMAA/1.png",
    images: [
      "/lovable-uploads/o-general/14BMAA/1.png",
      "/lovable-uploads/o-general/14BMAA/2.png",
      "/lovable-uploads/o-general/14BMAA/3.png",
      "/lovable-uploads/o-general/14BMAA/4.png"
    ],
    description: "O GENERAL 1.09T (Non Inverter) 2 Star Split AC Hot & Cold R32 Gas - ASGA14NMWA-B (CC 3950 WT) (IDU - W-39.4\" X H-11.6\") (MRP-51320) ₹46700.. 2026 Model all season."
  },
  {
    id: "o-general-split-15t-inv-5star-asgg18cgab",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "ASGG18CGAB",
    price: 63500,
    mrp: 70620,
    coolingCapacity: "5350 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "5 Star Highest Energy Efficiency",
      "Class-Leading 5350 WT Cooling Capacity",
      "Hyper Tropical Twin Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Heat Exchanger",
      "Blue Fin Condenser Anti-Rust Shield",
      "Coanda Airflow Technology",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/18CGTB/1.png",
    images: [
      "/lovable-uploads/o-general/18CGTB/1.png",
      "/lovable-uploads/o-general/18CGTB/2.png",
      "/lovable-uploads/o-general/18CGTB/3.png",
      "/lovable-uploads/o-general/18CGAA/1.jpg"
    ],
    description: "O GENERAL 1.5T Inverter 5 Star Split AC R32 Gas - ASGG18CGAB (CC 5350 WT) (IDU - W-38.6\" X H-11\") (MRP-70620) ₹63500.. 2026 Model flagship 5-star inverter."
  },
  {
    id: "o-general-split-15t-inv-5star-asgg18ceac-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "ASGG18CEAC-B",
    price: 66800,
    mrp: 77260,
    coolingCapacity: "5280 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hyper-Tropical Large IDU (45.3\" Width)",
          "55°C Extreme Ambient Cooling"
    ],
    features: [
      "2026 Model Series",
      "Extra-Large Heavy-Duty IDU (W-45.3\" X H-13.4\")",
      "5 Star Energy Efficiency Inverter",
      "5280 WT Powerful Cooling",
      "Hyper Tropical Extreme Heat Performance",
      "100% Copper Heat Exchanger with Blue Fin Coating",
      "R32 Refrigerant"
    ],
    image: "/lovable-uploads/o-general/18CETB/1.png",
    images: [
      "/lovable-uploads/o-general/18CETB/1.png",
      "/lovable-uploads/o-general/18CETB/2.png",
      "/lovable-uploads/o-general/18CETB/3.png",
      "/lovable-uploads/o-general/18CETB/4.png"
    ],
    description: "O GENERAL 1.5T Inverter 5 Star Split AC R32 Gas - ASGG18CEAC-B (CC 5280 WT) (IDU - W-45.3\" X H-13.4\") (MRP-77260) ₹66800.. 2026 Model hyper-tropical large chassis."
  },
  {
    id: "o-general-split-15t-inv-3star-asgg18cpwa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "ASGG18CPWA-B",
    price: 51900,
    mrp: 56540,
    coolingCapacity: "5300 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "High Cooling Power 5300 WT",
      "Inverter Energy Saving Technology",
      "100% Inner-Grooved Copper Pipes",
      "Blue Fin Condenser Protection",
      "Standard Medium Chassis (W-38.6\" X H-11\")",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/18CPAB/1.png",
    images: [
      "/lovable-uploads/o-general/18CPAB/1.png",
      "/lovable-uploads/o-general/18CPAB/2.png",
      "/lovable-uploads/o-general/18CPAB/3.png"
    ],
    description: "O GENERAL 1.5T Inverter 3 Star Split AC R32 Gas - ASGG18CPWA-B (CC 5300 WT) (IDU - W-38.6\" X H-11\") (MRP-56540) ₹51900.. 2026 Model."
  },
  {
    id: "o-general-split-15t-inv-3star-asgg18cnwa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "ASGG18CNWA-B",
    price: 49000,
    mrp: 53120,
    coolingCapacity: "5280 WT",
    indoorUnitDimensions: "W-32.8\" X H-10.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Compact IDU (32.8\" Width)",
          "Space Optimized 1.5T"
    ],
    features: [
      "2026 Model Series",
      "Ultra-Compact 1.5T IDU (W-32.8\" X H-10.6\")",
      "5280 WT Strong Cooling",
      "Energy Efficient 3 Star Inverter",
      "100% Copper Heat Exchanger",
      "Anti-Corrosion Blue Fin Coating",
      "R32 Refrigerant"
    ],
    image: "/lovable-uploads/o-general/18CNAA/1.png",
    images: [
      "/lovable-uploads/o-general/18CNAA/1.png",
      "/lovable-uploads/o-general/18CNAA/2.png",
      "/lovable-uploads/o-general/18CNAA/3.png"
    ],
    description: "O GENERAL 1.5T Inverter 3 Star Split AC R32 Gas - ASGG18CNWA-B (CC 5280 WT) (IDU - W-32.8\" X H-10.6\") (MRP-53120) ₹49000.. 2026 Model compact series."
  },
  {
    id: "o-general-split-15t-inv-2star-asgg18cpab-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "ASGG18CPAB-B",
    price: 47500,
    mrp: 52570,
    coolingCapacity: "5280 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "5280 WT Cooling Power",
      "Inverter Rotary Compressor",
      "Medium Chassis (W-38.6\" X H-11\")",
      "100% Copper Condenser",
      "Blue Fin Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/18CPAB/2.png",
    images: [
      "/lovable-uploads/o-general/18CPAB/2.png",
      "/lovable-uploads/o-general/18CPAB/1.png",
      "/lovable-uploads/o-general/18CPAB/3.png"
    ],
    description: "O GENERAL 1.5T Inverter 2 Star Split AC R32 Gas - ASGG18CPAB-B (CC 5280 WT) (IDU - W-38.6\" X H-11\") (MRP-52570) ₹47500.. 2026 Model."
  },
  {
    id: "o-general-split-15t-inv-2star-asgg18cnaa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "ASGG18CNAA-B",
    price: 44900,
    mrp: 49560,
    coolingCapacity: "5280 WT",
    indoorUnitDimensions: "W-32.8\" X H-10.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Compact IDU (32.8\" Width)"
    ],
    features: [
      "2026 Model Series",
      "Compact 1.5T Chassis (W-32.8\" X H-10.6\")",
      "5280 WT Cooling",
      "Inverter Technology",
      "100% Copper Tubes with Blue Fin Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/18CNAA/2.png",
    images: [
      "/lovable-uploads/o-general/18CNAA/2.png",
      "/lovable-uploads/o-general/18CNAA/1.png",
      "/lovable-uploads/o-general/18CNAA/3.png"
    ],
    description: "O GENERAL 1.5T Inverter 2 Star Split AC R32 Gas - ASGG18CNAA-B (CC 5280 WT) (IDU - W-32.8\" X H-10.6\") (MRP-49560) ₹44900.. 2026 Model compact series."
  },
  {
    id: "o-general-split-15t-noninv-2star-asga18bmaa-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "ASGA18BMAA-B",
    price: 54700,
    mrp: 60480,
    coolingCapacity: "5300 WT",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "Heavy-Duty Non-Inverter Compressor",
      "5300 WT High Cooling Output",
      "Large Chassis (W-43.3\" X H-13\")",
      "100% Copper Heat Exchanger",
      "Blue Fin Condenser Protection",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/18BMAA/1.jpg",
    images: [
      "/lovable-uploads/o-general/18BMAA/1.jpg",
      "/lovable-uploads/o-general/18BMAA/2.jpg",
      "/lovable-uploads/o-general/18BMAA/3.jpg"
    ],
    description: "O GENERAL 1.5T (Non Inverter) 2 Star Split AC R32 Gas - ASGA18BMAA-B (CC 5300 WT) (IDU - W-43.3\" X H-13\") (MRP-60480) ₹54700.. 2026 Model heavy-duty split AC."
  },
  {
    id: "o-general-split-15t-noninv-2star-asga18buta-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "ASGA18BUTA-B",
    price: 58000,
    mrp: 64430,
    coolingCapacity: "5300 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hyper-Tropical Large IDU (45.3\" Width)",
          "55°C Extreme Heat Ready"
    ],
    features: [
      "2026 Model Series",
      "Large Hyper-Tropical Chassis (W-45.3\" X H-13.4\")",
      "5300 WT Heavy-Duty Cooling",
      "Robust Non-Inverter Compressor",
      "100% Copper Condenser with Blue Fin Protection",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/18BUTA/1.png",
    images: [
      "/lovable-uploads/o-general/18BUTA/1.png",
      "/lovable-uploads/o-general/18BUTA/2.png",
      "/lovable-uploads/o-general/18BUTA/3.png"
    ],
    description: "O GENERAL 1.5T (Non Inverter) 2 Star Split AC R32 Gas - ASGA18BUTA-B (CC 5300 WT) (IDU - W-45.3\" X H-13.4\") (MRP-64430) ₹58000.. 2026 Model hyper-tropical."
  },
  {
    id: "o-general-split-15t-noninv-2star-hotcold-asga18nmwa-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "ASGA18NMWA-B",
    price: 57900,
    mrp: 64140,
    coolingCapacity: "5300 WT",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hot & Cold",
          "All Season Climate Control"
    ],
    features: [
      "2026 Model Series",
      "Hot & Cold Dual Mode (Cooling & Heating)",
      "5300 WT High Capacity",
      "Heavy-Duty Non-Inverter Compressor",
      "Chassis (W-43.3\" X H-13\")",
      "100% Copper Heat Exchanger with Blue Fin Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/18BMAA/2.jpg",
    images: [
      "/lovable-uploads/o-general/18BMAA/2.jpg",
      "/lovable-uploads/o-general/18BMAA/1.jpg",
      "/lovable-uploads/o-general/18BMAA/3.jpg"
    ],
    description: "O GENERAL 1.5T (Non Inverter) 2 Star Split AC Hot & Cold R32 Gas - ASGA18NMWA-B (CC 5300 WT) (IDU - W-43.3\" X H-13\") (MRP-64140) ₹57900.. 2026 Model all season."
  },
  {
    id: "o-general-split-15t-inv-5star-hotcold-asgg18kjta-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "ASGG18KJTA-B",
    price: 70200,
    mrp: 77320,
    coolingCapacity: "5280 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hot & Cold",
          "All Season Inverter",
          "5 Star Highest Efficiency"
    ],
    features: [
      "2026 Model Series",
      "5 Star Hot & Cold Inverter Technology",
      "5280 WT All-Weather Climate Control",
      "Hyper Tropical Twin Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser",
      "Blue Fin Protection Against Rust",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/ASGG18KJTA-B/1.webp",
    images: [
      "/lovable-uploads/o-general/ASGG18KJTA-B/1.webp",
      "/lovable-uploads/o-general/ASGG18KJTA-B/2.webp",
      "/lovable-uploads/o-general/ASGG18KJTA-B/3.jpg"
    ],
    description: "O GENERAL 1.5T Inverter 5 Star Split AC Hot & Cold R32 Gas - ASGG18KJTA-B (CC 5280 WT) (IDU - W-38.6\" X H-11\") (MRP-77320) ₹70200.. 2026 Model flagship all season."
  },
  {
    id: "o-general-split-182t-inv-3star-asgg22cnwa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "1.82T",
    starRating: "3★",
    modelNumber: "ASGG22CNWA-B",
    price: 59800,
    mrp: 65550,
    coolingCapacity: "6400 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "Optimized 1.82 Ton High Performance (6400 WT)",
      "Inverter Energy Saving Rotary Compressor",
      "Medium Chassis (W-38.6\" X H-11\")",
      "100% Copper Heat Exchanger",
      "Blue Fin Condenser Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/24CPAA/1.png",
    images: [
      "/lovable-uploads/o-general/24CPAA/1.png",
      "/lovable-uploads/o-general/24CPAA/2.png",
      "/lovable-uploads/o-general/24CPAA/3.png"
    ],
    description: "O GENERAL 1.82T Inverter 3 Star Split AC R32 Gas - ASGG22CNWA-B (CC 6400 WT) (IDU - W-38.6\" X H-11\") (MRP-65550) ₹59800.. 2026 Model."
  },
  {
    id: "o-general-split-2t-inv-4star-asgg24cgaa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "4★",
    modelNumber: "ASGG24CGAA-B",
    price: 75400,
    mrp: 84320,
    coolingCapacity: "7040 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "4 Star Energy Efficiency Inverter",
      "Massive 7040 WT Cooling Capacity",
      "Hyper Tropical Twin Rotary Compressor",
      "100% Inner-Grooved Copper Pipes",
      "Anti-Corrosion Blue Fin Coating",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/24GGAA/1.png",
    images: [
      "/lovable-uploads/o-general/24GGAA/1.png",
      "/lovable-uploads/o-general/24GGAA/2.png",
      "/lovable-uploads/o-general/24GGAA/3.png"
    ],
    description: "O GENERAL 2.0T Inverter 4 Star Split AC R32 Gas - ASGG24CGAA-B (CC 7040 WT) (IDU - W-38.6\" X H-11\") (MRP-84320) ₹75400.. 2026 Model."
  },
  {
    id: "o-general-split-2t-inv-5star-asgg24ceac-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "ASGG24CEAC-B",
    price: 83900,
    mrp: 97720,
    coolingCapacity: "7040 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hyper-Tropical Large IDU (45.3\" Width)",
          "5 Star Highest Efficiency 2.0T"
    ],
    features: [
      "2026 Model Series",
      "Top-Tier 5 Star Inverter Energy Rating",
      "7040 WT Massive Cooling Capacity",
      "Large Heavy-Duty Chassis (W-45.3\" X H-13.4\")",
      "Hyper Tropical Compressor Engineered for 55°C",
      "100% Copper Heat Exchanger with Blue Fin Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGG24CETA/1.webp",
    images: [
      "/lovable-uploads/o-general/ASGG24CETA/1.webp",
      "/lovable-uploads/o-general/ASGG24CETA/2.webp",
      "/lovable-uploads/o-general/24CETA/1.jpg"
    ],
    description: "O GENERAL 2.0T Inverter 5 Star Split AC R32 Gas - ASGG24CEAC-B (CC 7040 WT) (IDU - W-45.3\" X H-13.4\") (MRP-97720) ₹83900.. 2026 Model flagship large chassis split AC."
  },
  {
    id: "o-general-split-2t-inv-3star-asgg24cpwa-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "ASGG24CPWA-B",
    price: 64900,
    mrp: 71300,
    coolingCapacity: "7040 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "7040 WT High-Capacity Cooling",
      "Inverter Twin Rotary Compressor",
      "100% Inner-Grooved Copper Pipes",
      "Blue Fin Condenser Anti-Rust Treatment",
      "Standard Chassis (W-38.6\" X H-11\")",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGG24CPAB/1.webp",
    images: [
      "/lovable-uploads/o-general/ASGG24CPAB/1.webp",
      "/lovable-uploads/o-general/ASGG24CPAB/2.webp",
      "/lovable-uploads/o-general/24CPAB/1.png"
    ],
    description: "O GENERAL 2.0T Inverter 3 Star Split AC R32 Gas - ASGG24CPWA-B (CC 7040 WT) (IDU - W-38.6\" X H-11\") (MRP-71300) ₹64900.. 2026 Model."
  },
  {
    id: "o-general-split-2t-noninv-2star-asga24bmaa-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "2★",
    modelNumber: "ASGA24BMAA-B",
    price: 69400,
    mrp: 77810,
    coolingCapacity: "7050 WT",
    indoorUnitDimensions: "W-42.4\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    features: [
      "2026 Model Series",
      "Heavy-Duty Non-Inverter Commercial-Grade Compressor",
      "7050 WT Reliable Cooling Output",
      "Wide Chassis (W-42.4\" X H-12.8\") for High Air Volume",
      "100% Copper Heat Exchanger",
      "Blue Fin Condenser Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGA24BMAA/1.webp",
    images: [
      "/lovable-uploads/o-general/ASGA24BMAA/1.webp",
      "/lovable-uploads/o-general/ASGA24BMAA/2.webp",
      "/lovable-uploads/o-general/24BMAA/1.png"
    ],
    description: "O GENERAL 2.0T (Non Inverter) 2 Star Split AC R32 Gas - ASGA24BMAA-B (CC 7050 WT) (IDU - W-42.4\" X H-12.8\") (MRP-77810) ₹69400.. 2026 Model heavy-duty."
  },
  {
    id: "o-general-split-2t-noninv-2star-asga24buta-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "2★",
    modelNumber: "ASGA24BUTA-B",
    price: 72900,
    mrp: 81690,
    coolingCapacity: "7050 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hyper-Tropical Large IDU (45.3\" Width)",
          "55°C Extreme Heat Ready"
    ],
    features: [
      "2026 Model Series",
      "Large Heavy-Duty Chassis (W-45.3\" X H-13.4\")",
      "7050 WT High Air Volume Cooling",
      "Non-Inverter Hyper Tropical Compressor",
      "100% Copper Condenser with Blue Fin Protection",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGA24BUTA/1.webp",
    images: [
      "/lovable-uploads/o-general/ASGA24BUTA/1.webp",
      "/lovable-uploads/o-general/ASGA24BUTA/2.webp",
      "/lovable-uploads/o-general/24BUTA/1.png"
    ],
    description: "O GENERAL 2.0T (Non Inverter) 2 Star Split AC R32 Gas - ASGA24BUTA-B (CC 7050 WT) (IDU - W-45.3\" X H-13.4\") (MRP-81690) ₹72900.. 2026 Model hyper-tropical."
  },
  {
    id: "o-general-split-2t-noninv-2star-hotcold-asga24nmwa-b",
    type: "split",
    brand: "o-general",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "2★",
    modelNumber: "ASGA24NMWA-B",
    price: 73300,
    mrp: 81240,
    coolingCapacity: "7100 WT",
    indoorUnitDimensions: "W-42.4\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hot & Cold",
          "All Season Climate Control"
    ],
    features: [
      "2026 Model Series",
      "Hot & Cold Dual Mode (Heating & Cooling)",
      "7100 WT Powerful Climate Control",
      "Heavy-Duty Non-Inverter Compressor",
      "Wide Chassis (W-42.4\" X H-12.8\")",
      "100% Copper Heat Exchanger with Blue Fin Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGA24BMAA/2.webp",
    images: [
      "/lovable-uploads/o-general/ASGA24BMAA/2.webp",
      "/lovable-uploads/o-general/ASGA24BMAA/1.webp",
      "/lovable-uploads/o-general/24BMAA/2.png"
    ],
    description: "O GENERAL 2.0T (Non Inverter) 2 Star Split AC Hot & Cold R32 Gas - ASGA24NMWA-B (CC 7100 WT) (IDU - W-42.4\" X H-12.8\") (MRP-81240) ₹73300.. 2026 Model all season."
  },
  {
    id: "o-general-split-2t-inv-3star-hotcold-asgg24kjta-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "ASGG24KJTA-B",
    price: 84800,
    mrp: 93820,
    coolingCapacity: "7040 WT",
    indoorUnitDimensions: "W-38.6\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hot & Cold",
          "All Season Inverter"
    ],
    features: [
      "2026 Model Series",
      "Hot & Cold All-Season Inverter",
      "7040 WT High Heating & Cooling Capacity",
      "Twin Rotary Inverter Compressor",
      "100% Inner-Grooved Copper Condenser",
      "Blue Fin Anti-Corrosion Coating",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGG24KJTA/1.jpeg",
    images: [
      "/lovable-uploads/o-general/ASGG24KJTA/1.jpeg",
      "/lovable-uploads/o-general/ASGG24KJTA/2.jpeg",
      "/lovable-uploads/o-general/ASGG24KJTA/3.jpg"
    ],
    description: "O GENERAL 2.0T Inverter 3 Star Split AC Hot & Cold R32 Gas - ASGG24KJTA-B (CC 7040 WT) (IDU - W-38.6\" X H-11\") (MRP-93820) ₹84800.. 2026 Model all season inverter."
  },
  {
    id: "o-general-split-25t-inv-4star-asgg30ceac-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "2.5T",
    starRating: "4★",
    modelNumber: "ASGG30CEAC-B",
    price: 99800,
    mrp: 116760,
    coolingCapacity: "8800 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "1 Phase 220 Volt Line Required",
          "Massive 8800 WT Heavy Cooling",
          "Commercial Grade Large Split"
    ],
    features: [
      "2026 Model Series",
      "Massive 2.5 Ton Inverter Cooling (8800 WT)",
      "1 Phase 220 Volt Electrical Line Compatible",
      "Extra-Large Heavy-Duty IDU (W-45.3\" X H-13.4\")",
      "Hyper Tropical Extreme Heat Rotary Compressor",
      "100% Copper Heat Exchanger with Blue Fin Coating",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/30CEB/1.png",
    images: [
      "/lovable-uploads/o-general/30CEB/1.png",
      "/lovable-uploads/o-general/30CEB/2.png",
      "/lovable-uploads/o-general/30CEB/3.png",
      "/lovable-uploads/o-general/30CEB/4.png"
    ],
    description: "O GENERAL 2.5T Inverter 4 Star Split AC R32 Gas - ASGG30CEAC-B (CC 8800 WT) (1 Phase 220 volt line to be needed) (IDU - W-45.3\" X H-13.4\") (MRP-116760) = 99800.. 2026 Model."
  },
  {
    id: "o-general-split-25t-inv-3star-hotcold-asgg30kjta-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "2.5T",
    starRating: "3★",
    modelNumber: "ASGG30KJTA-B",
    price: 101500,
    mrp: 112750,
    coolingCapacity: "8210 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "Hot & Cold",
          "1 Phase 220 Volt Line Required",
          "Heavy All-Season 8210 WT Output"
    ],
    features: [
      "2026 Model Series",
      "Hot & Cold 2.5 Ton Inverter Climate Control",
      "8210 WT Robust Cooling & Heating Output",
      "1 Phase 220 Volt Line Needed",
      "Large Heavy-Duty Chassis (W-45.3\" X H-13.4\")",
      "100% Copper Condenser with Blue Fin Protection",
      "R32 Gas"
    ],
    image: "/lovable-uploads/o-general/ASGG24KJTA/1.jpeg",
    images: [
      "/lovable-uploads/o-general/ASGG24KJTA/1.jpeg",
      "/lovable-uploads/o-general/ASGG24KJTA/2.jpeg",
      "/lovable-uploads/o-general/30CEB/1.png"
    ],
    description: "O GENERAL 2.5T Inverter 3 Star Split AC Hot & Cold R32 Gas - ASGG30KJTA-B (CC 8210 WT) (1 Phase 220 volt line to be needed) (IDU - W-45.3\" X H-13.4\") (MRP-112750) = 101500.. 2026 Model."
  },
  {
    id: "o-general-split-3t-inv-5star-asgg36ceac-b",
    type: "split",
    brand: "o-general",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "5★",
    modelNumber: "ASGG36CEAC-B",
    price: 117000,
    mrp: 137360,
    coolingCapacity: "10560 WT",
    indoorUnitDimensions: "W-45.3\" X H-13.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5972c0f6-3ead-444a-9f25-8b93a68140e9",
    specialFeatures: [
          "1 Phase 220 Volt Line Required",
          "Supreme 10560 WT Commercial Power",
          "Massive 3 Ton Inverter Split"
    ],
    features: [
      "2026 Model Series",
      "Giant 3.0 Ton Inverter Cooling Capacity (10560 WT)",
      "1 Phase 220 Volt Line Supported",
      "Top 5 Star Heavy Inverter Efficiency",
      "Extra-Large Heavy-Duty IDU (W-45.3\" X H-13.4\")",
      "Hyper Tropical Rotary Compressor",
      "100% Inner-Grooved Copper Heat Exchanger with Blue Fin Coating",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/o-general/36CEB/1.png",
    images: [
      "/lovable-uploads/o-general/36CEB/1.png",
      "/lovable-uploads/o-general/36CEB/2.png",
      "/lovable-uploads/o-general/36CEB/3.png",
      "/lovable-uploads/o-general/36CEB/4.png"
    ],
    description: "O GENERAL 3.0T Inverter 5 Star Split AC R32 Gas - ASGG36CEAC-B (CC 10560 WT) (1 Phase 220 volt line to be needed) (IDU - W-45.3\" X H-13.4\") (MRP-137360) = 117000.. 2026 Model."
  },
  {
    id: "daikin-4-0t-inv-5star-cassette-fcmf140arv169-rzmf140brv16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "5★",
    modelNumber: "FCMF140ARV169 - RZMF140BRV16",
    price: 156900,
    mrp: 187140,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF140ARV169/1.png",
    images: [
      "/lovable-uploads/daikin/FCMF140ARV169/1.png",
      "/lovable-uploads/daikin/FCMF140ARV169/2.webp"
    ],
    description: "DAIKIN 4.0T INVERTER 5 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-4-0t-inv-5star-cassette-fcmf140arv169-rzmf140bry16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "5★",
    modelNumber: "FCMF140ARV169 - RZMF140BRY16",
    price: 161100,
    mrp: 192140,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF140ARV169/1.png",
    images: [
      "/lovable-uploads/daikin/FCMF140ARV169/1.png"
    ],
    description: "DAIKIN 4.0T INVERTER 5 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-4-0t-inv-4star-cassette-fcvf140arv169-rzvf140brv16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "4★",
    modelNumber: "FCVF140ARV169 - RZVF140BRV16",
    price: 147400,
    mrp: 174140,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVF140ARV169/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVF140ARV169/1.jpg",
      "/lovable-uploads/daikin/FCVF140ARV169/2.png",
      "/lovable-uploads/daikin/FCVF140ARV169/3.png"
    ],
    description: "DAIKIN 4.0T INVERTER 4 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-4-0t-inv-4star-cassette-fcvf140arv16-rzvf140bry16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "4★",
    modelNumber: "FCVF140ARV16 - RZVF140BRY16",
    price: 151200,
    mrp: 178540,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVF140ARV169/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVF140ARV169/1.jpg",
      "/lovable-uploads/daikin/FCVF140ARV169/2.png",
      "/lovable-uploads/daikin/FCVF140ARV169/3.png"
    ],
    description: "DAIKIN 4.0T INVERTER 4 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-4-0t-inv-3star-cassette-fcvfq140av16-rzvfq14ay16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "3★",
    modelNumber: "FCVFQ140AV16 - RZVFQ14AY16",
    price: 141800,
    mrp: 167640,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/cassette-air-conditioner/fcvfq-series-cooling-only/5.3/fcvfq-series-cooling-only",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ140AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVFQ140AV16/1.jpg",
      "/lovable-uploads/daikin/FCVFQ140AV16/2.jpg",
      "/lovable-uploads/daikin/FCVFQ140AV16/3.jpg"
    ],
    description: "DAIKIN 4.0T INVERTER 3 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-4-0t-inv-3star-cassette-fcfq140av16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "4.0T",
    starRating: "3★",
    modelNumber: "FCFQ140AV16 (KATAI ALUMINIUM)",
    price: 129300,
    mrp: 156940,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe",
      "KATAI ALUMINIUM",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ140AV16/4.jpg",
    images: [
      "/lovable-uploads/daikin/FCVFQ140AV16/4.jpg",
      "/lovable-uploads/daikin/FCVFQ140AV16/5.jpg",
      "/lovable-uploads/daikin/FCVFQ140AV16/6.webp"
    ],
    description: "DAIKIN 4.0T INVERTER 3 STAR CASSETTE AC R32 GAS (KATAI ALUMINIUM)"
  },
  {
    id: "daikin-4-0t-noninv-0star-cassette-fcqf48arv16-rgvf48bsy16",
    type: "cassette",
    brand: "daikin",
    inverter: "non-inverter",
    tonnage: "4.0T",
    starRating: "0★",
    modelNumber: "FCQF48ARV16- RGVF48BSY16",
    price: 130100,
    mrp: 154800,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.3\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2.3\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/cassette-air-conditioner/fcqf-series/7.03/fcqf-series",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCQF48ARV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FCQF48ARV16/1.webp",
      "/lovable-uploads/daikin/FCQF48ARV16/2.jpg"
    ],
    description: "DAIKIN 4.0T NON-INVERTER 0 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-0t-inv-5star-cassette-fcmf100arv169-rzmf100brv16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "5★",
    modelNumber: "FCMF100ARV169 - RZMF100BRV16",
    price: 136940,
    mrp: 163440,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF100ARV169/1.jpeg",
    images: [
      "/lovable-uploads/daikin/FCMF100ARV169/1.jpeg",
      "/lovable-uploads/daikin/FCMF100ARV169/2.jpeg"
    ],
    description: "DAIKIN 3.0T INVERTER 5 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-0t-inv-4star-cassette-fcvf100arv169-rzvf100brv16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "4★",
    modelNumber: "FCVF100ARV169 - RZVF100BRV16",
    price: 129200,
    mrp: 152540,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF100ARV169/1.jpeg",
    images: [
      "/lovable-uploads/daikin/FCMF100ARV169/1.jpeg",
      "/lovable-uploads/daikin/FCMF100ARV169/2.jpeg"
    ],
    description: "DAIKIN 3.0T INVERTER 4 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-0t-inv-3star-cassette-fcvfq100av16-rzvfq100av16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "3★",
    modelNumber: "FCVFQ100AV16 - RZVFQ100AV16",
    price: 115800,
    mrp: 136940,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/cassette-air-conditioner/fcvfq-series-cooling-only/5.3/fcvfq-series-cooling-only",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ100AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVFQ100AV16/1.jpg",
      "/lovable-uploads/daikin/FCVFQ100AV16/2.png",
      "/lovable-uploads/daikin/FCVFQ100AV16/3.jpg"
    ],
    description: "DAIKIN 3.0T INVERTER 3 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-0t-inv-3star-cassette-fcfq100av16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "3★",
    modelNumber: "FCFQ100AV16 (KATAI ALUMINIUM)",
    price: 106500,
    mrp: 129640,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe",
      "KATAI ALUMINIUM",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ100AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVFQ100AV16/1.jpg",
      "/lovable-uploads/daikin/FCVFQ100AV16/2.png",
      "/lovable-uploads/daikin/FCVFQ100AV16/3.jpg"
    ],
    description: "DAIKIN 3.0T INVERTER 3 STAR CASSETTE AC R32 GAS (KATAI ALUMINIUM)"
  },
  {
    id: "daikin-3-6t-inv-5star-cassette-fcmf125arv169-rzmf125brv16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.6T",
    starRating: "5★",
    modelNumber: "FCMF125ARV169 - RZMF125BRV16",
    price: 154200,
    mrp: 183940,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF125ARV169/1.png",
    images: [
      "/lovable-uploads/daikin/FCMF125ARV169/1.png",
      "/lovable-uploads/daikin/FCMF125ARV169/2.webp"
    ],
    description: "DAIKIN 3.6T INVERTER 5 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-6t-inv-5star-cassette-fcmf125arv16-rzmf125bry16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.6T",
    starRating: "5★",
    modelNumber: "FCMF125ARV16 - RZMF125BRY16",
    price: 158300,
    mrp: 188740,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCMF125ARV169/1.png",
    images: [
      "/lovable-uploads/daikin/FCMF125ARV169/1.png",
      "/lovable-uploads/daikin/FCMF125ARV169/2.webp"
    ],
    description: "DAIKIN 3.6T INVERTER 5 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-6t-inv-4star-cassette-fcvf125arv169-rzvf125brv16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.6T",
    starRating: "4★",
    modelNumber: "FCVF125ARV169 - RZVF125BRV16",
    price: 144200,
    mrp: 171340,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "1 Phase 220 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVF125ARV169/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVF125ARV169/1.jpg",
      "/lovable-uploads/daikin/FCVF125ARV169/2.png"
    ],
    description: "DAIKIN 3.6T INVERTER 4 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-6t-inv-4star-cassette-fcvf125arv16-rzvf125bry16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.6T",
    starRating: "4★",
    modelNumber: "FCVF125ARV16 - RZVF125BRY16",
    price: 148000,
    mrp: 175740,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVF125ARV169/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVF125ARV169/1.jpg",
      "/lovable-uploads/daikin/FCVF125ARV169/2.png"
    ],
    description: "DAIKIN 3.6T INVERTER 4 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-6t-inv-3star-cassette-fcvfq125av16-rzvfq125ay16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.6T",
    starRating: "3★",
    modelNumber: "FCVFQ125AV16 - RZVFQ125AY16",
    price: 139600,
    mrp: 164840,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/cassette-air-conditioner/fcvfq-series-cooling-only/5.3/fcvfq-series-cooling-only",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe 5838",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVFQ125AV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FCVFQ125AV16/1.webp",
      "/lovable-uploads/daikin/FCVFQ125AV16/2.jpg",
      "/lovable-uploads/daikin/FCVFQ125AV16/3.webp"
    ],
    description: "DAIKIN 3.6T INVERTER 3 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-3-6t-inv-3star-cassette-fcfq125av16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "3.6T",
    starRating: "3★",
    modelNumber: "FCFQ125AV16 (KATAI ALUMINIUM)",
    price: 127000,
    mrp: 154140,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe",
      "KATAI ALUMINIUM",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCFQ125AV16/1.png",
    images: [
      "/lovable-uploads/daikin/FCFQ125AV16/1.png"
    ],
    description: "DAIKIN 3.6T INVERTER 3 STAR CASSETTE AC R32 GAS (KATAI ALUMINIUM)"
  },
  {
    id: "daikin-2-6t-inv-3star-cassette-fcfq90av16",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.6T",
    starRating: "3★",
    modelNumber: "FCFQ90AV16 (KATAI ALUMINIUM)",
    price: 101600,
    mrp: 123840,
    indoorUnitDimensions: "W-33\" x 33\" X H-11.7\"",
    outdoorUnitDimensions: "GRILL- W-37.4\" x 37.4\" X 2\"",
    gasType: "R32",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe",
      "KATAI ALUMINIUM",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCFQ125AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCFQ125AV16/1.jpg",
      "/lovable-uploads/daikin/FCFQ125AV16/2.jpg",
      "/lovable-uploads/daikin/FCFQ125AV16/3.webp"
    ],
    description: "DAIKIN 2.6T INVERTER 3 STAR CASSETTE AC R32 GAS (KATAI ALUMINIUM)"
  },
  {
    id: "voltas-3-0t-inv-3star-cassette-cas-363v-cz2mm",
    type: "cassette",
    brand: "voltas",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "3★",
    modelNumber: "CAS 363V CZ2MM",
    price: 110400,
    mrp: 135000,
    indoorUnitDimensions: "W-33\" x 33\" X H-9.6\"",
    outdoorUnitDimensions: "GRILL-W-37.8\" x 37.8\" X H-1.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:118c86c1-c5ab-461a-9e07-4c08135e31a4",
    features: [
      "3 Phase 440 volt line needed",
      "Wireless Remote",
      "Only product without pipe"
    ],
    image: "/lovable-uploads/voltas/CAS-363V-CZ2MM/1.jpeg",
    images: [
      "/lovable-uploads/voltas/CAS-363V-CZ2MM/1.jpeg",
      "/lovable-uploads/voltas/CAS-363V-CZ2MM/2.png",
      "/lovable-uploads/voltas/CAS-363V-CZ2MM/3.jpg"
    ],
    description: "VOLTAS 3.0T INVERTER 3 STAR CASSETTE AC R32 GAS"
  },
  {
    id: "daikin-split-1-0t-inv-5star-ftku35xv16vaa",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKU35XV16VAA",
    price: 40500,
    mrp: 53900,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/standard-series/FTKU35XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTKU35UV16W/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTKU35UV16W/1.jpg",
      "/lovable-uploads/daikin/FTKU35UV16W/2.jpg"
    ],
    description: "Daikin 1.0T Inverter 5 Star Split AC R32 Gas - FTKU35XV16VAA. MRP 53900, 40500/-"
  },
  {
    id: "daikin-split-1-0t-inv-5star-ftkm35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKM35XV16",
    price: 41500,
    mrp: 55900,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-35.1\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/premium-series/FKTM35XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM35UV16W/1.png",
    images: [
      "/lovable-uploads/daikin/FTKM35UV16W/1.png",
      "/lovable-uploads/daikin/FTKM35UV16W/2.jpg"
    ],
    description: "Daikin 1.0T Inverter 5 Star Split AC R32 Gas - FTKM35XV16. MRP 55900, 41500/-"
  },
  {
    id: "daikin-split-1-0t-inv-5star-ftkr35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKR35XV16",
    price: 42900,
    mrp: 58500,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-35.1\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "Wi-Fi",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM35UV16W/1.png",
    images: [
      "/lovable-uploads/daikin/FTKM35UV16W/1.png",
      "/lovable-uploads/daikin/FTKM35UV16W/2.jpg"
    ],
    description: "Daikin 1.0T Inverter 5 Star Split AC R32 Gas - FTKR35XV16. MRP 58500, 42900/-"
  },
  {
    id: "daikin-split-1-0t-inv-5star-jtkj35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "JTKJ35XV16",
    price: 45900,
    mrp: 62400,
    coolingCapacity: "3500",
    indoorUnitDimensions: "W-35.1\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    specialFeatures: [
          "Streamer Discharge"
    ],
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "Streamer Discharge",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/2.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/3.webp"
    ],
    description: "Daikin 1.0T Inverter 5 Star Split AC R32 Gas - JTKJ35XV16. MRP 62400, 45900/-"
  },
  {
    id: "daikin-split-1-0t-inv-5star-ftkf35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKF35XV16",
    price: 49200,
    mrp: 66900,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-41.7\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKU50UV16/1.png",
    images: [
      "/lovable-uploads/daikin/FTKU50UV16/1.png",
      "/lovable-uploads/daikin/FTKU50UV16/2.webp",
      "/lovable-uploads/daikin/FTKU50UV16/3.jpg",
      "/lovable-uploads/daikin/FTKU50UV16/4.jpg"
    ],
    description: "Daikin 1.0T Inverter 5 Star Split AC R32 Gas - FTKF35XV16. MRP 66900, 49200/-"
  },
  {
    id: "daikin-split-1-2t-inv-5star-ftku42xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.2T",
    starRating: "5★",
    modelNumber: "FTKU42XV16",
    price: 42100,
    mrp: 59000,
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTKU50UV16/1.png",
    images: [
      "/lovable-uploads/daikin/FTKU50UV16/1.png",
      "/lovable-uploads/daikin/FTKU50UV16/2.webp",
      "/lovable-uploads/daikin/FTKU50UV16/3.jpg",
      "/lovable-uploads/daikin/FTKU50UV16/4.jpg"
    ],
    description: "Daikin 1.2T Inverter 5 Star Split AC R32 Gas - FTKU42XV16. MRP 59000, 42100/-"
  },
  {
    id: "daikin-split-1-0t-inv-3star-ftkl35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "FTKL35XV16",
    price: 35200,
    mrp: 48500,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/premium-series/FTKL35XV",
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/1.webp",
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/3.jpg"
    ],
    description: "Daikin 1.0T Inverter 3 Star Split AC R32 Gas - FTKL35XV16. MRP 48500, 35200/-"
  },
  {
    id: "daikin-split-1-0t-inv-3star-ftkn35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "FTKN35XV16",
    price: 37100,
    mrp: 51100,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/1.webp",
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/3.jpg"
    ],
    description: "Daikin 1.0T Inverter 3 Star Split AC R32 Gas - FTKN35XV16. MRP 51100, 37100/-"
  },
  {
    id: "daikin-split-1-0t-inv-3star-hot-cold-ftht35xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "FTHT35XV16",
    price: 37600,
    mrp: 51500,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    specialFeatures: [
          "Hot & Cold"
    ],
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "Hot & Cold",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
      "/lovable-uploads/daikin/FTHT35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTHT35UV16W/3.webp"
    ],
    description: "Daikin 1.0T Inverter 3 Star Hot & Cold Split AC R32 Gas - FTHT35XV16. MRP 51500, 37600/-"
  },
  {
    id: "daikin-split-1-5t-inv-5star-ftku50xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FTKU50XV16",
    price: 47500,
    mrp: 65800,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/standard-series/FTKU50XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTKU50UV16/1.png",
    images: [
      "/lovable-uploads/daikin/FTKU50UV16/1.png",
      "/lovable-uploads/daikin/FTKU50UV16/2.webp",
      "/lovable-uploads/daikin/FTKU50UV16/3.jpg",
      "/lovable-uploads/daikin/FTKU50UV16/4.jpg"
    ],
    description: "Daikin 1.5T Inverter 5 Star Split AC R32 Gas - FTKU50XV16. MRP 65800, 47500/-"
  },
  {
    id: "daikin-split-1-5t-inv-5star-ftkm50xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FTKM50XV16",
    price: 51100,
    mrp: 68200,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/premium-series/FKTM50XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "Daikin 1.5T Inverter 5 Star Split AC R32 Gas - FTKM50XV16. MRP 68200, 51100/-"
  },
  {
    id: "daikin-split-1-5t-inv-5star-ftkr50xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FTKR50XV16",
    price: 52300,
    mrp: 71000,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "Wi-Fi",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "Daikin 1.5T Inverter 5 Star Split AC R32 Gas - FTKR50XV16. MRP 71000, 52300/-"
  },
  {
    id: "daikin-split-1-5t-inv-5star-ftkm53xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "FTKM53XV16",
    price: 54000,
    mrp: 71600,
    coolingCapacity: "5280",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/premium-series/FKTM53XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "Daikin 1.5T Inverter 5 Star Split AC R32 Gas - FTKM53XV16. MRP 71600, 54000/-"
  },
  {
    id: "daikin-split-1-8t-inv-5star-ftkm60xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "FTKM60XV16",
    price: 67000,
    mrp: 91300,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/premium-series/FKTM60XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "Daikin 1.8T Inverter 5 Star Split AC R32 Gas - FTKM60XV16. MRP 91300, 67000/-"
  },
  {
    id: "daikin-split-1-8t-inv-5star-ftkr60xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "FTKR60XV16",
    price: 71200,
    mrp: 94200,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/wifi-series/FTKR60XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "Wi-Fi",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "Daikin 1.8T Inverter 5 Star Split AC R32 Gas - FTKR60XV16. MRP 94200, 71200/-"
  },
  {
    id: "daikin-split-1-8t-inv-5star-jtkj60xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "JTKJ60XV16",
    price: 73400,
    mrp: 96300,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-41.9\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/waizu-Series/JTKJ60XV",
    specialFeatures: [
          "Streamer Discharge"
    ],
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "Streamer Discharge",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/2.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/3.webp"
    ],
    description: "Daikin 1.8T Inverter 5 Star Split AC R32 Gas - JTKJ60XV16. MRP 96300, 73400/-"
  },
  {
    id: "daikin-split-1-8t-inv-5star-ftkf60xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "FTKF60XV16",
    price: 86900,
    mrp: 110700,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-48\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/highest-iseer-series/FTKF60XV",
    features: [
      "Inverter",
      "5 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM60UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKM60UV16/1.webp",
      "/lovable-uploads/daikin/FTKM60UV16/2.jpg",
      "/lovable-uploads/daikin/FTKM60UV16/3.jpg"
    ],
    description: "Daikin 1.8T Inverter 5 Star Split AC R32 Gas - FTKF60XV16. MRP 110700, 86900/-"
  },
  {
    id: "daikin-split-2-02t-inv-3star-ftkl71xv16t",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.02T",
    starRating: "3★",
    modelNumber: "FTKL71XV16T",
    price: 61900,
    mrp: 82500,
    coolingCapacity: "7000",
    indoorUnitDimensions: "W-41.7\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL71UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKL71UV16/1.webp",
      "/lovable-uploads/daikin/FTKL71UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/3.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/4.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/5.jpg"
    ],
    description: "Daikin 2.02T Inverter 3 Star Split AC R32 Gas - FTKL71XV16T. MRP 82500, 61900/-"
  },
  {
    id: "daikin-split-1-8t-inv-3star-hot-cold-ftht60xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "FTHT60XV16",
    price: 54400,
    mrp: 72200,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-34.8\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    specialFeatures: [
          "Hot & Cold"
    ],
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "Hot & Cold",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
      "/lovable-uploads/daikin/FTHT35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTHT35UV16W/3.webp"
    ],
    description: "Daikin 1.8T Inverter 3 Star Hot & Cold Split AC R32 Gas - FTHT60XV16. MRP 72200, 54400/-"
  },
  {
    id: "daikin-split-2-02t-inv-3star-hot-cold-ftht71xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.02T",
    starRating: "3★",
    modelNumber: "FTHT71XV16",
    price: 64900,
    mrp: 86600,
    coolingCapacity: "7030",
    indoorUnitDimensions: "W-41.7\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d953f90f-65fd-4e28-9ac3-9bd15e5a24e7",
    specialFeatures: [
          "Hot & Cold"
    ],
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "Hot & Cold",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL71UV16/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKL71UV16/1.webp",
      "/lovable-uploads/daikin/FTKL71UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/3.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/4.jpg",
      "/lovable-uploads/daikin/FTKL71UV16/5.jpg"
    ],
    description: "Daikin 2.02T Inverter 3 Star Hot & Cold Split AC R32 Gas - FTHT71XV16. MRP 86600, 64900/-"
  },
  {
    id: "daikin-split-2-6t-inv-3star-ftkl90xv16",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.6T",
    starRating: "3★",
    modelNumber: "FTKL90XV16",
    price: 86700,
    mrp: 121000,
    coolingCapacity: "9150",
    indoorUnitDimensions: "W-48\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://daikinindia.com/product-category/splitac/premium-series/FTKL90XV",
    features: [
      "Inverter",
      "3 Star",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL90UV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTKL90UV16/1.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/2.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/3.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/4.jpg",
      "/lovable-uploads/daikin/FTKL90UV16/5.jpg"
    ],
    description: "Daikin 2.6T Inverter 3 Star Split AC R32 Gas - FTKL90XV16. MRP 121000, 86700/-"
  },
  {
    id: "daikin-split-1t-inv-5star-ftku35uv16w",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKU35UV16W",
    price: 38600,
    mrp: 55500,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/ftku/3.52/ftku35",
    features: [
      "Digital Inverter Technology",
      "Energy efficient",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FTKU35UV16W/1.jpg",
    images: [
      "/lovable-uploads/daikin/FTKU35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTKU35UV16W/1.jpg"
    ],
    description: "DAIKIN 1.0T INVERTER 5 STAR SPLIT AC R32 GAS"
  },
  {
    id: "daikin-split-1t-inv-5star-ftkm35uv16w",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "FTKM35UV16W",
    price: 55500,
    mrp: 55500,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkm/3.5/ftkm",
    features: [
      "Digital Inverter Technology",
      "Energy efficient",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKM35UV16W/1.png",
    images: [
      "/lovable-uploads/daikin/FTKM35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTKM35UV16W/1.png"
    ],
    description: "DAIKIN 1.0T INVERTER 5 STAR SPLIT AC R32 GAS"
  },
  {
    id: "daikin-split-1t-inv-5star-jtkj35uv16w",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "JTKJ35UV16W",
    price: 60900,
    mrp: 60900,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/jtkj/3.5/jtkj35u",
    specialFeatures: [
          "Streamer Discharge"
    ],
    features: [
      "Digital Inverter Technology",
      "Streamer Discharge",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/2.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/3.webp"
    ],
    description: "DAIKIN 1.0T INVERTER 5 STAR SPLIT AC R32 GAS STREAMER DISCHARGE"
  },
  {
    id: "daikin-split-1-5t-inv-5star-jtkj50uv16u",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "JTKJ50UV16U",
    price: 51600,
    mrp: 73800,
    coolingCapacity: "5280",
    indoorUnitDimensions: " W-34.8\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/jtkj/5.0/jtkj-1",
    specialFeatures: [
          "Streamer Discharge"
    ],
    features: [
      "Digital Inverter Technology",
      "Streamer Discharge",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Streamer Discharge Technology",
      "Intelligent Eye",
      "Dew Clean Technology",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/JTKJ35UV16W/1.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/2.webp",
      "/lovable-uploads/daikin/JTKJ35UV16W/3.webp"
    ],
    description: "DAIKIN 1.5T INVERTER 5 STAR SPLIT AC R32 GAS STREAMER DISCHARGE"
  },
  {
    id: "daikin-split-1t-inv-3star-ftkl35uv16w-rlg35uv16w",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "FTKL35UV16W-RLG35UV16W",
    price: 35000,
    mrp: 46000,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/ftkl/3.5/ftkl",
    features: [
      "Digital Inverter Technology",
      "Energy efficient",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/1.webp",
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTKL35UV16W-RLG35UV16W/3.jpg"
    ],
    description: "DAIKIN 1.0T INVERTER 3 STAR SPLIT AC R32 GAS"
  },
  {
    id: "daikin-split-1t-inv-3star-atkl35uv16w",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "ATKL35UV16W",
    price: 35000,
    mrp: 48200,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-32.3\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-ac-residential/atkl/3.5/atkl",
    features: [
      "Digital Inverter Technology",
      "Energy efficient",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/ATKL35UV16W/1.jpg",
    images: [
      "/lovable-uploads/daikin/ATKL35UV16W/1.jpg",
      "/lovable-uploads/daikin/ATKL35UV16W/2.jpg",
      "/lovable-uploads/daikin/ATKL35UV16W/3.webp"
    ],
    description: "DAIKIN 1.0T INVERTER 3 STAR SPLIT AC R32 GAS"
  },
  {
    id: "daikin-split-1t-inv-3star-hot-cold-ftht35uv16w",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "FTHT35UV16W",
    price: 37200,
    mrp: 50700,
    coolingCapacity: "3520",
    indoorUnitDimensions: "W-31.5\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/ftht/3.5/ftht35u",
    specialFeatures: [
          "Hot & Cold"
    ],
    features: [
      "Digital Inverter Technology",
      "Hot & Cold",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
      "/lovable-uploads/daikin/FTHT35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTHT35UV16W/3.webp"
    ],
    description: "DAIKIN 1.0T INVERTER 3 STAR SPLIT AC HOT & COLD R32 GAS"
  },
  {
    id: "daikin-cassette-1-5t-inv-3star-fcvfq50",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "FCVFQ50AV16",
    price: 73900,
    mrp: 103940,
    indoorUnitDimensions: "W-33\" x 33\" X H-10\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "4-Way Cassette",
      "Inverter",
      "Energy efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCFQ125AV16/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCFQ125AV16/1.jpg"
    ],
    description: "DAIKIN 1.5T INV 3★ FCVFQ50AV16 4-Way Cassette AC"
  },
  {
    id: "daikin-split-1-5t-inv-3star-hot-cold-ftht50uv16v",
    type: "split",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "FTHT50UV16V",
    price: 44140,
    mrp: 61300,
    coolingCapacity: "5000",
    indoorUnitDimensions: "W-34.8\" X H-11.7\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/split-hi-wall-air-conditioner/ftht/3.5/ftht35u",
    specialFeatures: [
          "Hot & Cold"
    ],
    features: [
      "Digital Inverter Technology",
      "Hot & Cold",
      "R32 Gas",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside",
      "Dew Clean Technology",
      "Coanda Airflow",
      "Triple Display"
    ],
    image: "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
    images: [
      "/lovable-uploads/daikin/FTHT35UV16W/1.webp",
      "/lovable-uploads/daikin/FTHT35UV16W/2.jpg",
      "/lovable-uploads/daikin/FTHT35UV16W/3.webp"
    ],
    description: "DAIKIN 1.5T INVERTER 3 STAR SPLIT AC HOT & COLD R32 GAS"
  },
  {
    id: "daikin-cassette-2-0t-inv-5star-fcmf71",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "FCMF71",
    price: 95800,
    mrp: 114640,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-33\" x 33\" X H-10\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:04fbbbfd-dc46-4ebe-87a6-0c27d214efc9",
    features: [
      "4-Way Cassette",
      "Inverter",
      "Energy efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVF125ARV169/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVF125ARV169/1.jpg"
    ],
    description: "DAIKIN 2.0T INV 5★ FCMF71 4-Way Cassette AC"
  },
  {
    id: "daikin-cassette-2-0t-inv-3star-fcvfq71",
    type: "cassette",
    brand: "daikin",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "FCVFQ71",
    price: 82000,
    mrp: 95340,
    coolingCapacity: "6000",
    indoorUnitDimensions: "W-33\" x 33\" X H-10\"",
    gasType: "R32",
    productUrl: "https://www.daikinindia.com/products-services/cassette-air-conditioner/fcvfq-series-cooling-only/5.3/fcvfq-series-cooling-only",
    features: [
      "4-Way Cassette",
      "Inverter",
      "Energy efficient",
      "PM 2.5 Filter",
      "Econo Mode",
      "Stabilizer Inside"
    ],
    image: "/lovable-uploads/daikin/FCVF140ARV169/1.jpg",
    images: [
      "/lovable-uploads/daikin/FCVF140ARV169/1.jpg"
    ],
    description: "DAIKIN 2.0T INV 3★ FCVFQ71 4-Way Cassette AC"
  },
  {
    id: "mitsubishi-heavy-split-1t-inv-3star-srk13yamda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "SRK13YAMDA-W",
    price: 44300,
    mrp: 48000,
    coolingCapacity: "3450 WT",
    indoorUnitDimensions: "W-32\" X H-12\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Mitsubishi Heavy India Edition",
      "Inverter 3 Star Energy Efficiency",
      "Cooling Capacity 3450 WT",
      "100% Copper Condenser & Rapid Jet Airflow",
      "Eco-Friendly R32 Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YYM/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YYM/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YYM/2.webp"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - SRK13YAMDA-W"
  },
  {
    id: "mitsubishi-heavy-split-1t-inv-3star-srk13yym-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "SRK13YYM-W6",
    price: 47800,
    mrp: 52000,
    coolingCapacity: "3525 WT",
    indoorUnitDimensions: "W-32\" X H-10\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:1ea47c0a-b64f-42ae-98e0-b9dd468cfa6a",
    features: [
      "Mitsubishi Heavy Imported Japanese Series",
      "High Efficiency Inverter Compressor",
      "Cooling Capacity 3525 WT",
      "Compact IDU Design (H-10\")",
      "Long Reach Jet Air Scroll Technology"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YYM/3.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YYM/3.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YYM/4.webp"
    ],
    description: "MITSUBISHI HEAVY (IMPORTED) 1.0T INVERTER 3 STAR SPLIT AC - SRK13YYM-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-1t-noninv-2star-srk13crs-s6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.1T",
    starRating: "2★",
    modelNumber: "SRK13CRS-S6",
    price: 49100,
    mrp: 53500,
    coolingCapacity: "3600 WT",
    indoorUnitDimensions: "W-31.1\" X H-10.6\"",
    gasType: "R410A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "Mitsubishi Heavy Imported Heavy Duty Non-Inverter",
      "Cooling Capacity 3600 WT",
      "High Ambient Cooling Up to 52°C",
      "Heavy Gauge Copper Tubing",
      "Anti-Bacterial Enzyme Filter"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13CRS/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13CRS/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13CRS/2.webp"
    ],
    description: "MITSUBISHI HEAVY (IMPORTED) 1.1T (NON INVERTER) 2 STAR SPLIT AC R410A GAS - SRK13CRS-S6"
  },
  {
    id: "mitsubishi-heavy-split-1-2t-noninv-2star-srk15capda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.2T",
    starRating: "2★",
    modelNumber: "SRK15CAPDA-W",
    price: 47800,
    mrp: 52000,
    coolingCapacity: "4050 WT",
    indoorUnitDimensions: "W-40\" X H-12\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Mitsubishi Heavy India Edition 1.2 Ton",
      "Robust 4050 WT Cooling Capacity",
      "Extra Wide 40\" Indoor Unit for Maximum Air Flow",
      "R32 Green Gas Refrigerant",
      "100% Grooved Copper Tubes"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.webp"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 1.2T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SRK15CAPDA-W"
  },
  {
    id: "mitsubishi-heavy-split-1-3t-noninv-2star-srk15cxs-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.3T",
    starRating: "2★",
    modelNumber: "SRK15CXS-W6",
    price: 51800,
    mrp: 56600,
    coolingCapacity: "4200 WT",
    indoorUnitDimensions: "W-34.2\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "Mitsubishi Heavy Imported Non-Inverter Split",
      "Cooling Capacity 4200 WT",
      "Heavy Duty Tropical Rotary Compressor",
      "Self Clean Operation & Clean Air Filter",
      "R32 Low GWP Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.png"
    ],
    description: "MITSUBISHI HEAVY (IMPORTED) 1.3T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SRK15CXS-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-65t-inv-5star-srk18yxs2-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.65T",
    starRating: "5★",
    modelNumber: "SRK18YXS2-W6",
    price: 67200,
    mrp: 74000,
    coolingCapacity: "5665 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R32",
    productUrl: "https://iaplgroup.com/wp-content/uploads/2021/04/HYPER-INVERTER-FOLDER-2021-1.pdf",
    features: [
      "Hyper Inverter Flagship 5 Star Efficiency",
      "Massive 5665 WT Cooling Output",
      "Extra Large 47.1\" Indoor Air Dispersal Unit",
      "3D Auto Airflow & Jet Air Technology",
      "Ultra-Quiet Operation with Allergen Clear System"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YXS-W6/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YXS-W6/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YXS-W6/2.webp"
    ],
    description: "MITSUBISHI HEAVY 1.65T INVERTER 5 STAR SPLIT AC R32 GAS - SRK18YXS2-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-6t-inv-5star-srk18yys-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.6T",
    starRating: "5★",
    modelNumber: "SRK18YYS-W6",
    price: 67200,
    mrp: 74000,
    coolingCapacity: "5628 WT",
    indoorUnitDimensions: "W-34.3\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://iaplgroup.com/wp-content/uploads/2023/06/Hyper-Inverter-New-Range-2023.pdf",
    features: [
      "Built-in Smart Wi-Fi IoT Connectivity",
      "5 Star Hyper Inverter High Energy Efficiency",
      "Cooling Capacity 5628 WT",
      "Compact IDU with Premium Gloss Front Finish",
      "Advanced PM2.5 Micro Filter"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/2.webp"
    ],
    description: "MITSUBISHI HEAVY 1.6T INVERTER 5 STAR SPLIT AC R32 GAS (WI-FI) - SRK18YYS-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-6t-inv-4star-srk18yym-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.6T",
    starRating: "4★",
    modelNumber: "SRK18YYM-W6",
    price: 64300,
    mrp: 70800,
    coolingCapacity: "5500 WT",
    indoorUnitDimensions: "W-40\" X H-12\"",
    gasType: "R32",
    productUrl: "https://iaplgroup.com/wp-content/uploads/2023/06/Hyper-Inverter-New-Range-2023.pdf",
    features: [
      "4 Star High Energy Efficiency Inverter",
      "Cooling Capacity 5500 WT",
      "40\" Wide Indoor Unit for Rapid Room Cooling",
      "R32 Eco-Friendly Refrigerant",
      "Long Distance 15-Meter Throw Air Flow"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/2.webp"
    ],
    description: "MITSUBISHI HEAVY 1.6T INVERTER 4 STAR SPLIT AC R32 GAS - SRK18YYM-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-5t-inv-3star-srk18yamda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "SRK18YAMDA-W",
    price: 55300,
    mrp: 60500,
    coolingCapacity: "5150 WT",
    indoorUnitDimensions: "W-40\" X H-12\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Mitsubishi Heavy India Edition Inverter",
      "Cooling Capacity 5150 WT",
      "Tropical Inverter Compressor for Hot Summers",
      "Self Diagnostics & Auto Restart",
      "Heavy Copper Condenser Coil"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/3.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/3.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/1.jpg"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - SRK18YAMDA-W"
  },
  {
    id: "mitsubishi-heavy-split-1-5t-inv-3star-srk18yxp-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "SRK18YXP-W6",
    price: 57700,
    mrp: 63300,
    coolingCapacity: "5100 WT",
    indoorUnitDimensions: "W-32\" X H-11\"",
    gasType: "R32",
    productUrl: "https://www.mhi.com/group/maco/products/for-residential/inverter-single-split/yxp_series",
    features: [
      "Compact European Design YXP Series",
      "High Performance Inverter Compressor",
      "Cooling Capacity 5100 WT",
      "R32 Gas with High Heat Exchange Efficiency",
      "Quiet Sleep Mode & Easy Filter Access"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YXS-W6/2.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YXS-W6/2.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK13YXS-W6/1.webp"
    ],
    description: "MITSUBISHI HEAVY 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - SRK18YXP-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-5t-noninv-2star-srk18capda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "SRK18CAPDA-W",
    price: 54400,
    mrp: 59500,
    coolingCapacity: "5100 WT",
    indoorUnitDimensions: "W-44\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Mitsubishi Heavy India Non-Inverter Series",
      "Cooling Capacity 5100 WT",
      "Huge 44\" Indoor Unit Air Intake",
      "Rugged Outdoor Cabinet with Anti-Corrosion Coating",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.png"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 1.5T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SRK18CAPDA-W"
  },
  {
    id: "mitsubishi-heavy-split-1-6t-noninv-2star-srk20capda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.6T",
    starRating: "2★",
    modelNumber: "SRK20CAPDA-W",
    price: 57000,
    mrp: 62500,
    coolingCapacity: "5400 WT",
    indoorUnitDimensions: "W-44\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Powerful 1.6 Ton Heavy Capacity",
      "Cooling Output 5400 WT",
      "44\" Wide Indoor Chassis for Instant Room Chilling",
      "Hydrophilic Blue Fins for Anti-Rust Protection",
      "100% Inner Grooved Copper Piping"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/SRK24YYM.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/SRK24YYM.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/2.jpg"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 1.6T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SRK20CAPDA-W"
  },
  {
    id: "mitsubishi-heavy-split-1-6t-noninv-2star-srk20cxs-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.6T",
    starRating: "2★",
    modelNumber: "SRK20CXS-W6",
    price: 62700,
    mrp: 69000,
    coolingCapacity: "5665 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "Imported Mitsubishi Heavy Heavy-Duty Series",
      "Massive 5665 WT High Cooling Output",
      "Wide 47.1\" Indoor Body with 3D Airflow",
      "R32 Green Refrigerant",
      "Long Distance Air Throw Over 17 Meters"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK15CXS/SRK15CXS.webp"
    ],
    description: "MITSUBISHI HEAVY 1.6T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SRK20CXS-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-6t-noninv-2star-srk20css-s6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.6T",
    starRating: "2★",
    modelNumber: "SRK20CSS-S6",
    price: 65400,
    mrp: 72000,
    coolingCapacity: "5925 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R410A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "High Capacity 5925 WT Heavy Duty Unit",
      "47.1\" Extra Large Commercial-Grade Indoor Unit",
      "R410A Refrigerant with Dual Rotor Compressor",
      "Severe Climate Performance Up to 52°C",
      "Clean Air Self Cleaning Operation"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/2.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/2.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/3.png"
    ],
    description: "MITSUBISHI HEAVY 1.6T (NON INVERTER) 2 STAR SPLIT AC R410A GAS - SRK20CSS-S6"
  },
  {
    id: "mitsubishi-heavy-split-1-5t-inv-4star-hotcold-srk50zs-s6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "4★",
    modelNumber: "SRK50ZS-S6",
    price: 85600,
    mrp: 95000,
    coolingCapacity: "5050 WT",
    indoorUnitDimensions: "W-34.3\" X H-11.4\"",
    gasType: "R410A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "All-Weather Hot & Cold Dual Operation (Cooling & Heating)",
      "4 Star Inverter High Energy Efficiency",
      "Cooling Capacity 5050 WT",
      "Italian Designed Stylish Curvature Body",
      "Ultra Quiet 19dB Silent Mode"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK50ZS/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK50ZS/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK50ZS/2.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK50ZS/3.webp"
    ],
    description: "MITSUBISHI HEAVY 1.5T INVERTER 4 STAR SPLIT AC HOT & COLD R410A GAS - SRK50ZS-S6"
  },
  {
    id: "mitsubishi-heavy-split-1-8t-inv-5star-srk20yym-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "SRK20YYM-W6",
    price: 73100,
    mrp: 80800,
    coolingCapacity: "6480 WT",
    indoorUnitDimensions: "W-39.3\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:1fedb7b7-68cb-4b58-8b99-28942173fcb8",
    features: [
      "5 Star Hyper Inverter High Energy Efficiency",
      "Cooling Capacity 6480 WT",
      "39.3\" Sleek Indoor Unit with Jet Air Technology",
      "R32 High Efficiency Eco Refrigerant",
      "Allergen Clear Filter & Natural Enzyme Filter"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/2.webp"
    ],
    description: "MITSUBISHI HEAVY 1.8T INVERTER 5 STAR SPLIT AC R32 GAS - SRK20YYM-W6"
  },
  {
    id: "mitsubishi-heavy-split-2-2t-inv-5star-srk24yys-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "2.2T",
    starRating: "5★",
    modelNumber: "SRK24YYS-W6",
    price: 111100,
    mrp: 124000,
    coolingCapacity: "7600 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:1ea47c0a-b64f-42ae-98e0-b9dd468cfa6a",
    features: [
      "Heavy 2.2 Ton 5 Star Inverter with Built-in Wi-Fi",
      "Enormous 7600 WT High Cooling Capacity",
      "Wide 47.1\" Body with 20-Meter Jet Air Throw",
      "Hyper Inverter Pam Control Compressor",
      "100% Grooved Copper Tubing with Gold Fin Coating"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/2.webp"
    ],
    description: "MITSUBISHI HEAVY 2.2T INVERTER 5 STAR SPLIT AC R32 GAS (WI-FI) - SRK24YYS-W6"
  },
  {
    id: "mitsubishi-heavy-split-2-1t-inv-4star-srk24yym-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "2.1T",
    starRating: "4★",
    modelNumber: "SRK24YYM-W6",
    price: 90000,
    mrp: 99900,
    coolingCapacity: "7455 WT",
    indoorUnitDimensions: "W-39.3\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4a316a46-4d88-4267-b55e-a9fd348abede",
    features: [
      "4 Star High Efficiency Hyper Inverter",
      "Heavy Cooling Capacity 7455 WT",
      "39.3\" Compact Profile Heavy Chiller",
      "R32 Ozone Friendly Refrigerant",
      "3D Auto Airflow with Fuzzy Auto Mode"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/SRK24YYM.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/SRK24YYM.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/3.png"
    ],
    description: "MITSUBISHI HEAVY 2.1T INVERTER 4 STAR SPLIT AC R32 GAS - SRK24YYM-W6"
  },
  {
    id: "mitsubishi-heavy-split-1-75t-inv-3star-srk21yamda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "1.75T",
    starRating: "3★",
    modelNumber: "SRK21YAMDA-W",
    price: 58800,
    mrp: 64500,
    coolingCapacity: "6100 WT",
    indoorUnitDimensions: "W-40\" X H-12\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Mitsubishi Heavy India 1.75 Ton Inverter Series",
      "Cooling Capacity 6100 WT",
      "40\" Wide Indoor Unit for Spacious Rooms",
      "Heavy Duty Tropical Inverter Compressor",
      "Self Cleaning Anti-Mold System"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/3.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/3.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK20YYM/1.jpg"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 1.75T INVERTER 3 STAR SPLIT AC R32 GAS - SRK21YAMDA-W"
  },
  {
    id: "mitsubishi-heavy-split-2-25t-inv-3star-srk27yamda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "2.25T",
    starRating: "3★",
    modelNumber: "SRK27YAMDA-W",
    price: 81200,
    mrp: 90000,
    coolingCapacity: "7800 WT",
    indoorUnitDimensions: "W-44\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Ultra Heavy 2.25 Ton Inverter for Halls & Duplexes",
      "High Cooling Output 7800 WT",
      "44\" Wide Extra Volume Indoor Unit",
      "Rapid Jet Cool Technology",
      "Heavy Duty Inner Grooved Copper Condenser"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/4.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/4.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/SRK24YYM.webp"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 2.25T INVERTER 3 STAR SPLIT AC R32 GAS - SRK27YAMDA-W"
  },
  {
    id: "mitsubishi-heavy-split-1-95t-noninv-2star-srk25cwx-s6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.95T",
    starRating: "2★",
    modelNumber: "SRK25CWX-S6",
    price: 78500,
    mrp: 86900,
    coolingCapacity: "6875 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R410A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "Heavy Duty 1.95 Ton Non-Inverter Commercial Split",
      "Robust 6875 WT Cooling Output",
      "Extra Wide 47.1\" Body with 3D Airflow",
      "Dual Rotary Compressor Built for Harsh Summers",
      "R410A Refrigerant with Inner-Grooved Copper"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/3.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/3.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YYM/2.jpg"
    ],
    description: "MITSUBISHI HEAVY 1.95T (NON INVERTER) 2 STAR SPLIT AC R410A GAS - SRK25CWX-S6"
  },
  {
    id: "mitsubishi-heavy-split-1-95t-noninv-1star-srk24cw-s6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "1.95T",
    starRating: "1★",
    modelNumber: "SRK24CW-S6",
    price: 73300,
    mrp: 81000,
    coolingCapacity: "6860 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R410A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "Economical High Capacity Non-Inverter Workhorse",
      "Cooling Capacity 6860 WT",
      "47.1\" Extra Long Throw Indoor Design",
      "Anti-Rust Galvanized Steel Outdoor Body",
      "High Volume Jet Air Scroll Flow"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/2.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/2.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/1.png"
    ],
    description: "MITSUBISHI HEAVY 1.95T (NON INVERTER) 1 STAR SPLIT AC R410A GAS - SRK24CW-S6"
  },
  {
    id: "mitsubishi-heavy-split-2-15t-noninv-2star-srk25capda-w",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "2.15T",
    starRating: "2★",
    modelNumber: "SRK25CAPDA-W",
    price: 75100,
    mrp: 83000,
    coolingCapacity: "7200 WT",
    indoorUnitDimensions: "W-44\" X H-13\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ed613b0d-6ad2-4b5c-8a4b-d990f10c77d4",
    features: [
      "Mitsubishi Heavy India 2.15 Ton Non-Inverter",
      "High Capacity 7200 WT Cooling",
      "44\" Robust Indoor Evaporator Unit",
      "R32 Green Refrigerant",
      "100% Copper Heat Exchangers"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/3.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/3.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/4.png"
    ],
    description: "MITSUBISHI HEAVY (INDIA) 2.15T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SRK25CAPDA-W"
  },
  {
    id: "mitsubishi-heavy-split-2-2t-noninv-1star-srk25css-s6-a",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "non-inverter",
    tonnage: "2.2T",
    starRating: "1★",
    modelNumber: "SRK25CSS-S6/A",
    price: 84300,
    mrp: 93500,
    coolingCapacity: "7625 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R410A",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:aafd59fe-46c1-46e8-888b-627e8bf0781f",
    features: [
      "Massive 2.2 Ton Heavy Duty Non-Inverter Chiller",
      "Extraordinary 7625 WT Cooling Power",
      "47.1\" Extra-Wide Commercial Grade Indoor Body",
      "Heavy Tropical Rotary Compressor",
      "Durable 100% Copper Condenser"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/4.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/4.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK24YVS/5.jpg"
    ],
    description: "MITSUBISHI HEAVY 2.2T (NON INVERTER) 1 STAR SPLIT AC R410A GAS - SRK25CSS-S6/A"
  },
  {
    id: "mitsubishi-heavy-split-2-1t-inv-4star-hotcold-srk71zr-s6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "2.1T",
    starRating: "4★",
    modelNumber: "SRK71ZR-S6",
    price: 104000,
    mrp: 115900,
    coolingCapacity: "7625 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R410A",
    productUrl: "https://iaplgroup.com/wp-content/uploads/2021/04/HYPER-INVERTER-FOLDER-2021-1.pdf",
    features: [
      "All-Weather Hot & Cold Dual Inverter Technology",
      "Huge 7625 WT Cooling & Heating Output",
      "4 Star Hyper Inverter High Energy Efficiency",
      "Extra Wide 47.1\" Body with 20m Jet Air Throw",
      "Allergen Clear & Photolytic Washable Deodorizing Filter"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK71ZR/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK71ZR/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK71ZR/2.jpeg",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK71ZR/4.webp"
    ],
    description: "MITSUBISHI HEAVY 2.1T INVERTER 4 STAR SPLIT AC HOT & COLD R410A GAS - SRK71ZR-S6"
  },
  {
    id: "mitsubishi-heavy-split-3-0t-inv-4star-srk100ya-w6",
    type: "split",
    brand: "mitsubishi-heavy",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "4★",
    modelNumber: "SRK100YA-W6",
    price: 131400,
    mrp: 147000,
    coolingCapacity: "10000 WT",
    indoorUnitDimensions: "W-47.1\" X H-13.3\"",
    gasType: "R32",
    productUrl: "https://iaplgroup.com/wp-content/uploads/2024/04/Hyper-Inverter-folder-Catalog-18-04-2024.pdf",
    features: [
      "Gigantic 3.0 Ton Single-Phase (220V Line) Heavy Chiller",
      "Peak 10,000 WT Commercial Cooling Performance",
      "Warranty on Compressor: 1 + 2 Years Extended",
      "High Efficiency R32 Hyper Inverter Compressor",
      "Built for Large Banquets, Showrooms, Conference Halls & Villas"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK100YA/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK100YA/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_heavy/SRK100YA/2.webp"
    ],
    description: "MITSUBISHI HEAVY 3.0T INVERTER 4 STAR SPLIT AC R32 GAS - SRK100YA-W6 (1 Phase 220V)"
  },
  {
    id: "mitsubishi-electric-split-1t-inv-5star-msy-muy-gz13vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "MSY/MUY-GZ13VF",
    price: 53700,
    mrp: 58550,
    coolingCapacity: "3350 WT",
    indoorUnitDimensions: "W-33\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:76b749c4-8a50-418e-b547-89f2af7d2947",
    features: [
      "Mitsubishi Electric Flagship Inverter 5 Star",
      "Cooling Capacity 3350 WT",
      "Dual Barrier Coating on Heat Exchanger & Fan",
      "Fast Cooling Mode with Powerful Airflow",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/GN13VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN13VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN13VF/2.jpg"
    ],
    description: "MITSUBISHI ELECTRIC 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - MSY/MUY-GZ13VF"
  },
  {
    id: "mitsubishi-electric-split-1t-inv-3star-msy-muy-amz13vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "MSY/MUY-AMZ13VF",
    price: 41100,
    mrp: 48000,
    coolingCapacity: "3460 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-amz",
    features: [
      "AMZ High Performance Inverter Series",
      "Cooling Capacity 3460 WT",
      "Long Distance Airflow up to 12 Meters",
      "Microparticle Catch Filter",
      "Anti-Rust Cabinet Protection"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ13VF/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ13VF/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ13VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-AMZ13VF"
  },
  {
    id: "mitsubishi-electric-split-1t-inv-3star-msy-muy-jz13vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "MSY/MUY-JZ13VF",
    price: 41800,
    mrp: 48900,
    coolingCapacity: "3600 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:f9486787-16c5-4355-b24a-c23c077bd4bf",
    features: [
      "JZ Series Heavy Inverter Split",
      "High Cooling Capacity 3600 WT",
      "Quiet Operation with Sleep Comfort Mode",
      "R32 Green Refrigerant",
      "100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/JX13VF/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JX13VF/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JX13VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-JZ13VF"
  },
  {
    id: "mitsubishi-electric-split-1t-noninv-2star-ms-mu-agz13vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "2★",
    modelNumber: "MS/MU-AGZ13VF",
    price: 38200,
    mrp: 44500,
    coolingCapacity: "3400 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/non-inverter-series/ms-agz13vf",
    features: [
      "Reliable Heavy-Duty Non-Inverter Workhorse",
      "Cooling Capacity 3400 WT",
      "Tropical High Ambient Rotary Compressor",
      "Easy Clean Design with Removable Front Panel",
      "R32 Eco Gas"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/2.png"
    ],
    description: "MITSUBISHI ELECTRIC 1.0T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - MS/MU-AGZ13VF"
  },
  {
    id: "mitsubishi-electric-split-1t-inv-3star-hotcold-msz-muz-hz13vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "MSZ/MUZ-HZ13VF",
    price: 48700,
    mrp: 59500,
    coolingCapacity: "3150 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.4\"",
    gasType: "R410A",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-winter-and-summer-series",
    features: [
      "All Seasons Hot & Cold Inverter (Heat Pump Technology)",
      "Cooling & Heating Capacity 3150 WT",
      "High Efficiency Heating down to Sub-Zero Temps",
      "Dual Air Guide Vanes",
      "Nano Platinum Air Purifying Filter"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/MSY-MUY-JS13VF/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSY-MUY-JS13VF/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSY-MUY-JS13VF/2.jpg"
    ],
    description: "MITSUBISHI ELECTRIC 1.0T INVERTER 3 STAR SPLIT AC HOT & COLD R410A GAS - MSZ/MUZ-HZ13VF"
  },
  {
    id: "mitsubishi-electric-split-1t-inv-1star-hotcold-msz-muz-hp13vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "1★",
    modelNumber: "MSZ/MUZ-HP13VF",
    price: 44500,
    mrp: 54200,
    coolingCapacity: "3150 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.4\"",
    gasType: "R410A",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-winter-and-summer-series/msz-hp13va",
    features: [
      "Winter & Summer All-Weather Climate Control",
      "Cooling & Heating Output 3150 WT",
      "Anti-Allergy Enzyme Filter",
      "Compact Modern Aesthetic",
      "Auto Changeover Heating/Cooling Mode"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/MSZ-MUZ-HP18VA/1.jpeg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSZ-MUZ-HP18VA/1.jpeg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSZ-MUZ-HP18VA/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.0T INVERTER 1 STAR SPLIT AC HOT & COLD R410A GAS - MSZ/MUZ-HP13VF"
  },
  {
    id: "mitsubishi-electric-split-1-5t-inv-5star-msy-muy-gz18vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "MSY/MUY-GZ18VF",
    price: 66400,
    mrp: 73000,
    coolingCapacity: "5200 WT",
    indoorUnitDimensions: "W-43.3\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:76b749c4-8a50-418e-b547-89f2af7d2947",
    features: [
      "Flagship 5 Star Premium Energy Efficiency",
      "Cooling Capacity 5200 WT",
      "Extra Wide 43.3\" Indoor Unit for Maximum Air Delivery",
      "Dual Barrier Coating on Fan & Coil",
      "Super Silent Operation & R32 Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/GN18VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN18VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN18VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.5T INVERTER 5 STAR SPLIT AC R32 GAS - MSY/MUY-GZ18VF"
  },
  {
    id: "mitsubishi-electric-split-1-5t-inv-4star-msy-muy-gr18vft",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "4★",
    modelNumber: "MSY/MUY-GR18VFT",
    price: 68200,
    mrp: 75040,
    coolingCapacity: "5200 WT",
    indoorUnitDimensions: "W-43.3\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-gr18vft-da1",
    features: [
      "GR Tropical Inverter High Endurance Series",
      "Cooling Capacity 5200 WT",
      "43.3\" Wide Heavy Flow Indoor Unit",
      "Dual Barrier Coating & Fast Cool Feature",
      "Anti-Corrosion Blue Fin Heat Exchanger"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/GR18VFT/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GR18VFT/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GR18VFT/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.5T INVERTER 4 STAR SPLIT AC R32 GAS - MSY/MUY-GR18VFT"
  },
  {
    id: "mitsubishi-electric-split-1-5t-inv-3star-msy-muy-amz18vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "MSY/MUY-AMZ18VF",
    price: 46400,
    mrp: 54500,
    coolingCapacity: "5170 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-amz",
    features: [
      "AMZ Popular 1.5 Ton Inverter Series",
      "Cooling Capacity 5170 WT",
      "39.4\" Long Throw Air Delivery",
      "Grooved Copper Tubes for Efficient Heat Transfer",
      "Microparticle Filter for Clean Indoor Air"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ13VF/2.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ13VF/2.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ13VF/3.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-AMZ18VF"
  },
  {
    id: "mitsubishi-electric-split-1-5t-inv-3star-msy-muy-jz18vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "MSY/MUY-JZ18VF",
    price: 52100,
    mrp: 61600,
    coolingCapacity: "5200 WT",
    indoorUnitDimensions: "W-39.3\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:f9486787-16c5-4355-b24a-c23c077bd4bf",
    features: [
      "JZ Series Heavy Duty Inverter",
      "Cooling Capacity 5200 WT",
      "Fuzzy Logic Temperature Control",
      "Quiet Comfort Operation",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/JX18VF/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JX18VF/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JX18VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-JZ18VF"
  },
  {
    id: "mitsubishi-electric-split-1-5t-noninv-2star-ms-mu-agz18vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "MS/MU-AGZ18VF",
    price: 45100,
    mrp: 53000,
    coolingCapacity: "5050 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/non-inverter-series/ms-agz18vf",
    features: [
      "AGZ Heavy Duty Fixed Speed Cooling",
      "Cooling Capacity 5050 WT",
      "39.4\" Wide Indoor Chassis with Robust Air Distribution",
      "Anti-Rust Galvanized Metal Outdoor Unit",
      "100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/2.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/2.png",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/3.png"
    ],
    description: "MITSUBISHI ELECTRIC 1.5T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - MS/MU-AGZ18VF"
  },
  {
    id: "mitsubishi-electric-split-1-6t-noninv-2star-ms-mu-agz19vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "non-inverter",
    tonnage: "1.6T",
    starRating: "2★",
    modelNumber: "MS/MU-AGZ19VF",
    price: 49200,
    mrp: 58000,
    coolingCapacity: "5300 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/non-inverter-series",
    features: [
      "High Capacity 1.6 Ton Non-Inverter Chiller",
      "Cooling Capacity 5300 WT",
      "Wide Air Intake for Rapid Room Drop Temperature",
      "R32 Eco Refrigerant",
      "Heavy Tropical Compressor for Up to 52°C Ambient"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/4.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/4.png",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/5.png"
    ],
    description: "MITSUBISHI ELECTRIC 1.6T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - MS/MU-AGZ19VF"
  },
  {
    id: "mitsubishi-electric-split-1-5t-inv-3star-hotcold-msz-muz-hz18vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "MSZ/MUZ-HZ18VF",
    price: 64900,
    mrp: 77300,
    coolingCapacity: "5200 WT",
    indoorUnitDimensions: "W-36.3\" X H-12\"",
    gasType: "R410A",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-winter-and-summer-series",
    features: [
      "Dual Hot & Cold All-Weather Heat Pump Inverter",
      "Cooling & Heating Capacity 5200 WT",
      "Auto Heating & Dehumidification Modes",
      "Long Airflow Reach for Large Bedrooms",
      "Nano Platinum Deodorizing Filter"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/MSY-MUY-JS18VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSY-MUY-JS18VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSY-MUY-JS18VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.5T INVERTER 3 STAR SPLIT AC HOT & COLD R410A GAS - MSZ/MUZ-HZ18VF"
  },
  {
    id: "mitsubishi-electric-split-1-9t-inv-4star-msy-muy-gz22vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.9T",
    starRating: "4★",
    modelNumber: "MSY/MUY-GZ22VF",
    price: 75300,
    mrp: 83100,
    coolingCapacity: "6600 WT",
    indoorUnitDimensions: "W-43.3\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:76b749c4-8a50-418e-b547-89f2af7d2947",
    features: [
      "High Output 1.9 Ton 4 Star Inverter",
      "Heavy Cooling Capacity 6600 WT",
      "Extra Wide 43.3\" Indoor Unit with Dual Barrier Coating",
      "R32 Green Refrigerant",
      "Multi-Vane High Volume Air Flow"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/GN26VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN26VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN18VF/1.jpg"
    ],
    description: "MITSUBISHI ELECTRIC 1.9T INVERTER 4 STAR SPLIT AC R32 GAS - MSY/MUY-GZ22VF"
  },
  {
    id: "mitsubishi-electric-split-1-9t-inv-4star-msy-muy-gr22vft",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.9T",
    starRating: "4★",
    modelNumber: "MSY/MUY-GR22VFT",
    price: 77200,
    mrp: 85180,
    coolingCapacity: "6600 WT",
    indoorUnitDimensions: "W-43.3\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-gr22vft-da1",
    features: [
      "GR Tropical Series 1.9 Ton Heavy Duty Inverter",
      "Cooling Capacity 6600 WT",
      "Designed for Extreme High Heat Climates",
      "Dual Barrier Coating Preventing Dust & Grease Build-Up",
      "100% Grooved Copper Tubes"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/GR22VFT/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GR22VFT/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GR22VFT/2.jpeg"
    ],
    description: "MITSUBISHI ELECTRIC 1.9T INVERTER 4 STAR SPLIT AC R32 GAS - MSY/MUY-GR22VFT"
  },
  {
    id: "mitsubishi-electric-split-2-2t-inv-4star-msy-muy-gz26vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "2.2T",
    starRating: "4★",
    modelNumber: "MSY/MUY-GZ26VF",
    price: 96000,
    mrp: 106500,
    coolingCapacity: "7000 WT",
    indoorUnitDimensions: "W-43.3\" X H-12.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:76b749c4-8a50-418e-b547-89f2af7d2947",
    features: [
      "Ultra Heavy 2.2 Ton 4 Star Commercial-Class Inverter",
      "Massive 7000 WT Cooling Output",
      "43.3\" Wide Heavy Air Throw Profile",
      "Dual Barrier Coating on Evaporator & Cross-Flow Fan",
      "R32 High Efficiency Eco Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/GN26VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GN26VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/GR22VF/1.jpg"
    ],
    description: "MITSUBISHI ELECTRIC 2.2T INVERTER 4 STAR SPLIT AC R32 GAS - MSY/MUY-GZ26VF"
  },
  {
    id: "mitsubishi-electric-split-1-8t-inv-3star-msy-muy-amz22vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "MSY/MUY-AMZ22VF",
    price: 56500,
    mrp: 67000,
    coolingCapacity: "6600 WT",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-amz",
    features: [
      "AMZ Series 1.8 Ton High Capacity Inverter",
      "Cooling Capacity 6600 WT",
      "Extra Wide 43.3\" Indoor Unit with Long Air Throw",
      "Microparticle Catch Filter",
      "R32 Green Gas with High Energy Efficiency"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ22VF/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ22VF/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ22VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.8T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-AMZ22VF"
  },
  {
    id: "mitsubishi-electric-split-1-9t-inv-3star-msy-muy-jz22vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "1.9T",
    starRating: "3★",
    modelNumber: "MSY/MUY-JZ22VF",
    price: 59000,
    mrp: 70000,
    coolingCapacity: "6600 WT",
    indoorUnitDimensions: "W-39.3\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:f9486787-16c5-4355-b24a-c23c077bd4bf",
    features: [
      "JZ Series 1.9 Ton Inverter Split",
      "Cooling Capacity 6600 WT",
      "Auto Restart & Intelligent Temperature Control",
      "Heavy Copper Condenser",
      "Eco Mode & Sleep Comfort Feature"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/JX22VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JX22VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JX22VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.9T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-JZ22VF"
  },
  {
    id: "mitsubishi-electric-split-2-0t-inv-3star-msy-muy-amz24vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "MSY/MUY-AMZ24VF",
    price: 68300,
    mrp: 81500,
    coolingCapacity: "7000 WT",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-amz",
    features: [
      "2.0 Ton High Power Inverter System",
      "Massive 7000 WT Cooling Output",
      "Wide Air Intake & Long Distance Reach",
      "Anti-Rust Blue Fin Coating",
      "R32 Eco Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ22VF/2.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ22VF/2.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AJZ22VF/3.webp"
    ],
    description: "MITSUBISHI ELECTRIC 2.0T INVERTER 3 STAR SPLIT AC R32 GAS - MSY/MUY-AMZ24VF"
  },
  {
    id: "mitsubishi-electric-split-1-9t-noninv-2star-ms-mu-agz24vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "non-inverter",
    tonnage: "1.9T",
    starRating: "2★",
    modelNumber: "MS/MU-AGZ24VF",
    price: 61400,
    mrp: 70000,
    coolingCapacity: "6650 WT",
    indoorUnitDimensions: "W-43.3\" X H-13\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/non-inverter-series/ms-agz24vf",
    features: [
      "1.9 Ton Heavy Duty Fixed Speed Non-Inverter",
      "High Cooling Capacity 6650 WT",
      "43.3\" Large Indoor Cabinet with 3D Vane Swing",
      "Heavy Tropical Rotary Compressor Built for Peak Heat",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ24VF/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ24VF/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ24VF/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC 1.9T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - MS/MU-AGZ24VF"
  },
  {
    id: "mitsubishi-electric-split-2-0t-inv-3star-hotcold-msz-muz-hz24vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "MSZ/MUZ-HZ24VF",
    price: 83000,
    mrp: 99600,
    coolingCapacity: "7100 WT",
    indoorUnitDimensions: "W-36.3\" X H-12\"",
    gasType: "R410A",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-winter-and-summer-series",
    features: [
      "Heavy 2.0 Ton All-Weather Hot & Cold Dual Operation",
      "Powerful 7100 WT Cooling & Heating Capacity",
      "Efficient Heating Performance Even in Extreme Winter",
      "Nano Platinum Filter & Air Clean Technology",
      "Robust Tropical Heat Pump Compressor"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/MSZ-MUZ-HP18VA/2.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSZ-MUZ-HP18VA/2.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/MSZ-MUZ-HP18VA/3.webp"
    ],
    description: "MITSUBISHI ELECTRIC 2.0T INVERTER 3 STAR SPLIT AC HOT & COLD R410A GAS - MSZ/MUZ-HZ24VF"
  },
  {
    id: "mitsubishi-electric-split-2-5t-inv-2star-msy-muy-jr30vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "2.5T",
    starRating: "2★",
    modelNumber: "MSY/MUY-JR30VF",
    price: 93000,
    mrp: 111830,
    coolingCapacity: "8400 WT",
    indoorUnitDimensions: "W-36.3\" X H-12\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "Heavy Commercial Capacity 2.5 Ton Inverter (1 Phase 220V Line)",
      "High Cooling Output 8400 WT",
      "Heavy Duty High Ambient Scroll/Rotary Inverter",
      "Designed for Commercial Offices, Showrooms & Large Living Rooms",
      "100% Inner-Grooved Copper Condenser"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/JR30VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JR30VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JR36VF/1.jpg"
    ],
    description: "MITSUBISHI ELECTRIC 2.5T INVERTER 2 STAR SPLIT AC R32 GAS - MSY/MUY-JR30VF (1 Phase 220V)"
  },
  {
    id: "mitsubishi-electric-split-3-0t-inv-2star-msy-muy-jr36vf",
    type: "split",
    brand: "mitsubishi-electric",
    inverter: "inverter",
    tonnage: "3.0T",
    starRating: "2★",
    modelNumber: "MSY/MUY-JR36VF",
    price: 117800,
    mrp: 142330,
    coolingCapacity: "10000 WT",
    indoorUnitDimensions: "W-46.3\" X H-14.4\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/msy-jr36vf",
    features: [
      "Gigantic 3.0 Ton Commercial Inverter Split",
      "Peak 10,000 WT Cooling Power Output",
      "Extra Large 46.3\" Wide Heavy Flow Air Dispersal Body",
      "Single-Phase 220V Convenient Installation",
      "Ideal for Showrooms, Restaurants, Gyms & Banquets"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec/JR36VF/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JR36VF/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec/JR36VF/2.jpeg"
    ],
    description: "MITSUBISHI ELECTRIC 3.0T 2 STAR INVERTER SPLIT AC R32 GAS - MSY/MUY-JR36VF"
  },
  {
    id: "mitsubishi-akabishi-split-1t-inv-5star-eay-eby-ua13vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "EAY/EBY-UA13VG",
    price: 35300,
    mrp: 49300,
    coolingCapacity: "3450 WT",
    indoorUnitDimensions: "W-37.8\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/eay-ua",
    features: [
      "Mitsubishi Electric Akabishi 5 Star Inverter Series",
      "Includes Complete Free Installation Kit",
      "Cooling Capacity 3450 WT",
      "37.8\" Wide Sleek Body with Microparticle Filter",
      "R32 Green Refrigerant & 100% Copper Condenser"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE13VG/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE13VG/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE13VG/2.jpg"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - EAY/EBY-UA13VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1t-inv-3star-ray-rby-ha13vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "RAY/RBY-HA13VG",
    price: 31500,
    mrp: 42300,
    coolingCapacity: "3400 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "Akabishi HA Series 3 Star Inverter with Kit",
      "Cooling Capacity 3400 WT",
      "Compact 31.5\" Aesthetic Design",
      "Fast Cooling Turbo Mode",
      "Low Power Consumption & R32 Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/RAY-RBY-UE13VGY1/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/RAY-RBY-UE13VGY1/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/RAY-RBY-UE13VGY1/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - RAY/RBY-HA13VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-3t-inv-3star-eay-eby-ha15vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.3T",
    starRating: "3★",
    modelNumber: "EAY/EBY-HA15VG",
    price: 32800,
    mrp: 45500,
    coolingCapacity: "4600 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "Enhanced 1.3 Ton Inverter Capacity with Installation Kit",
      "High Cooling Capacity 4600 WT",
      "Dual Air Deflection Vanes",
      "Anti-Bacterial Washable Filter",
      "100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE13VG/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE13VG/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE13VG/2.png"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.3T INVERTER 3 STAR SPLIT AC R32 GAS - EAY/EBY-HA15VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1t-noninv-1star-ram-rbm-ae13vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "1★",
    modelNumber: "RAM/RBM-AE13VG",
    price: 29800,
    mrp: 38260,
    coolingCapacity: "3400 WT",
    indoorUnitDimensions: "W-31.5\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/non-inverter-series/ram-ae13vg",
    features: [
      "Affordable Value Non-Inverter Series with Installation Kit",
      "Cooling Capacity 3400 WT",
      "Tropical Rotary Compressor for Steady Cooling",
      "Corrosion-Resistant Metal Outdoor Unit",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/AE13VG/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/AE13VG/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/AE13VG/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.0T (NON INVERTER) 1 STAR SPLIT AC R32 GAS - RAM/RBM-AE13VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-6t-inv-5star-eay-eby-ua19vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.6T",
    starRating: "5★",
    modelNumber: "EAY/EBY-UA19VG",
    price: 43000,
    mrp: 61000,
    coolingCapacity: "5050 WT",
    indoorUnitDimensions: "W-42.1\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/eay-ua",
    features: [
      "5 Star Ultra Efficient Inverter with Installation Kit",
      "Cooling Capacity 5050 WT",
      "42.1\" Wide Modern Curvature Body",
      "High EER Inverter Rotary Compressor",
      "PM2.5 Micro Clean Air Filtration"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE18VG/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE18VG/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE18VG/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.6T INVERTER 5 STAR SPLIT AC R32 GAS - EAY/EBY-UA19VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-5t-inv-3star-ray-rby-he18vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "RAY/RBY-HE18VG",
    price: 36900,
    mrp: 51700,
    coolingCapacity: "5150 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "Popular 1.5 Ton Inverter AC with Free Copper Kit",
      "Cooling Capacity 5150 WT",
      "39.4\" Wide Jet Flow Air Delivery",
      "Self Cleaning Anti-Mildew Function",
      "100% Copper Condenser"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE18VG/1.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE18VG/1.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE18VG/2.jpg"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - RAY/RBY-HE18VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-6t-inv-3star-eay-eby-ha19vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.6T",
    starRating: "3★",
    modelNumber: "EAY/EBY-HA19VG",
    price: 39200,
    mrp: 55500,
    coolingCapacity: "5400 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/eay-ha",
    features: [
      "High Cooling Capacity 5400 WT Inverter with Kit",
      "1.6 Ton Heavy Capacity for Medium-Large Master Bedrooms",
      "39.4\" Sleek Indoor Chassis",
      "Heavy Tropical Inverter Compressor",
      "R32 Green Gas"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE18VG/2.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE18VG/2.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE18VG/1.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.6T INVERTER 3 STAR SPLIT AC R32 GAS - EAY/EBY-HA19VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-5t-noninv-1star-ram-rbm-ae18vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "1★",
    modelNumber: "RAM/RBM-AE18VG",
    price: 35600,
    mrp: 55500,
    coolingCapacity: "5100 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/non-inverter-series",
    features: [
      "Heavy Duty Fixed Speed Non-Inverter with Kit",
      "Cooling Capacity 5100 WT",
      "39.4\" Wide Body Air Throw",
      "Rugged Tropical Rotary Compressor",
      "Inner-Grooved 100% Copper Coil"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/AE18VG/1.png",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/AE18VG/1.png",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/AE18VG/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.5T (NON INVERTER) 1 STAR SPLIT AC R32 GAS - RAM/RBM-AE18VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-8t-inv-5star-eay-eby-ua22vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "EAY/EBY-UA22VG",
    price: 49800,
    mrp: 71500,
    coolingCapacity: "6100 WT",
    indoorUnitDimensions: "W-42.1\" X H-11.4\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series/eay-ua",
    features: [
      "5 Star Energy Efficiency 1.8 Ton Inverter with Kit",
      "Cooling Capacity 6100 WT",
      "42.1\" Wide Chassis for Expansive Living Rooms",
      "R32 Green Refrigerant with Dual Barrier Coating",
      "High COP Energy Savings"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE22VG/1.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE22VG/1.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE22VG/2.jpg"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.8T INVERTER 5 STAR SPLIT AC R32 GAS - EAY/EBY-UA22VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-1-8t-inv-3star-ray-rby-he22vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "RAY/RBY-HE22VG",
    price: 41900,
    mrp: 58600,
    coolingCapacity: "6250 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "1.8 Ton Heavy Inverter (Inquire for Stock Availability)",
      "Cooling Capacity 6250 WT",
      "39.4\" Body with Multi-Stage Filtration",
      "R32 Eco Refrigerant",
      "100% Copper Tubing"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE22VG/2.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE22VG/2.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE22VG/3.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.8T INVERTER 3 STAR SPLIT AC R32 GAS - RAY/RBY-HE22VG"
  },
  {
    id: "mitsubishi-akabishi-split-1-9t-inv-3star-eay-eby-ha22vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "1.9T",
    starRating: "3★",
    modelNumber: "EAY/EBY-HA22VG",
    price: 44200,
    mrp: 63000,
    coolingCapacity: "6500 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "High Output 1.9 Ton 3 Star Inverter with Kit",
      "Cooling Capacity 6500 WT",
      "39.4\" Wide High Air Circulation Profile",
      "Heavy Tropical Rotary Inverter Compressor",
      "R32 Eco Gas & 100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE22VG/3.webp",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE22VG/3.webp",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/SE22VG/2.webp"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 1.9T INVERTER 3 STAR SPLIT AC R32 GAS - EAY/EBY-HA22VG (with Kit)"
  },
  {
    id: "mitsubishi-akabishi-split-2-0t-inv-3star-eay-eby-ha24vg",
    type: "split",
    brand: "mitsubishi-akabishi",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "EAY/EBY-HA24VG",
    price: 52000,
    mrp: 75000,
    coolingCapacity: "7000 WT",
    indoorUnitDimensions: "W-39.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://mitsubishielectric.in/products/air-conditioning-systems/split-air-conditioners/inverter-series",
    features: [
      "Heavy 2.0 Ton High Power Inverter with Installation Kit",
      "Massive 7000 WT Cooling Power",
      "39.4\" Body with Rapid Drop Turbo Fan",
      "All-Weather Tropical Rotary Compressor",
      "R32 Refrigerant & Anti-Rust Outdoor Housing"
    ],
    image: "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE22VG/2.jpg",
    images: [
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE22VG/2.jpg",
      "/lovable-uploads/mitsubishi/mitsubishi_elec_AKABISHI/UE22VG/1.jpg"
    ],
    description: "MITSUBISHI ELECTRIC AKABISHI 2.0T INVERTER 3 STAR SPLIT AC R32 GAS - EAY/EBY-HA24VG (with Kit)"
  },
  {
    id: "hitachi-split-1t-inv-5star-rak-e512pcdib-rac-512wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "RAK.E512PCDIB/RAC.512WCDIE",
    price: 37600,
    mrp: 63990,
    coolingCapacity: "3516 WT",
    indoorUnitDimensions: "W-30.7\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Toushi Plus 5400SXL Series",
      "5 Star High Energy Efficiency Inverter",
      "4-Way Motorized Air Swing",
      "Cooling Capacity 3516 WT",
      "Ice Clean FrostWash Technology"
    ],
    image: "/lovable-uploads/hitachi/RAK.E512PCBIB-RAC.512WCBIE/1.png",
    images: [
      "/lovable-uploads/hitachi/RAK.E512PCBIB-RAC.512WCBIE/1.png",
      "/lovable-uploads/hitachi/RAK.E512PCBIB-RAC.512WCBIE/2.jpg"
    ],
    description: "HITACHI 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - TOUSHI PLUS 5400SXL (RAK.E512PCDIB/RAC.512WCDIE)"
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
    mrp: 66990,
    coolingCapacity: "3516 WT",
    indoorUnitDimensions: "W-30.7\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Yoshi 5500STXL Flagship Series",
      "5 Star Inverter with Hidden Digital Display",
      "4-Way Auto Air Swing",
      "Cooling Capacity 3516 WT",
      "FrostWash Self-Cleaning Coil & R32 Refrigerant"
    ],
    image: "/lovable-uploads/hitachi/E512PCAIB/1.jpg",
    images: [
      "/lovable-uploads/hitachi/E512PCAIB/1.jpg",
      "/lovable-uploads/hitachi/E512PCAIB/2.jpg"
    ],
    description: "HITACHI 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - YOSHI 5500STXL (RAK.V512PCDIST/RAC.512WCDIE)"
  },
  {
    id: "hitachi-split-1t-inv-3star-rak-e312pcdib-rac-312wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "RAK.E312PCDIB/RAC.312WCDIE",
    price: 32100,
    mrp: 54990,
    coolingCapacity: "3516 WT",
    indoorUnitDimensions: "W-30.7\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Toushi Plus 3400SXL Series",
      "3 Star Inverter with 4-Way Air Swing",
      "Cooling Capacity 3516 WT",
      "Tropical Rotary Compressor",
      "100% Inner Grooved Copper Tubing"
    ],
    image: "/lovable-uploads/hitachi/RAK.E312PCAIBS-RAC.312WCAIE/1.jpg",
    images: [
      "/lovable-uploads/hitachi/RAK.E312PCAIBS-RAC.312WCAIE/1.jpg",
      "/lovable-uploads/hitachi/RAK.E312PCAIBS-RAC.312WCAIE/2.png"
    ],
    description: "HITACHI 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - TOUSHI PLUS 3400SXL (RAK.E312PCDIB/RAC.312WCDIE)"
  },
  {
    id: "hitachi-split-1t-inv-3star-rak-g312pcdiss-rac-312wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "RAK.G312PCDISS/RAC.312WCDIE",
    price: 33800,
    mrp: 56990,
    coolingCapacity: "3516 WT",
    indoorUnitDimensions: "W-30.7\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Izen 3400SXL Premium Series",
      "3 Star Inverter with 4-Way Swing",
      "Cooling Capacity 3516 WT",
      "Superfine Mesh Filter & Powerful Mode",
      "R32 Low GWP Refrigerant"
    ],
    image: "/lovable-uploads/hitachi/RAK.G512PCAISF-RAC.512WCAIE/1.jpg",
    images: [
      "/lovable-uploads/hitachi/RAK.G512PCAISF-RAC.512WCAIE/1.jpg",
      "/lovable-uploads/hitachi/RAK.G512PCAISF-RAC.512WCAIE/2.png"
    ],
    description: "HITACHI 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - IZEN 3400SXL (RAK.G312PCDISS/RAC.312WCDIE)"
  },
  {
    id: "hitachi-split-1t-noninv-2star-rak-b312pcaiba1-rac-312wcaid",
    type: "split",
    brand: "hitachi",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "2★",
    modelNumber: "RAK.B312PCAIBA1/RAC.312WCAID",
    price: 33500,
    mrp: 50700,
    coolingCapacity: "3517 WT",
    indoorUnitDimensions: "W-30.7\" X H-11\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Senpai 3200FL Heavy Duty Non-Inverter",
      "Cooling Capacity 3517 WT",
      "4-Way Auto Swing Louvers",
      "Tropical Compressor with High Heat Tolerance Up to 52°C",
      "100% Copper Condenser Coil"
    ],
    image: "/lovable-uploads/hitachi/RAK.B312PCAIBA1-RAC312WCAID/1.jpg",
    images: [
      "/lovable-uploads/hitachi/RAK.B312PCAIBA1-RAC312WCAID/1.jpg",
      "/lovable-uploads/hitachi/RAK.B312PCAIBA1-RAC312WCAID/2.jpg"
    ],
    description: "HITACHI 1.0T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - SENPAI 3200FL (RAK.B312PCAIBA1/RAC.312WCAID)"
  },
  {
    id: "hitachi-split-1-8t-inv-5star-rak-v522pcdiot",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "5★",
    modelNumber: "RAK.V522PCDIOT",
    price: 61200,
    mrp: 101900,
    coolingCapacity: "6100 WT",
    indoorUnitDimensions: "W-43.3\" X H-14\"",
    gasType: "R32",
    productUrl: "https://buy.hitachiaircon.in/images/products/specifications/spe_1782728084.pdf",
    features: [
      "Yoshi 5500STXL 5 Star Heavy Inverter",
      "Cooling Capacity 6100 WT",
      "Extra Large 43.3\" Indoor Unit with Hidden Display",
      "4-Way Motorized Air Swing & FrostWash",
      "Eco-Friendly R32 Refrigerant"
    ],
    image: "/lovable-uploads/hitachi/E522PCBIB/1.jpg",
    images: [
      "/lovable-uploads/hitachi/E522PCBIB/1.jpg",
      "/lovable-uploads/hitachi/E522PCBIB/2.webp"
    ],
    description: "HITACHI 1.8T INVERTER 5 STAR SPLIT AC R32 GAS - YOSHI 5500STXL (RAK.V522PCDIOT)"
  },
  {
    id: "hitachi-split-1-8t-inv-4star-rak-v522pcbish1",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "4★",
    modelNumber: "RAK.V522PCBISH1",
    price: 54200,
    mrp: 91200,
    coolingCapacity: "6100 WT",
    indoorUnitDimensions: "W-41.3\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://buy.hitachiaircon.in/images/products/specifications/spe_1782728084.pdf",
    features: [
      "Yoshi 5500STXL 4 Star Inverter",
      "Cooling Capacity 6100 WT",
      "41.3\" Wide Body with 4-Way Swing & Display",
      "FrostWash Technology Eliminates Mold & Bacteria",
      "Tropical Inverter Rotary Compressor"
    ],
    image: "/lovable-uploads/hitachi/E518PCBIB/1.png",
    images: [
      "/lovable-uploads/hitachi/E518PCBIB/1.png",
      "/lovable-uploads/hitachi/E518PCBIB/2.jpg"
    ],
    description: "HITACHI 1.8T INVERTER 4 STAR SPLIT AC R32 GAS - YOSHI 5500STXL (RAK.V522PCBISH1)"
  },
  {
    id: "hitachi-split-1-8t-inv-3star-rak-e322pcdib-rac-322wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "RAK.E322PCDIB/RAC.322WCDIE",
    price: 47500,
    mrp: 73990,
    coolingCapacity: "6340 WT",
    indoorUnitDimensions: "W-37.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Toushi Plus 3400SXL 1.8 Ton Series",
      "High Cooling Capacity 6340 WT",
      "4-Way Auto Air Swing",
      "100% Copper Condenser with Inner Grooved Tubes",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/hitachi/E312PCAIBS/1.png",
    images: [
      "/lovable-uploads/hitachi/E312PCAIBS/1.png",
      "/lovable-uploads/hitachi/E312PCAIBS/2.webp"
    ],
    description: "HITACHI 1.8T INVERTER 3 STAR SPLIT AC R32 GAS - TOUSHI PLUS 3400SXL (RAK.E322PCDIB/RAC.322WCDIE)"
  },
  {
    id: "hitachi-split-1-8t-inv-3star-rak-v322pcdist-rac-322wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "RAK.V322PCDIST/RAC.322WCDIE",
    price: 50400,
    mrp: 76990,
    coolingCapacity: "6340 WT",
    indoorUnitDimensions: "W-37.4\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Izen 3500STXL High-End Inverter Series",
      "Cooling Capacity 6340 WT",
      "4-Way Auto Swing with Concealed Digital Display",
      "FrostWash Self Cleaning System",
      "Super Cool Mode for Immediate Relief"
    ],
    image: "/lovable-uploads/hitachi/RAK.G512PCAISF-RAC.512WCAIE/2.png",
    images: [
      "/lovable-uploads/hitachi/RAK.G512PCAISF-RAC.512WCAIE/2.png",
      "/lovable-uploads/hitachi/RAK.G512PCAISF-RAC.512WCAIE/3.webp"
    ],
    description: "HITACHI 1.8T INVERTER 3 STAR SPLIT AC R32 GAS - IZEN 3500STXL (RAK.V322PCDIST/RAC.322WCDIE)"
  },
  {
    id: "hitachi-split-2-0t-inv-3star-rak-y324pcdisl-rac-324wcdie",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "RAK.Y324PCDISL/RAC.324WCDIE",
    price: 52400,
    mrp: 83990,
    coolingCapacity: "7400 WT",
    indoorUnitDimensions: "W-41.3\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Sumo 3700XXL Heavy Duty 2.0 Ton Inverter",
      "Extraordinary Cooling Output 7400 WT",
      "Wi-Fi Connectivity & Alexa / Google Voice Command",
      "4-Way Motorized Swing & Digital Display",
      "Dual Rotary Inverter Compressor for Large Living Spaces"
    ],
    image: "/lovable-uploads/hitachi/G324PCBISF/1.webp",
    images: [
      "/lovable-uploads/hitachi/G324PCBISF/1.webp",
      "/lovable-uploads/hitachi/G324PCBISF/2.webp"
    ],
    description: "HITACHI 2.0T INVERTER 3 STAR SPLIT AC R32 GAS - SUMO 3700XXL (WI-FI VOICE COMMAND)"
  },
  {
    id: "hitachi-split-1-8t-inv-3star-hotcold-rmrg422hfxo-cm422hfxo",
    type: "split",
    brand: "hitachi",
    inverter: "inverter",
    tonnage: "1.8T",
    starRating: "3★",
    modelNumber: "RMRG422HFXO/CM422HFXO",
    price: 59600,
    mrp: 87500,
    coolingCapacity: "6400 WT",
    indoorUnitDimensions: "W-39.3\" X H-11.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Shizen 4100XHP All-Weather Hot & Cold Dual Heat Pump",
      "Cooling & Heating Capacity 6400 WT",
      "39.3\" Indoor Unit with Auto Defrost & Heating",
      "FrostWash Technology & Air Purifying Micro Mesh",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/hitachi/product-jpeg.jpg",
    images: [
      "/lovable-uploads/hitachi/product-jpeg.jpg",
      "/lovable-uploads/hitachi/E518PCBIB/1.png"
    ],
    description: "HITACHI 1.8T INVERTER 3 STAR SPLIT AC HOT & COLD R32 GAS - SHIZEN 4100XHP (RMRG422HFXO/CM422HFXO)"
  },
  {
    id: "hitachi-split-1-8t-noninv-1star-rak-b322pcaiba1-rac-222wca",
    type: "split",
    brand: "hitachi",
    inverter: "non-inverter",
    tonnage: "1.8T",
    starRating: "1★",
    modelNumber: "RAK.B322PCAIBA1/RAC.222WCA",
    price: 48000,
    mrp: 67300,
    coolingCapacity: "6350 WT",
    indoorUnitDimensions: "W-41.3\" X H-11.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:62bf63be-2126-4e5b-8667-f0afbacc4ec6",
    features: [
      "Senpai 3200FL Commercial Non-Inverter Workhorse",
      "Cooling Capacity 6350 WT",
      "41.3\" Wide Body with 4-Way Auto Swing",
      "High Ambient Tropical Rotary Compressor",
      "100% Inner Grooved Copper Tubing"
    ],
    image: "/lovable-uploads/hitachi/B318PCAIBA/1.jpg",
    images: [
      "/lovable-uploads/hitachi/B318PCAIBA/1.jpg",
      "/lovable-uploads/hitachi/B318PCAIBA/2.webp"
    ],
    description: "HITACHI 1.8T (NON INVERTER) 1 STAR SPLIT AC R32 GAS - SENPAI 3200FL (RAK.B322PCAIBA1/RAC.222WCA)"
  },
  {
    id: "blue-star-split-1t-inv-5star-ia512dxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "IA512DXU",
    price: 36800,
    mrp: 61000,
    coolingCapacity: "3500 WT",
    indoorUnitDimensions: "W-37\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:bb8e213b-9b9b-4392-b864-5c64210a1ae8",
    features: [
      "5 Star Inverter High Energy Efficiency DXU Series",
      "Cooling Capacity 3500 WT",
      "Precision Cooling Technology with 0.5°C Control",
      "100% Copper Condenser with Anti-Corrosive Blue Fins",
      "R32 Eco-Friendly Refrigerant"
    ],
    image: "/lovable-uploads/bluestar/512TNURS/1.webp",
    images: [
      "/lovable-uploads/bluestar/512TNURS/1.webp",
      "/lovable-uploads/bluestar/512TNURS/2.webp"
    ],
    description: "BLUE STAR 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - IA512DXU"
  },
  {
    id: "blue-star-split-1t-inv-5star-ia512txu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "IA512TXU",
    price: 36800,
    mrp: 61000,
    coolingCapacity: "3600 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5ed1b580-e3f8-4d94-86fd-ec124f4f2101",
    features: [
      "TXU Flagship 5 Star Inverter Series",
      "Cooling Capacity 3600 WT",
      "Turbo Cool Fast Chilling Mode",
      "Self Clean Technology & Acoustic Compressor Jacket",
      "Hidden Temperature Display"
    ],
    image: "/lovable-uploads/bluestar/512TNU/1.webp",
    images: [
      "/lovable-uploads/bluestar/512TNU/1.webp",
      "/lovable-uploads/bluestar/512TNU/2.webp"
    ],
    description: "BLUE STAR 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - IA512TXU"
  },
  {
    id: "blue-star-split-1t-inv-5star-ia512exu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "IA512EXU",
    price: 36800,
    mrp: 61000,
    coolingCapacity: "3600 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:4fd8c16d-1055-4b7c-a6a5-183cffc043e9",
    features: [
      "EXU Heavy Duty 5 Star Inverter",
      "Cooling Capacity 3600 WT",
      "Brushless DC (BLDC) Motor for Ultra-Quiet Operation",
      "Stabilizer-Free Operation (160V - 270V)",
      "Dust Filter with De-Dust Mechanism"
    ],
    image: "/lovable-uploads/bluestar/37000/1.jpg",
    images: [
      "/lovable-uploads/bluestar/37000/1.jpg",
      "/lovable-uploads/bluestar/37000/2.webp"
    ],
    description: "BLUE STAR 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - IA512EXU"
  },
  {
    id: "blue-star-split-1t-inv-5star-ia512pxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "5★",
    modelNumber: "IA512PXU",
    price: 36800,
    mrp: 61000,
    coolingCapacity: "3600 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:b20e9894-f587-4776-b263-235c12e069e0",
    features: [
      "PXU Premium 5 Star Inverter Series",
      "Cooling Capacity 3600 WT",
      "4-in-1 Convertible Cooling Mode",
      "Eco Mode for Ultra Low Power Consumption",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/bluestar/512TNURS/2.webp",
    images: [
      "/lovable-uploads/bluestar/512TNURS/2.webp",
      "/lovable-uploads/bluestar/512TNURS/3.webp"
    ],
    description: "BLUE STAR 1.0T INVERTER 5 STAR SPLIT AC R32 GAS - IA512PXU"
  },
  {
    id: "blue-star-split-1t-inv-3star-ia312dxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "IA312DXU",
    price: 32400,
    mrp: 49000,
    coolingCapacity: "3600 WT",
    indoorUnitDimensions: "W-33.3\" X H-11.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2d431dd7-a737-4569-bb43-7379a1551abf",
    features: [
      "DXU 3 Star High Efficiency Inverter",
      "Cooling Capacity 3600 WT",
      "Comfort Sleep Mode with Hidden Display",
      "100% Copper Condenser with Anti-Corrosive Fins",
      "R32 Eco Refrigerant"
    ],
    image: "/lovable-uploads/bluestar/312TKU/1.webp",
    images: [
      "/lovable-uploads/bluestar/312TKU/1.webp",
      "/lovable-uploads/bluestar/312TKU/2.webp"
    ],
    description: "BLUE STAR 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - IA312DXU"
  },
  {
    id: "blue-star-split-1t-inv-3star-ia312txu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.0T",
    starRating: "3★",
    modelNumber: "IA312TXU",
    price: 32400,
    mrp: 49000,
    coolingCapacity: "3517 WT",
    indoorUnitDimensions: "W-32.99\" X H-11.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:58c18019-c762-4c9f-9124-c7e1c50c9f16",
    features: [
      "TXU Series 3 Star Inverter",
      "Cooling Capacity 3517 WT",
      "Turbo Cool Fast Drop Ambient",
      "Anti-Bacterial Silver Ion Filter",
      "Compact Modern Chassis"
    ],
    image: "/lovable-uploads/bluestar/312TNU/1.webp",
    images: [
      "/lovable-uploads/bluestar/312TNU/1.webp",
      "/lovable-uploads/bluestar/312TNU/2.webp"
    ],
    description: "BLUE STAR 1.0T INVERTER 3 STAR SPLIT AC R32 GAS - IA312TXU"
  },
  {
    id: "blue-star-split-1t-noninv-2star-fa212dxu",
    type: "split",
    brand: "blue-star",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "2★",
    modelNumber: "FA212DXU",
    price: 34200,
    mrp: 42600,
    coolingCapacity: "3400 WT",
    indoorUnitDimensions: "W-33.3\" X H-11.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0144780b-8e21-44c5-91b0-52b44b9d1c37",
    features: [
      "Reliable Fixed-Speed Non-Inverter Split",
      "Cooling Capacity 3400 WT",
      "Heavy Tropical Rotary Compressor",
      "Self Diagnosis & Auto Restart",
      "100% Copper Tubes"
    ],
    image: "/lovable-uploads/bluestar/28891/1.jpg",
    images: [
      "/lovable-uploads/bluestar/28891/1.jpg",
      "/lovable-uploads/bluestar/28891/2.jpg"
    ],
    description: "BLUE STAR 1.0T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - FA212DXU"
  },
  {
    id: "blue-star-split-1t-noninv-2star-fa212txu",
    type: "split",
    brand: "blue-star",
    inverter: "non-inverter",
    tonnage: "1.0T",
    starRating: "2★",
    modelNumber: "FA212TXU",
    price: 34200,
    mrp: 42600,
    coolingCapacity: "3400 WT",
    indoorUnitDimensions: "W-32.99\" X H-11.8\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0afb7e97-37c7-4bbe-babe-4442e360b966",
    features: [
      "High Durability Non-Inverter Split",
      "Cooling Capacity 3400 WT",
      "Hydrophilic Blue Fin Anti-Rust Coating",
      "Fast Cool Mode & Eco Gas R32",
      "Long Life Galvanized Outdoor Cabinet"
    ],
    image: "/lovable-uploads/bluestar/28891/2.jpg",
    images: [
      "/lovable-uploads/bluestar/28891/2.jpg",
      "/lovable-uploads/bluestar/28891/3.jpg"
    ],
    description: "BLUE STAR 1.0T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - FA212TXU"
  },
  {
    id: "blue-star-split-1-5t-inv-5star-ia518exu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "IA518EXU",
    price: 46500,
    mrp: 74000,
    coolingCapacity: "5150 WT",
    indoorUnitDimensions: "W-41.5\" X H-12.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/link/spaces/urn:aaid:sc:AP:c357d43c-853d-4504-a776-49561bc127cb",
    features: [
      "EXU Flagship 5 Star Energy Efficiency Inverter",
      "Cooling Capacity 5150 WT",
      "41.5\" Wide Chassis with High Volume Air Throw",
      "Dual Rotor Inverter Compressor",
      "PM2.5 Filter & Self Clean Operation"
    ],
    image: "/lovable-uploads/bluestar/518NNUR/1.webp",
    images: [
      "/lovable-uploads/bluestar/518NNUR/1.webp",
      "/lovable-uploads/bluestar/518NNUR/2.webp"
    ],
    description: "BLUE STAR 1.5T INVERTER 5 STAR SPLIT AC R32 GAS - IA518EXU"
  },
  {
    id: "blue-star-split-1-5t-inv-5star-ia518pxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "IA518PXU",
    price: 46500,
    mrp: 74000,
    coolingCapacity: "5150 WT",
    indoorUnitDimensions: "W-41\" X H-12.4\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:d72bcb76-364a-44b6-a231-8ba3590bf0ee",
    features: [
      "PXU 5 Star Convertible Inverter Split",
      "Cooling Capacity 5150 WT",
      "5-in-1 Convertible Multi-Capacity Modes",
      "Quiet Comfort 21dB Night Mode",
      "R32 Green Gas with 100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/bluestar/518TNURS/1.jpg",
    images: [
      "/lovable-uploads/bluestar/518TNURS/1.jpg",
      "/lovable-uploads/bluestar/518TNURS/2.jpg"
    ],
    description: "BLUE STAR 1.5T INVERTER 5 STAR SPLIT AC R32 GAS - IA518PXU"
  },
  {
    id: "blue-star-split-1-5t-inv-5star-ia518dxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "IA518DXU",
    price: 46500,
    mrp: 74000,
    coolingCapacity: "5150 WT",
    indoorUnitDimensions: "W-43.7\" X H-13.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:bb8e213b-9b9b-4392-b864-5c64210a1ae8",
    features: [
      "DXU Extra Wide 43.7\" High Output Inverter",
      "Cooling Capacity 5150 WT",
      "Heavy Tropical Rotary Compressor",
      "Precision Temperature Setting (0.5°C steps)",
      "Anti-Corrosive Blue Fins on Indoor & Outdoor"
    ],
    image: "/lovable-uploads/bluestar/518NNUR/2.webp",
    images: [
      "/lovable-uploads/bluestar/518NNUR/2.webp",
      "/lovable-uploads/bluestar/518NNUR/3.webp"
    ],
    description: "BLUE STAR 1.5T INVERTER 5 STAR SPLIT AC R32 GAS - IA518DXU"
  },
  {
    id: "blue-star-split-1-5t-inv-5star-ia518txu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "IA518TXU",
    price: 46500,
    mrp: 74000,
    coolingCapacity: "5100 WT",
    indoorUnitDimensions: "W-43.9\" X H-13.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5ed1b580-e3f8-4d94-86fd-ec124f4f2101",
    features: [
      "TXU Series 5 Star Heavy Inverter",
      "Cooling Capacity 5100 WT",
      "Extra Wide 43.9\" Chassis for Immediate Comfort",
      "Turbo Cool & Hidden Display",
      "100% Copper Condenser"
    ],
    image: "/lovable-uploads/bluestar/518TNURS/2.jpg",
    images: [
      "/lovable-uploads/bluestar/518TNURS/2.jpg",
      "/lovable-uploads/bluestar/518TNURS/3.jpg"
    ],
    description: "BLUE STAR 1.5T INVERTER 5 STAR SPLIT AC R32 GAS - IA518TXU"
  },
  {
    id: "blue-star-split-1-5t-inv-5star-wifi-ia518xus",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "5★",
    modelNumber: "IA518XUS",
    price: 48500,
    mrp: 76000,
    coolingCapacity: "5150 WT",
    indoorUnitDimensions: "W-43.9\" X H-13.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:892fd86b-5112-40a0-bd41-3e72ed16958c",
    features: [
      "Smart Wi-Fi Connected IoT AC (Google Home & Alexa Voice Control)",
      "5 Star High Energy Efficiency Inverter",
      "Cooling Capacity 5150 WT",
      "Smart App Scheduling & Energy Consumption Tracking",
      "Wide 43.9\" Air Intake Louver"
    ],
    image: "/lovable-uploads/bluestar/518NNUR/3.webp",
    images: [
      "/lovable-uploads/bluestar/518NNUR/3.webp",
      "/lovable-uploads/bluestar/518NNUR/1.webp"
    ],
    description: "BLUE STAR 1.5T INVERTER 5 STAR SMART WI-FI SPLIT AC R32 GAS - IA518XUS"
  },
  {
    id: "blue-star-split-1-4t-inv-3star-ia317pxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.4T",
    starRating: "3★",
    modelNumber: "IA317PXU",
    price: 34800,
    mrp: 52000,
    coolingCapacity: "4750 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:5a4ca071-6a3b-4276-a26f-ed1413d552f8",
    features: [
      "Smart Sized 1.4 Ton Inverter for Medium Bedrooms",
      "Cooling Capacity 4750 WT",
      "37.4\" Indoor Unit with Turbo Mode",
      "Dual Protection Anti-Corrosion Coating",
      "R32 Green Gas"
    ],
    image: "/lovable-uploads/bluestar/318TKU/1.webp",
    images: [
      "/lovable-uploads/bluestar/318TKU/1.webp",
      "/lovable-uploads/bluestar/318TKU/2.webp"
    ],
    description: "BLUE STAR 1.4T INVERTER 3 STAR SPLIT AC R32 GAS - IA317PXU"
  },
  {
    id: "blue-star-split-1-5t-inv-3star-ia318exu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "IA318EXU",
    price: 36800,
    mrp: 60000,
    coolingCapacity: "5050 WT",
    indoorUnitDimensions: "W-37.8\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:f449c91a-7a43-482d-a53b-ecc68bf5320d",
    features: [
      "EXU 3 Star Inverter High Value Series",
      "Cooling Capacity 5050 WT",
      "Stabilizer-Free Operation",
      "Acoustic Compressor Insulation Jacket",
      "100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/bluestar/318TNU/1.webp",
    images: [
      "/lovable-uploads/bluestar/318TNU/1.webp",
      "/lovable-uploads/bluestar/318TNU/2.webp"
    ],
    description: "BLUE STAR 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - IA318EXU"
  },
  {
    id: "blue-star-split-1-5t-inv-3star-ia318dxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "IA318DXU",
    price: 36800,
    mrp: 60000,
    coolingCapacity: "5100 WT",
    indoorUnitDimensions: "W-37.8\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:2d431dd7-a737-4569-bb43-7379a1551abf",
    features: [
      "DXU 3 Star Inverter with Precision Cooling",
      "Cooling Capacity 5100 WT",
      "Turbo Cool & Hidden Display",
      "Anti-Freeze Thermostat",
      "R32 Eco Refrigerant"
    ],
    image: "/lovable-uploads/bluestar/318TKU/2.webp",
    images: [
      "/lovable-uploads/bluestar/318TKU/2.webp",
      "/lovable-uploads/bluestar/318TKU/3.webp"
    ],
    description: "BLUE STAR 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - IA318DXU"
  },
  {
    id: "blue-star-split-1-5t-inv-3star-ia318txu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "1.5T",
    starRating: "3★",
    modelNumber: "IA318TXU",
    price: 36800,
    mrp: 60000,
    coolingCapacity: "5200 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:58c18019-c762-4c9f-9124-c7e1c50c9f16",
    features: [
      "TXU 3 Star High Capacity Inverter",
      "High Cooling Capacity 5200 WT",
      "Turbo Chilling Feature",
      "Self Diagnostics & Comfort Sleep",
      "Inner-Grooved Copper Condenser"
    ],
    image: "/lovable-uploads/bluestar/318TNU/2.webp",
    images: [
      "/lovable-uploads/bluestar/318TNU/2.webp",
      "/lovable-uploads/bluestar/318TNU/3.webp"
    ],
    description: "BLUE STAR 1.5T INVERTER 3 STAR SPLIT AC R32 GAS - IA318TXU"
  },
  {
    id: "blue-star-split-1-5t-noninv-2star-fa218txu",
    type: "split",
    brand: "blue-star",
    inverter: "non-inverter",
    tonnage: "1.5T",
    starRating: "2★",
    modelNumber: "FA218TXU",
    price: 39800,
    mrp: 50700,
    coolingCapacity: "5275 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0afb7e97-37c7-4bbe-babe-4442e360b966",
    features: [
      "Heavy Commercial Non-Inverter Workhorse",
      "Cooling Capacity 5275 WT",
      "High Ambient Rotary Compressor",
      "Anti-Corrosion Blue Fin Coating",
      "R32 Gas with High Efficiency"
    ],
    image: "/lovable-uploads/bluestar/37000/2.webp",
    images: [
      "/lovable-uploads/bluestar/37000/2.webp",
      "/lovable-uploads/bluestar/37000/3.webp"
    ],
    description: "BLUE STAR 1.5T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - FA218TXU"
  },
  {
    id: "blue-star-split-2-0t-inv-5star-ia522gxus",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "IA522GXUS",
    price: 58900,
    mrp: 90500,
    coolingCapacity: "6200 WT",
    indoorUnitDimensions: "W-50.2\" X H-15\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:ad067e7f-4e75-4a41-a77e-7f35a4c08556",
    features: [
      "Gigantic 50.2\" Indoor Evaporator Unit",
      "5 Star Energy Efficiency Inverter",
      "Cooling Capacity 6200 WT",
      "Massive Air Delivery for Commercial Halls & Large Living Rooms",
      "R32 Green Refrigerant & Smart Wi-Fi Ready"
    ],
    image: "/lovable-uploads/bluestar/524TKUR/1.webp",
    images: [
      "/lovable-uploads/bluestar/524TKUR/1.webp",
      "/lovable-uploads/bluestar/524TKUR/2.webp"
    ],
    description: "BLUE STAR 2.0T INVERTER 5 STAR SPLIT AC R32 GAS - IA522GXUS"
  },
  {
    id: "blue-star-split-2-0t-inv-5star-ia522uxus",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "5★",
    modelNumber: "IA522UXUS",
    price: 58900,
    mrp: 90500,
    coolingCapacity: "6200 WT",
    indoorUnitDimensions: "W-50.2\" X H-15\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:1a52555c-9436-48dc-a1ce-f1d1bad0e74d",
    features: [
      "UXUS Flagship 2.0 Ton 5 Star Inverter",
      "Cooling Capacity 6200 WT",
      "Extra Large 50.2\" Body for Enormous Air Throw",
      "Dual Inverter Tropical Compressor",
      "Self Cleaning Mode & 100% Copper Coil"
    ],
    image: "/lovable-uploads/bluestar/524TKUR/2.webp",
    images: [
      "/lovable-uploads/bluestar/524TKUR/2.webp",
      "/lovable-uploads/bluestar/524TKUR/3.webp"
    ],
    description: "BLUE STAR 2.0T INVERTER 5 STAR SPLIT AC R32 GAS - IA522UXUS"
  },
  {
    id: "blue-star-split-2-0t-inv-3star-ia322dxu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "IA322DXU",
    price: 48500,
    mrp: 78000,
    coolingCapacity: "6400 WT",
    indoorUnitDimensions: "W-43.7\" X H-13.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:0eea8512-c722-44b1-9f93-31cc1fac546b",
    features: [
      "DXU 2.0 Ton High Power Inverter",
      "High Cooling Capacity 6400 WT",
      "43.7\" Wide Chassis with Precision Temperature Control",
      "Heavy Duty Inner Grooved Copper Condenser",
      "R32 Green Refrigerant"
    ],
    image: "/lovable-uploads/bluestar/324DNU/1.webp",
    images: [
      "/lovable-uploads/bluestar/324DNU/1.webp",
      "/lovable-uploads/bluestar/324DNU/2.webp"
    ],
    description: "BLUE STAR 2.0T INVERTER 3 STAR SPLIT AC R32 GAS - IA322DXU"
  },
  {
    id: "blue-star-split-2-0t-inv-3star-ia322txu",
    type: "split",
    brand: "blue-star",
    inverter: "inverter",
    tonnage: "2.0T",
    starRating: "3★",
    modelNumber: "IA322TXU",
    price: 48500,
    mrp: 78000,
    coolingCapacity: "6250 WT",
    indoorUnitDimensions: "W-37.4\" X H-12.6\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:25128b3b-08f9-4609-b292-ca1f10282753",
    features: [
      "TXU 2.0 Ton High Output Inverter",
      "Cooling Capacity 6250 WT",
      "Turbo Chilling Action",
      "Self Clean Feature & Anti-Bacterial Filter",
      "100% Copper Heat Exchanger"
    ],
    image: "/lovable-uploads/bluestar/324TKU/1.webp",
    images: [
      "/lovable-uploads/bluestar/324TKU/1.webp",
      "/lovable-uploads/bluestar/324TKU/2.webp"
    ],
    description: "BLUE STAR 2.0T INVERTER 3 STAR SPLIT AC R32 GAS - IA322TXU"
  },
  {
    id: "blue-star-split-2-0t-noninv-2star-fa222dxu",
    type: "split",
    brand: "blue-star",
    inverter: "non-inverter",
    tonnage: "2.0T",
    starRating: "2★",
    modelNumber: "FA222DXU",
    price: 53400,
    mrp: 59000,
    coolingCapacity: "6250 WT",
    indoorUnitDimensions: "W-43.7\" X H-13.2\"",
    gasType: "R32",
    productUrl: "https://acrobat.adobe.com/id/urn:aaid:sc:AP:787d1260-aed9-4154-83a4-5c1f23f8aea4",
    features: [
      "Heavy Commercial Non-Inverter 2.0 Ton Unit",
      "Cooling Capacity 6250 WT",
      "Wide 43.7\" High CFM Air Dispersal Profile",
      "High Ambient Rotary Compressor",
      "R32 Eco Refrigerant with Heavy Gauge Copper"
    ],
    image: "/lovable-uploads/bluestar/324DNU/2.webp",
    images: [
      "/lovable-uploads/bluestar/324DNU/2.webp",
      "/lovable-uploads/bluestar/324DNU/3.webp"
    ],
    description: "BLUE STAR 2.0T (NON INVERTER) 2 STAR SPLIT AC R32 GAS - FA222DXU"
  }
];

// Helper functions for filtering products
export const getProductsByType = (type: ACType): ACProduct[] => {
  return acProducts.filter((product) => product.type === type);
};

export const getProductsByTypeAndBrand = (
  type: ACType,
  brand: Brand
): ACProduct[] => {
  return acProducts.filter(
    (product) => product.type === type && product.brand === brand
  );
};

export const getProductsByTypeAndBrandAndInverter = (
  type: ACType,
  brand: Brand,
  inverter: InverterType
): ACProduct[] => {
  return acProducts.filter(
    (product) =>
      product.type === type &&
      product.brand === brand &&
      product.inverter === inverter
  );
};

export const getFullyFilteredProducts = (
  type: ACType,
  brand: Brand,
  inverter: InverterType,
  tonnage: string,
  starRating: string
): ACProduct[] => {
  return acProducts.filter(
    (product) =>
      product.type === type &&
      product.brand === brand &&
      product.inverter === inverter &&
      product.tonnage === tonnage &&
      product.starRating === starRating
  );
};
// acProducts.forEach((product, index) => {
//   if (product.mrp === undefined) {
//     console.log(`Product at index ${index} is missing the 'mrp' property. id: ${product.id}`);
//   }
// });

// Get available options for each step based on previous selections
export const getAvailableBrands = (type: ACType): Brand[] => {
  const products = getProductsByType(type);
  const brandSet = new Set<Brand>();
  products.forEach((product) => brandSet.add(product.brand));
  return Array.from(brandSet);
};

export const getAvailableInverterTypes = (
  type: ACType,
  brand: Brand
): InverterType[] => {
  const products = getProductsByTypeAndBrand(type, brand);
  const inverterSet = new Set<InverterType>();
  products.forEach((product) => inverterSet.add(product.inverter));
  return Array.from(inverterSet);
};

export const getAvailableTonnage = (
  type: ACType,
  brand: Brand,
  inverter: InverterType
): string[] => {
  const products = getProductsByTypeAndBrandAndInverter(type, brand, inverter);
  const tonnageSet = new Set<string>();
  products.forEach((product) => tonnageSet.add(product.tonnage));
  return Array.from(tonnageSet);
};

export const getAvailableStarRatings = (
  type: ACType,
  brand: Brand,
  inverter: InverterType,
  tonnage: string
): string[] => {
  const products = acProducts.filter(
    (product) =>
      product.type === type &&
      product.brand === brand &&
      product.inverter === inverter &&
      product.tonnage === tonnage
  );

  const starSet = new Set<string>();
  products.forEach((product) => starSet.add(product.starRating));
  return Array.from(starSet);
};
