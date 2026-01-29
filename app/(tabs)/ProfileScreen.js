import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Switch,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { icons, images } from "../../assets";

const ProfileScreen = () => {
  const [pushEnabled, setPushEnabled] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#087572" />

      <View style={styles.headerArea}>
        <Image
          source={images.balance}
          style={styles.balanceImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetHandleContainer}>
          <View style={styles.sheetHandle} />
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <Image
              source={images.profile}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.profileTextBlock}>
              <Text style={styles.profileName}>Betty Kebede</Text>
              <Text style={styles.profileSubtitle}>
                Manage your cards and gifts
              </Text>
            </View>
          </View>

          <View style={styles.accountSection}>
            <Text style={styles.accountLabel}>Account setting</Text>

            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Push notification</Text>
              <Switch
                value={pushEnabled}
                onValueChange={setPushEnabled}
                trackColor={{ false: "#E5E7EB", true: "#2AB28C" }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Dark mode</Text>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: "#E5E7EB", true: "#2AB28C" }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionRow} activeOpacity={0.8}>
            <View style={styles.actionLeft}>
              <Image
                source={icons.redeem}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionText}>Redeem a code</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionRow} activeOpacity={0.8}>
            <View style={styles.actionLeft}>
              <Image
                source={icons.contact}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionText}>Contact us</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionRow} activeOpacity={0.8}>
            <View style={styles.actionLeft}>
              <Image
                source={icons.logout}
                style={styles.actionIcon}
                resizeMode="contain"
              />
              <Text style={styles.actionText}>Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#087572",
  },
  headerArea: {
    paddingTop: 40,
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  balanceImage: {
    width: "100%",
    height: 330,
  },
  sheet: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -24,
    paddingTop: 12,
  },
  sheetHandleContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  sheetHandle: {
    width: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
  },
  profileCard: {
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 14,
  },
  profileTextBlock: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
  },
  profileSubtitle: {
    marginTop: 0,
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#087572",
  },
  accountSection: {
    marginTop: 4,
  },
  accountLabel: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#9CA3AF",
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggleLabel: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#111827",
  },
  actionsContainer: {
    marginTop: 4,
    paddingHorizontal: 24,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionIcon: {
    width: 18,
    height: 18,
    marginRight: 12,
    tintColor: "#087572",
  },
  actionText: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#111827",
  },
});

export default ProfileScreen;
