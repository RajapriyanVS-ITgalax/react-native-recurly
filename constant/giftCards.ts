import type { ShopName } from "@/constant/shopImages";

export type GiftCardStatus = "Purchased" | "Received" | "Gifted" | "Redeemed";

export type GiftCard = {
  id: string;
  shop: ShopName;
  status: GiftCardStatus;
  amount: number;
  code: string;
  expiry?: string;
  unopened?: boolean;
};

export const giftCards: GiftCard[] = [
  { id: "1", shop: "Island Café", status: "Received", amount: 50, code: "4821", unopened: true },
  { id: "2", shop: "Island Café", status: "Purchased", amount: 50, code: "9012", expiry: "11/2027" },
  { id: "3", shop: "Island Café", status: "Purchased", amount: 50, code: "9013" },
  { id: "4", shop: "Fiji Flavours Restaurant", status: "Received", amount: 30, code: "4822" },
  { id: "5", shop: "The Gourmet Kitchen", status: "Gifted", amount: 75, code: "4823" },
  { id: "6", shop: "Suva City Mall", status: "Redeemed", amount: 20, code: "4824" },
  { id: "7", shop: "Fiji Travel & Tours", status: "Purchased", amount: 100, code: "4825" },
  { id: "8", shop: "Island Beauty Spa", status: "Received", amount: 50, code: "4826" },
  { id: "9", shop: "Spice Island Café", status: "Purchased", amount: 25, code: "4827" },
  { id: "10", shop: "Suva City Mall", status: "Received", amount: 100, code: "4828" },
  { id: "11", shop: "Fiji Flavours Restaurant", status: "Purchased", amount: 50, code: "4829" },
  { id: "12", shop: "Island Beauty Spa", status: "Received", amount: 75, code: "4830" },
  { id: "13", shop: "The Gourmet Kitchen", status: "Purchased", amount: 50, code: "4831" },
  { id: "14", shop: "Spice Island Café", status: "Received", amount: 30, code: "4832" },
  { id: "15", shop: "Fiji Travel & Tours", status: "Gifted", amount: 100, code: "4833" },
  { id: "16", shop: "Suva City Mall", status: "Redeemed", amount: 40, code: "4834" },
];

