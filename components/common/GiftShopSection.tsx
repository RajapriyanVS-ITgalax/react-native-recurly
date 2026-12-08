import { SectionHeading } from "@/components/common/SharedSections";
import { useAppTheme } from "@/components/common/AppTheme";
import { shopImages } from "@/constant/shopImages";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const shops = [
  {
    name: "Fiji Flavours Restaurant",
    initials: "FF",
    category: "Food & Dining",
    range: "FJ$ 10 – 100",
    color: "#ed8418",
    image: shopImages["Fiji Flavours Restaurant"],
    favorite: true,
  },
  {
    name: "The Gourmet Kitchen",
    initials: "GK",
    category: "Food & Dining",
    range: "FJ$ 10 – 100",
    color: "#28548d",
    image: shopImages["The Gourmet Kitchen"],
    favorite: false,
  },
  {
    name: "Suva City Mall",
    initials: "SC",
    category: "Shopping",
    range: "FJ$ 20 – 200",
    color: "#16a192",
    image: shopImages["Suva City Mall"],
    favorite: true,
  },
  {
    name: "Island Beauty Spa",
    initials: "IB",
    category: "Lifestyle",
    range: "FJ$ 25 – 150",
    color: "#df4d5b",
    image: shopImages["Island Beauty Spa"],
    favorite: true,
  },
  {
    name: "Fiji Travel & Tours",
    initials: "FT",
    category: "Lifestyle",
    range: "FJ$ 50 – 250",
    color: "#2b78d5",
    image: shopImages["Fiji Travel & Tours"],
    favorite: false,
  },
  {
    name: "Spice Island Café",
    initials: "SI",
    category: "Food & Dining",
    range: "FJ$ 10 – 80",
    color: "#ed8d19",
    image: shopImages["Spice Island Café"],
    favorite: false,
  },
] as const;

const categories = ["All", "Food & Dining", "Shopping", "Lifestyle"] as const;
type Category = (typeof categories)[number];

export const shopCount = shops.length;
export const shopCategoryCount = categories.length - 1;

const FavoritesContext = createContext<{
  favorites: string[];
  toggleFavorite: (name: string) => void;
} | null>(null);

export function ShopFavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(
    shops.filter((shop) => shop.favorite).map((shop) => shop.name),
  );

  function toggleFavorite(name: string) {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

function ShopCard({
  shop,
  favorite,
  onToggleFavorite,
}: {
  shop: (typeof shops)[number];
  favorite: boolean;
  onToggleFavorite: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.shop, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.photoContainer}>
        <Image source={shop.image} style={styles.photo} resizeMode="cover" />
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: favorite }}
          accessibilityLabel={`${favorite ? "Remove" : "Add"} ${shop.name} ${favorite ? "from" : "to"} wishlist`}
          onPress={onToggleFavorite}
          hitSlop={8}
          style={styles.heart}
        >
          <Ionicons
            name={favorite ? "heart" : "heart-outline"}
            size={18}
            color={favorite ? "#e64d56" : "#1d5272"}
          />
        </Pressable>
      </View>
      <View style={styles.shopDetails}>
        <View style={[styles.initials, { backgroundColor: shop.color }]}>
          <Text style={styles.initialsText}>{shop.initials}</Text>
        </View>
        <Text style={[styles.shopName, { color: colors.text }]} numberOfLines={2}>
          {shop.name}
        </Text>
        <Text style={[styles.shopMeta, { color: colors.muted }]} numberOfLines={2}>
          {shop.category} · {shop.range}
        </Text>
      </View>
    </View>
  );
}

export default function GiftShopSection({
  catalog = false,
  searchQuery = "",
}: {
  catalog?: boolean;
  searchQuery?: string;
}) {
  const [category, setCategory] = useState<Category>("All");
  const { colors } = useAppTheme();
  const favoriteState = useContext(FavoritesContext);
  if (!favoriteState) {
    throw new Error("GiftShopSection must be inside ShopFavoritesProvider");
  }
  const { favorites, toggleFavorite } = favoriteState;
  const query = searchQuery.trim().toLocaleLowerCase();
  const visibleShops = shops.filter(
    (shop) =>
      (category === "All" || shop.category === category) &&
      shop.name.toLocaleLowerCase().includes(query),
  );

  return (
    <View>
      {!catalog ? (
        <SectionHeading
          title="Recommended For You"
          subtitle=""
          action="View All"
          onAction={() => router.navigate("/shops")}
        />
      ) : null}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
      >
        {categories.map((item) => {
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: item === category }}
              onPress={() => setCategory(item)}
              style={[
                styles.category,
                { backgroundColor: colors.secondary },
                item === category && styles.selectedCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  { color: colors.text },
                  item === category && styles.selectedText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.grid}>
        {visibleShops.map((shop) => (
          <ShopCard
            key={shop.name}
            shop={shop}
            favorite={favorites.includes(shop.name)}
            onToggleFavorite={() => toggleFavorite(shop.name)}
          />
        ))}
      </View>
      {visibleShops.length === 0 ? (
        <Text style={[styles.empty, { color: colors.muted }]}>No shops found.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  categories: { gap: 8, paddingBottom: 14 },
  category: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#f8fbff",
    borderRadius: 20,
    paddingVertical: 5,
    paddingLeft: 13,
    paddingRight: 13,
  },
  selectedCategory: { backgroundColor: "#164b6c" },
  categoryText: { color: "#304c60", fontSize: 12, fontWeight: "600" },
  selectedText: { color: "#fff" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  shop: {
    width: "48%",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e6edf2",
    shadowColor: "#173a51",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  photoContainer: { position: "relative" },
  initials: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
    marginTop: -21,
    marginBottom: 5,
  },
  initialsText: { color: "#fff", fontWeight: "700", fontSize: 10 },
  heart: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 32,
    height: 32,
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  photo: { width: "100%", height: 100 },
  shopDetails: { paddingHorizontal: 10, paddingBottom: 10 },
  shopName: {
    color: "#164c6c",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 17,
  },
  shopMeta: { color: "#91a0ad", fontSize: 11, lineHeight: 15, marginTop: 3 },
  empty: { color: "#698395", fontSize: 14, paddingVertical: 20 },
});
