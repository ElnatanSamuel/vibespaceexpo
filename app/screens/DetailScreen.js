import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { icons, images } from "../../assets";
import useWishlistStore from "../../store/useWishlistStore";

const DetailScreen = ({ route, navigation }) => {
  const { vibe, fromTab = "HomeTab" } = route.params || {};

  const toggleWishlist = useWishlistStore((state) => state.toggle);
  const wishlistItems = useWishlistStore((state) => state.items);

  const moreFromData = [
    {
      id: "more-1",
      title: "Lorem ipsum",
      subtitle: "Lorem ipsum dolor · labore et",
      rating: "5.0",
      reviews: 22,
      image: images.card1,
    },
    {
      id: "more-2",
      title: "Lorem ipsum",
      subtitle: "Lorem ipsum dolor · labore et",
      rating: "5.0",
      reviews: 22,
      image: images.card2,
    },
    {
      id: "more-3",
      title: "Lorem ipsum",
      subtitle: "Lorem ipsum dolor · labore et",
      rating: "5.0",
      reviews: 22,
      image: images.card3,
    },
  ];

  const currentVibe = vibe || {
    id: "kuriftu",
    title: "Kuriftu Water Park",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    price: "3000 birr",
    imageSource: images.card1,
  };

  const isHeroFavourite = wishlistItems.some((v) => v.id === currentVibe.id);

  const handleToggleHeroWishlist = () => {
    toggleWishlist(currentVibe);
  };

  const handleTabPress = (targetTab) => {
    // Navigate back to the main tab navigator and switch tab
    navigation.navigate("Main", { screen: targetTab });
  };

  return (
    <View style={styles.safeArea}>
      <StatusBar hidden={true} backgroundColor="transparent" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentVibe?.imageSource ? (
          <Image
            source={currentVibe.imageSource}
            style={styles.heroImage}
            resizeMode="cover"
          />
        ) : null}

        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.iconButton}
          >
            <Image source={icons.back} style={{ width: 16, height: 16 }} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={handleToggleHeroWishlist}
          >
            <Image
              source={isHeroFavourite ? icons.favoritefill : icons.fav}
              style={{
                width: 18,
                height: 18,
                tintColor: isHeroFavourite ? "#087572" : "#000",
              }}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.detailCard}>
          <View style={styles.sheetHandleContainer}>
            <View style={styles.sheetHandle} />
          </View>

          <View style={styles.topRow}>
            <View style={styles.titleBlock}>
              <Text style={styles.title}>
                {vibe?.title || "Kuriftu water park"}
              </Text>
              <View style={styles.locationRow}>
                <Image
                  source={icons.maps}
                  style={{ width: 14, height: 14, marginRight: 4 }}
                />
                <Text style={styles.subtitle}>Kuriftu Resort</Text>
              </View>
            </View>

            <View style={styles.ratingBlock}>
              <View style={styles.ratingPill}>
                <Image
                  source={icons.star}
                  style={{ width: 12, height: 12, right: 2 }}
                />
                <Text style={styles.ratingValue}>5.0</Text>
              </View>
              <Text style={styles.reviewCount}>54 reviews</Text>
            </View>
          </View>

          <Text style={styles.description}>
            {vibe?.description ||
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis."}
          </Text>

          <Text style={styles.readMore}>Read more</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Buy now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Buy as a gift</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareButton}>
              <Image
                source={icons.share}
                style={{ width: 20, height: 20, bottom: 2 }}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.moreHeaderRow}>
            <Text style={styles.moreTitle}>More from Kuriftu</Text>
            <TouchableOpacity>
              <Text style={styles.moreSeeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.moreScroll}
          >
            {moreFromData.map((item) => {
              const inWishlist = wishlistItems.some((v) => v.id === item.id);
              return (
                <View key={item.id} style={styles.moreCard}>
                  <View style={styles.moreImageWrapper}>
                    <Image
                      source={item.image}
                      style={styles.moreCardImage}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      style={styles.moreFavBadge}
                      onPress={() => toggleWishlist(item)}
                    >
                      <Image
                        source={inWishlist ? icons.favoritefill : icons.fav}
                        style={{
                          width: 18,
                          height: 18,
                          tintColor: inWishlist ? "#087572" : "#111827",
                        }}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.moreCardBody}>
                    <View style={{ flex: 2 }}>
                      <Text style={styles.moreCardTitle}>{item.title}</Text>
                      <Text style={styles.moreCardSubtitle}>
                        {item.subtitle}
                      </Text>

                      <View style={styles.moreCardFooter}>
                        <View style={styles.moreRatingRow}>
                          <Image
                            source={icons.star}
                            style={{ width: 12, height: 12, marginRight: 2 }}
                          />
                          <Text style={styles.moreRatingText}>
                            {item.rating}
                          </Text>
                          <Text style={styles.moreReviewText}>
                            {" "}
                            {item.reviews} reviews
                          </Text>
                        </View>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={styles.moreCtaCircle}
                      onPress={() =>
                        navigation.push("Detail", {
                          vibe: {
                            ...item,
                            imageSource: item.image,
                          },
                          fromTab,
                        })
                      }
                    >
                      <Image source={icons.back} style={styles.moreCtaArrow} />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>

      <View style={styles.detailTabBar}>
        <TouchableOpacity
          style={styles.detailTabItem}
          onPress={() => handleTabPress("HomeTab")}
        >
          <Image
            source={fromTab === "HomeTab" ? icons.home : icons.exploreline}
            style={[
              styles.detailTabIcon,
              { tintColor: fromTab === "HomeTab" ? "#087572" : "#696969ff" },
            ]}
          />
          <Text
            style={[
              styles.detailTabLabel,
              { color: fromTab === "HomeTab" ? "#087572" : "#696969ff" },
            ]}
          >
            Explore
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.detailTabItem}
          onPress={() => handleTabPress("Favourite")}
        >
          <Image
            source={fromTab === "Favourite" ? icons.favoritefill : icons.fav}
            style={[
              styles.detailTabIcon,
              { tintColor: fromTab === "Favourite" ? "#087572" : "#696969ff" },
            ]}
          />
          <Text
            style={[
              styles.detailTabLabel,
              { color: fromTab === "Favourite" ? "#087572" : "#696969ff" },
            ]}
          >
            Wishlist
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.detailTabItem}
          onPress={() => handleTabPress("Wallet")}
        >
          <Image
            source={fromTab === "Wallet" ? icons.messagefill : icons.message}
            style={[
              styles.detailTabIcon,
              { tintColor: fromTab === "Wallet" ? "#087572" : "#696969ff" },
            ]}
          />
          <Text
            style={[
              styles.detailTabLabel,
              { color: fromTab === "Wallet" ? "#087572" : "#696969ff" },
            ]}
          >
            Friends
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.detailTabItem}
          onPress={() => handleTabPress("Offer")}
        >
          <Image
            source={fromTab === "Offer" ? icons.offerfill : icons.offer}
            style={[
              styles.detailTabIcon,
              { tintColor: fromTab === "Offer" ? "#087572" : "#696969ff" },
            ]}
          />
          <Text
            style={[
              styles.detailTabLabel,
              { color: fromTab === "Offer" ? "#087572" : "#696969ff" },
            ]}
          >
            Notification
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.detailTabItem}
          onPress={() => handleTabPress("Profile")}
        >
          <Image
            source={fromTab === "Profile" ? icons.profilefill : icons.profile}
            style={[
              styles.detailTabIcon,
              { tintColor: fromTab === "Profile" ? "#087572" : "#696969ff" },
            ]}
          />
          <Text
            style={[
              styles.detailTabLabel,
              { color: fromTab === "Profile" ? "#087572" : "#696969ff" },
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingBottom: 120,
  },
  heroImage: {
    width: "100%",
    height: 260,
  },
  headerRow: {
    position: "absolute",
    top: 24,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  iconButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
  },
  detailCard: {
    marginTop: -20,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  sheetHandleContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  sheetHandle: {
    width: 104,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D9D9D9",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 22,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#777879ff",
  },
  ratingBlock: {
    alignItems: "flex-end",
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#abababff",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 2,
    marginBottom: 6,
  },
  ratingStar: {
    fontSize: 12,
    marginRight: 4,
  },
  ratingValue: {
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
    top: 2,
  },
  reviewCount: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#4B5563",
    textDecorationLine: "underline",
    textDecorationStyle: "dashed",
  },
  description: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#4B5563",
    lineHeight: 18,
    marginTop: 12,
  },
  readMore: {
    marginTop: 8,
    marginBottom: 16,
    fontSize: 13,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
    textDecorationLine: "underline",
  },
  buttonRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  primaryButton: {
    width: 128,
    backgroundColor: "#087572",
    borderRadius: 999,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    borderColor: "#2AB28C",
    borderWidth: 1,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
  },
  shareButton: {
    width: 56,
    height: 56,
    borderRadius: 100,
    backgroundColor: "#087572",
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#2AB28C",
    borderWidth: 1,
  },
  shareIcon: {
    color: "#FFFFFF",
    fontSize: 20,
  },
  moreHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  moreTitle: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
  },
  moreSeeAll: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#000",
    textDecorationLine: "underline",
  },
  moreScroll: {
    paddingRight: 5,
    paddingLeft: 5,
    paddingBottom: 10,
  },
  moreCard: {
    width: 240,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    marginRight: 16,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },
  moreImageWrapper: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 10,
  },
  moreCardImage: {
    width: "100%",
    height: 140,
  },
  moreFavBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  moreFavIcon: {
    width: 18,
    height: 18,
    tintColor: "#111827",
  },
  moreCardBody: {
    paddingHorizontal: 2,
    paddingTop: 2,
    paddingBottom: 12,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },
  moreCardTitle: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
  },
  moreCardSubtitle: {
    fontSize: 10,
    fontFamily: "Poppins-Regular",
    color: "#6B7280",
    marginBottom: 2,
  },
  moreCardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  moreRatingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  moreRatingStar: {
    fontSize: 12,
    marginRight: 2,
  },
  moreRatingText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
  },
  moreReviewText: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#4B5563",
    marginLeft: 4,
  },
  moreCtaCircle: {
    width: 50,
    height: 50,
    borderRadius: 100,
    backgroundColor: "#087572",
    justifyContent: "center",
    alignItems: "center",
  },
  moreCtaArrow: {
    width: 14,
    height: 14,
    tintColor: "#FFFFFF",
    transform: [{ rotate: "180deg" }],
  },
  moreCtaIcon: {
    color: "#FFFFFF",
    fontSize: 18,
  },
  detailTabBar: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 0,
    height: 80,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 3.1,
    elevation: 10,
  },
  detailTabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  detailTabIcon: {
    width: 20,
    height: 20,
    marginBottom: 4,
  },
  detailTabLabel: {
    fontFamily: "Poppins-Regular",
    fontSize: 10,
  },
});

export default DetailScreen;
