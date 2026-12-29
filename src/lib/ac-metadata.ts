export interface ACProduct {
  id: string;
  type: ACType;
  brand: Brand;
  inverter: InverterType;
  tonnage: string;
  starRating: string;
  modelNumber: string;
  price: number;
  mrp?: number;
  features: string[];
  image: string;
  images: string[];
  description: string;
  coolingCapacity?: string;
  indoorUnitDimensions?: string;
  outdoorUnitDimensions?: string;
  productUrl?: string;
  gasType?: string;
  specialFeatures?: string[];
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
    image: "/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp",
  },
  {
    id: "window",
    name: "WINDOW AC",
    image: "/lovable-uploads/e9e6f48b-038f-4a14-9b10-baead8c7a7e8.webp",
  },
  {
    id: "one-way-cassette",
    name: "1-WAY CASSETTE AC",
    image: "/lovable-uploads/0c6a71d3-919c-4b3f-96dd-09055ff138b8.webp",
  },
  {
    id: "cassette",
    name: "4-WAY CASSETTE AC",
    image: "/lovable-uploads/7994dc55-fdbd-440b-8eca-97984f41f39b.webp",
  },
  {
    id: "multi-split",
    name: "MULTI AC",
    image: "/lovable-uploads/31389003-e760-4a88-b98d-1952c74143ec.webp",
  },
  {
    id: "geyser",
    name: "WATER GEYSER",
    image: "/lovable-uploads/geysers/venus-water-geyser.webp",
  },
];

export const brands: { id: Brand; name: string; logo: string }[] = [
  {
    id: "o-general",
    name: "O GENERAL",
    logo: "/lovable-uploads/1524253e-afab-4038-9a4e-2af8f24418c1.webp",
  },
  {
    id: "mitsubishi-heavy",
    name: "MITSUBISHI HEAVY INDUSTRIES",
    logo: "/lovable-uploads/2b6a0337-071e-49f0-8853-b8d4ad5c5f6d.webp",
  },
  {
    id: "mitsubishi-electric",
    name: "MITSUBISHI ELECTRIC",
    logo: "/lovable-uploads/97d42845-0d65-42cd-9e69-51af08f84088.webp",
  },
  {
    id: "mitsubishi-akabishi",
    name: "MITSUBISHI ELECTRIC AKABISHI",
    logo: "/lovable-uploads/97d42845-0d65-42cd-9e69-51af08f84088.webp",
  },
  {
    id: "daikin",
    name: "DAIKIN",
    logo: "/lovable-uploads/94100e13-1446-47ff-8bb4-4cd8fb95035f.webp",
  },
  {
    id: "panasonic",
    name: "PANASONIC",
    logo: "/lovable-uploads/43b71c61-896e-4271-a7b2-a9a165a9f892.webp",
  },
  {
    id: "blue-star",
    name: "BLUE STAR",
    logo: "/lovable-uploads/72002498-a99e-40af-8002-2a7eddb8ffc5.webp",
  },
  {
    id: "carrier",
    name: "CARRIER",
    logo: "/lovable-uploads/4e7ddae9-0f68-40af-a6e0-27ecaa0e02ca.webp",
  },
  {
    id: "hitachi",
    name: "HITACHI",
    logo: "/lovable-uploads/833f8e8e-835d-435d-9db4-82dc17c80ebb.webp",
  },
  {
    id: "lg",
    name: "LG",
    logo: "/lovable-uploads/19ec5cdd-688a-4aa4-8d7f-df035add0390.webp",
  },
  {
    id: "voltas",
    name: "VOLTAS",
    logo: "/lovable-uploads/8ff31e4e-43c0-4f22-ad82-55bca8c06340.webp",
  },
  {
    id: "hisense",
    name: "HISENSE",
    logo: "/lovable-uploads/47dd82e6-33be-4d8e-b007-32a8c50c3375.webp",
  },
  {
    id: "godrej",
    name: "GODREJ",
    logo: "/lovable-uploads/0695482c-4008-45c0-9890-f4ce6044eaab.webp",
  },
  {
    id: "lloyd",
    name: "LLOYD",
    logo: "/lovable-uploads/61f614fc-2d7d-41ac-8c3a-78da8cf34f77.webp",
  },
  {
    id: "vestar",
    name: "VESTAR",
    logo: "/lovable-uploads/f9296fe5-440f-4f69-93f6-77b88ffc76aa.webp",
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
