import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import useWishlistStore from "../../store/useWishlistStore";
import CategoryChip from "../../components/CategoryChip";
import { icons } from "../../assets";

const wishlistCategories = ["Categories", "Adventure", "Relax", "Nightlife"];

const FavouriteScreen = () => {
  const navigation = useNavigation();
  const items = useWishlistStore((state) => state.items);
  const [activeCategory, setActiveCategory] = useState("Categories");

  const handleOpenDetail = (item) => {
    const parentNav = navigation.getParent?.() || navigation;
    parentNav.navigate("Detail", { vibe: item, fromTab: "Favourite" });
  };

  if (!items.length) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No favourites yet</Text>
        <Text style={styles.emptySubtitle}>
          Tap the heart on a vibe to add it to your wishlist.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerBlock}>
          <Text style={styles.screenTitle}>Vibe Wishlist</Text>
          <Text style={styles.screenSubtitle}>Categories in VibeSpace</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {wishlistCategories.map((label) => (
            <CategoryChip
              key={label}
              label={label}
              active={activeCategory === label}
              onPress={() => setActiveCategory(label)}
            />
          ))}
        </ScrollView>

        <View style={styles.searchCard}>
          <View style={styles.searchInner}>
            <Image source={icons.search} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#727272ff"
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Image source={icons.filter} style={styles.filterIcon} />
          </TouchableOpacity>
        </View>

        {items.map((item) => {
          const source = item.imageSource || item.image;
          return (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => handleOpenDetail(item)}
            >
              {source ? (
                <View style={styles.cardImageWrapper}>
                  <Image
                    source={source}
                    style={styles.cardImage}
                    resizeMode="cover"
                  />
                </View>
              ) : null}
              <View style={styles.cardRight}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                {item.description ? (
                  <Text
                    style={styles.cardSubtitle}
                    numberOfLines={3}
                    ellipsizeMode="tail"
                  >
                    {item.description}
                  </Text>
                ) : null}

                <View style={styles.cardTagRow}>
                  <View style={styles.pillTag}>
                    <Text style={styles.pillText}>Top Rated</Text>
                  </View>
                  <View style={styles.pillTagLight}>
                    <Text style={styles.pillText}>2w ago</Text>
                  </View>
                  <View style={styles.pillTagRating}>
                    <Image source={icons.star} style={styles.pillStar} />
                    <Text style={styles.pillRatingText}>5.0</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 24,
  },
  headerBlock: {
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  screenTitle: {
    fontSize: 24,
    fontFamily: "Poppins-SemiBold",
    color: "#087572",
  },
  screenSubtitle: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#79797aff",
  },
  categoriesRow: {
    paddingHorizontal: 10,
    paddingBottom: 12,
  },
  searchRow: {
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  searchLabel: {
    fontSize: 18,
    fontFamily: "Poppins-Regular",
    color: "#111827",
  },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 8,
    marginHorizontal: 16,
    marginBottom: 4,
  },
  searchInner: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  searchIcon: {
    width: 18,
    height: 18,
    tintColor: "#727272ff",
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#111827",
  },
  filterButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#087572",
    alignItems: "center",
    justifyContent: "center",
  },
  filterIcon: {
    width: 16,
    height: 16,
    tintColor: "#ffffff",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 10,
    marginBottom: 12,
    borderRadius: 24,
    padding: 8,
    borderWidth: 1,
    borderColor: "#2AB28C",
  },
  cardImageWrapper: {
    width: 110,
    height: 90,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 10,
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  cardRight: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#6B7280",
    marginBottom: 8,
  },
  cardTagRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  pillTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#E5F7F2",
    marginRight: 6,
  },
  pillTagLight: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#E5F7F2",
    marginRight: 6,
  },
  pillTagRating: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "#E5F7F2",
  },
  pillText: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#2AB28C",
  },
  pillStar: {
    width: 12,
    height: 12,
    tintColor: "#2AB28C",
    marginRight: 4,
  },
  pillRatingText: {
    fontSize: 11,
    fontFamily: "Poppins-SemiBold",
    color: "#2AB28C",
    top: 2,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    backgroundColor: "#FFFFFF",
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#6B7280",
    textAlign: "center",
  },
});

export default FavouriteScreen;
