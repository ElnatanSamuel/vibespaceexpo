import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  Animated,
  PanResponder,
  StatusBar,
} from "react-native";
import VibeCard from "../../components/VibeCard";
import CategoryChip from "../../components/CategoryChip";
import { icons, images } from "../../assets";

const categories = ["Categories", "Adventure", "Relax", "Nightlife", "Food"];

const SWIPE_DISTANCE = 120;

const vibeCards = [
  {
    id: "kuriftu",
    title: "Kuriftu Water Park",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    tagLeft: "Top Rated",
    tagRight: "Now",
    price: "3000 birr",
    imageSource: images.card1,
  },
  {
    id: "city",
    title: "City Night Vibes",
    description:
      "Experience the city lights and vibrant nightlife with curated vibes.",
    tagLeft: "Popular",
    tagRight: "Tonight",
    price: "2000 birr",
    imageSource: images.card2,
  },
  {
    id: "mountain",
    title: "Mountain Escape",
    description:
      "Breathe fresh air and unwind with a weekend escape to the hills.",
    tagLeft: "New",
    tagRight: "Deal",
    price: "2500 birr",
    imageSource: images.card3,
  },
];

const HomeScreen = ({ navigation }) => {
  const [activeCategory, setActiveCategory] = useState("Categories");
  const [activeIndex, setActiveIndex] = useState(0);
  const pan = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10,
      onPanResponderMove: (_, gestureState) => {
        pan.setValue(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx } = gestureState;
        const threshold = 60;
        let direction = 0;

        if (dx < -threshold) {
          direction = -1; // swipe left -> bring left card to front
        } else if (dx > threshold) {
          direction = 1; // swipe right -> bring right card to front
        }

        if (direction !== 0) {
          const target = direction === 1 ? -SWIPE_DISTANCE : SWIPE_DISTANCE;

          Animated.timing(pan, {
            toValue: target,
            duration: 180,
            useNativeDriver: true,
          }).start(() => {
            setActiveIndex((prevIndex) => {
              const nextIndex =
                (prevIndex + direction + vibeCards.length) % vibeCards.length;
              return nextIndex;
            });
            pan.setValue(0);
          });
        } else {
          Animated.spring(pan, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    }),
  ).current;

  const centerCard = vibeCards[activeIndex];
  const leftCard =
    vibeCards[(activeIndex - 1 + vibeCards.length) % vibeCards.length];
  const rightCard = vibeCards[(activeIndex + 1) % vibeCards.length];

  const handleSeeDetail = (vibe) => {
    const parentNav = navigation.getParent?.() || navigation;
    parentNav.navigate("Detail", { vibe, fromTab: "HomeTab" });
  };

  const centerTranslateX = pan.interpolate({
    inputRange: [-SWIPE_DISTANCE, 0, SWIPE_DISTANCE],
    outputRange: [80, 0, -80],
    extrapolate: "clamp",
  });

  const centerScale = pan.interpolate({
    inputRange: [-SWIPE_DISTANCE, 0, SWIPE_DISTANCE],
    outputRange: [0.9, 1, 0.9],
    extrapolate: "clamp",
  });

  const backLeftTranslateX = pan.interpolate({
    inputRange: [-SWIPE_DISTANCE, 0, SWIPE_DISTANCE],
    outputRange: [-80, -40, 0],
    extrapolate: "clamp",
  });

  const backRightTranslateX = pan.interpolate({
    inputRange: [-SWIPE_DISTANCE, 0, SWIPE_DISTANCE],
    outputRange: [0, 40, 80],
    extrapolate: "clamp",
  });

  return (
    <View style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.headerTitle}>Hello, Betty</Text>
              <Text style={styles.headerSubtitle}>Welcome to VibeSpace</Text>
            </View>
            <View style={styles.avatarWrapper}>
              <Image
                source={images.profile}
                style={styles.avatar}
                resizeMode="cover"
              />
            </View>
          </View>

          <View style={styles.searchCard}>
            <View style={styles.searchInner}>
              <Image source={icons.search} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#727272ff"
              />
            </View>
            <View style={styles.filterButton}>
              <Image source={icons.filter} style={styles.filterIcon} />
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Select your next Vibe</Text>
            <Text style={styles.sectionSubtitle}>Categories in VibeSpace</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesRow}
          >
            {categories.map((label) => (
              <CategoryChip
                key={label}
                label={label}
                active={activeCategory === label}
                onPress={() => setActiveCategory(label)}
              />
            ))}
          </ScrollView>

          <View style={styles.cardSection}>
            <Animated.View
              style={styles.carouselWrapper}
              {...panResponder.panHandlers}
            >
              <Animated.View
                style={[
                  styles.carouselCardBackLeft,
                  {
                    transform: [
                      { translateX: backLeftTranslateX },
                      { scale: 0.9 },
                    ],
                  },
                ]}
              >
                <VibeCard
                  title={leftCard.title}
                  description={leftCard.description}
                  tagLeft={leftCard.tagLeft}
                  tagRight={leftCard.tagRight}
                  price={leftCard.price}
                  imageSource={leftCard.imageSource}
                  totalDots={vibeCards.length}
                  activeDotIndex={activeIndex}
                  onPress={() => handleSeeDetail(leftCard)}
                />
              </Animated.View>
              <Animated.View
                style={[
                  styles.carouselCardBackRight,
                  {
                    transform: [
                      { translateX: backRightTranslateX },
                      { scale: 0.9 },
                    ],
                  },
                ]}
              >
                <VibeCard
                  title={rightCard.title}
                  description={rightCard.description}
                  tagLeft={rightCard.tagLeft}
                  tagRight={rightCard.tagRight}
                  price={rightCard.price}
                  imageSource={rightCard.imageSource}
                  totalDots={vibeCards.length}
                  activeDotIndex={activeIndex}
                  onPress={() => handleSeeDetail(rightCard)}
                />
              </Animated.View>
              <Animated.View
                style={[
                  styles.carouselCardFront,
                  {
                    transform: [
                      { translateX: centerTranslateX },
                      { scale: centerScale },
                    ],
                  },
                ]}
              >
                <VibeCard
                  title={centerCard.title}
                  description={centerCard.description}
                  tagLeft={centerCard.tagLeft}
                  tagRight={centerCard.tagRight}
                  price={centerCard.price}
                  imageSource={centerCard.imageSource}
                  totalDots={vibeCards.length}
                  activeDotIndex={activeIndex}
                  onPress={() => handleSeeDetail(centerCard)}
                />
              </Animated.View>
            </Animated.View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
    paddingHorizontal: 16,
    marginTop: 6,
  },
  headerTitle: {
    fontSize: 22,
    color: "#087572",
    fontFamily: "Poppins-SemiBold",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    fontFamily: "Poppins-Regular",
  },
  avatarWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#E5E7EB",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 30,
    paddingVertical: 6,
    paddingLeft: 16,
    paddingRight: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 24,
    marginHorizontal: 16,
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
  sectionHeader: {
    marginTop: 8,
    marginBottom: 12,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    color: "#111827",
    fontFamily: "Poppins-SemiBold",
  },
  sectionSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: "#000",
    fontFamily: "Poppins-Regular",
  },
  categoriesRow: {
    paddingRight: 24,
    marginBottom: 16,
    marginHorizontal: 16,
  },
  cardSection: {
    marginTop: 8,
    marginBottom: 32,
    marginHorizontal: 16,
  },
  carouselWrapper: {
    height: 420,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  carouselCardBackLeft: {
    position: "absolute",
    top: 10,
    transform: [{ scale: 0.9 }, { translateX: -40 }],
    opacity: 0.9,
    zIndex: 0,
  },
  carouselCardBackRight: {
    position: "absolute",
    top: 10,
    transform: [{ scale: 0.9 }, { translateX: 40 }],
    opacity: 0.9,
    zIndex: 0,
  },
  carouselCardFront: {
    zIndex: 1,
  },
});

export default HomeScreen;
