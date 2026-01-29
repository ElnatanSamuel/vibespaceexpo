import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import initialImage from "../../assets/images/initialscreen.png";
import vibespaceLogo from "../../assets/images/vibespace.png";

const StarterScreen = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.replace("Main");
  };

  return (
    <ImageBackground
      source={initialImage}
      style={styles.image}
      resizeMode="cover"
    >
      <StatusBar hidden={true} backgroundColor="transparent" />

      <View style={styles.overlay}>
        <View style={styles.topLogoContainer}>
          <Image
            source={vibespaceLogo}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <View style={styles.contentContainer}>
          <Text style={styles.tagline}>Catch the Vibe</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={handleGetStarted}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Get started</Text>
          </TouchableOpacity>
          <Text style={styles.footerText}>
            Already have an account?{" "}
            <Text style={styles.footerLink}>Login</Text>
          </Text>
          <Text style={styles.descriptionText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis.
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: "flex-end",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingBottom: 32,
    paddingTop: 40,
  },
  topLogoContainer: {
    alignItems: "center",
    top: 60,
  },
  logo: {
    width: 200,
    height: 60,
  },
  contentContainer: {
    paddingHorizontal: 24,
  },
  tagline: {
    color: "#ffffff",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 10,
    fontFamily: "Poppins-Regular",
  },
  button: {
    borderColor: "#2AB28C",
    borderRadius: 40,
    paddingVertical: 12,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    alignSelf: "stretch",
    borderWidth: 1,
    backgroundColor: "#087572",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontFamily: "Poppins-Regular",
  },
  footerText: {
    color: "#ffffff",
    textAlign: "center",
    fontSize: 12,
    fontFamily: "Poppins-Regular",
  },
  footerLink: {
    fontFamily: "Poppins-SemiBold",
  },
  descriptionText: {
    marginTop: 8,
    color: "#919191ff",
    textAlign: "center",
    fontSize: 8,
    lineHeight: 12,
    fontFamily: "Poppins-Regular",
  },
});

export default StarterScreen;
