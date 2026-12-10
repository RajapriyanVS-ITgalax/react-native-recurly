import { shopImages } from "@/constant/shopImages";

export const shops = [
  { name: "Fiji Flavours Restaurant", initials: "FF", category: "Food & Dining", min: 10, max: 100, color: "#ed8418", image: shopImages["Fiji Flavours Restaurant"], favorite: true },
  { name: "The Gourmet Kitchen", initials: "GK", category: "Food & Dining", min: 10, max: 100, color: "#28548d", image: shopImages["The Gourmet Kitchen"], favorite: false },
  { name: "Suva City Mall", initials: "SC", category: "Shopping", min: 20, max: 200, color: "#16a192", image: shopImages["Suva City Mall"], favorite: true },
  { name: "Island Beauty Spa", initials: "IB", category: "Lifestyle", min: 25, max: 150, color: "#df4d5b", image: shopImages["Island Beauty Spa"], favorite: true },
  { name: "Fiji Travel & Tours", initials: "FT", category: "Lifestyle", min: 50, max: 250, color: "#2b78d5", image: shopImages["Fiji Travel & Tours"], favorite: false },
  { name: "Spice Island Café", initials: "SI", category: "Food & Dining", min: 10, max: 80, color: "#ed8d19", image: shopImages["Spice Island Café"], favorite: false },
] as const;
