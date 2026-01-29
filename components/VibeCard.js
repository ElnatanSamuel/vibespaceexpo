import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import initialImage from "../assets/images/initialscreen.png";

const VibeCard = ({
  title,
  price,
  description,
  tagLeft,
  tagRight,
  onPress,
  style,
  imageSource,
  totalDots = 3,
  activeDotIndex = 0,
}) => {
  const source = imageSource || initialImage;

  return (
    <View style={[styles.shadowWrapper, style]}>
      <ImageBackground
        source={source}
        style={styles.image}
        imageStyle={styles.imageRadius}
      >
        <View style={styles.gradientContainer} pointerEvents="none">
          <LinearGradient
            colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.35)", "rgba(3,34,60,0.95)"]}
            locations={[0.3, 0.6, 1]}
            style={styles.gradientFill}
          />
        </View>
        <View style={styles.overlay}>
          <View style={styles.paginationDots}>
            {Array.from({ length: totalDots }).map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === activeDotIndex && styles.dotActive,
                ]}
              />
            ))}
          </View>

          <View style={styles.content}>
            <View style={styles.headerRow}>
              <Text style={styles.title}>{title}</Text>
              {price ? (
                <View style={styles.pricePill}>
                  <Text style={styles.priceText}>{price}</Text>
                </View>
              ) : null}
            </View>

            {description ? (
              <Text style={styles.description} numberOfLines={3}>
                {description}
              </Text>
            ) : null}

            <View style={styles.metaRow}>
              {tagLeft ? (
                <View style={styles.tagChip}>
                  <Text style={styles.tagText}>{tagLeft}</Text>
                </View>
              ) : null}
              {tagRight ? (
                <View style={styles.tagChipSecondary}>
                  <Text style={styles.tagTextSecondary}>{tagRight}</Text>
                </View>
              ) : null}
            </View>

            <TouchableOpacity
              style={styles.ctaButton}
              activeOpacity={0.85}
              onPress={onPress}
            >
              <Text style={styles.ctaText}>See detail</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  shadowWrapper: {
    borderRadius: 32,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
    width: 300,
    height: 420,
  },
  image: {
    width: "100%",
    height: 420,
    justifyContent: "flex-end",
  },
  imageRadius: {
    borderRadius: 32,
  },
  gradientContainer: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
  },
  gradientFill: {
    flex: 1,
    borderRadius: 32,
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "transparent",
  },
  paginationDots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    marginHorizontal: 3,
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ffffff",
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 18,
    backgroundColor: "transparent",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  title: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
  },
  description: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 12,
    lineHeight: 18,
    fontFamily: "Poppins-Regular",
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    marginBottom: 20,
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
  },
  tagText: {
    color: "#2AB28C",
    fontSize: 11,
    fontFamily: "Poppins-Regular",
  },
  tagChipSecondary: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
    marginLeft: 8,
  },
  tagTextSecondary: {
    color: "#2AB28C",
    fontSize: 11,
    fontFamily: "Poppins-Regular",
  },
  pricePill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.35)",
  },
  priceText: {
    color: "#2AB28C",
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
  },
  ctaButton: {
    marginTop: 4,
    backgroundColor: "#087572",
    borderRadius: 40,
    paddingVertical: 8,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#2AB28C",
  },
  ctaText: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Poppins-Regular",
  },
});

export default VibeCard;
