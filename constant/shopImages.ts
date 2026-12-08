export const shopImages = {
  "Island Café": require("@/assets/images/fiji-flavours.png"),
  "Fiji Flavours Restaurant": require("@/assets/images/fiji-flavours.png"),
  "The Gourmet Kitchen": require("@/assets/images/gourmet-kitchen.png"),
  "Suva City Mall": require("@/assets/images/suva-city-mall.png"),
  "Island Beauty Spa": require("@/assets/images/island-beauty-spa.png"),
  "Fiji Travel & Tours": require("@/assets/images/fiji-travel.png"),
  "Spice Island Café": require("@/assets/images/spice-island.png"),
} as const;

export type ShopName = keyof typeof shopImages;

export const unopenedGiftImage = require("@/assets/images/splash-pattern.png");

export const walletShopImages: Record<ShopName, number> = {
  "Island Café": require("@/assets/images/wallet-fiji-flavours.jpg"),
  "Fiji Flavours Restaurant": require("@/assets/images/wallet-fiji-flavours.jpg"),
  "The Gourmet Kitchen": require("@/assets/images/wallet-gourmet-kitchen.jpg"),
  "Suva City Mall": require("@/assets/images/wallet-suva-mall.jpg"),
  "Island Beauty Spa": require("@/assets/images/wallet-island-spa.jpg"),
  "Fiji Travel & Tours": require("@/assets/images/wallet-fiji-travel.jpg"),
  "Spice Island Café": require("@/assets/images/wallet-spice-island.jpg"),
};
