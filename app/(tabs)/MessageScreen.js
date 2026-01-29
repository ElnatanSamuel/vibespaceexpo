import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
} from "react-native";
import { images, icons } from "../../assets";

const contacts = ["Nati", "Bitu", "Kal", "Eyob", "Mahi"];

const messages = [
  {
    id: "1",
    name: "Nati Abebe",
    preview: "Okay Thanks!",
    time: "2:14 am",
    unread: 0,
  },
  {
    id: "2",
    name: "Kebe Ayele",
    preview: "Lorem ipsum dolor sit amet, consectetur...",
    time: "2:14 am",
    unread: 2,
  },
  {
    id: "3",
    name: "Kal Abebe",
    preview: "Lorem ipsum dolor sit amet, consectetur...",
    time: "2:14 am",
    unread: 0,
  },
  {
    id: "4",
    name: "Mahi Abebe",
    preview: "Lorem ipsum dolor sit amet, consectetur...",
    time: "2:14 am",
    unread: 0,
  },
  {
    id: "5",
    name: "Mom",
    preview: "Lorem ipsum dolor sit amet, consectetur...",
    time: "2:14 am",
    unread: 0,
  },
];

const MessageScreen = () => {
  return (
    <View style={styles.safeArea}>
      <View style={styles.headerBackground}>
        <View style={styles.headerTopTexts}>
          <Text style={styles.headerSub}>You recieved</Text>
          <Text style={styles.headerTitle}>12 Messages</Text>
        </View>

        <Text style={styles.contactLabel}>Contact list</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contactsRow}
        >
          {contacts.map((name) => (
            <View key={name} style={styles.contactItem}>
              <View style={styles.contactAvatarWrapper}>
                <Image
                  source={images.profile}
                  style={styles.contactAvatar}
                  resizeMode="cover"
                />
              </View>
              <Text style={styles.contactName} numberOfLines={1}>
                {name}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetHandleContainer}>
          <View style={styles.sheetHandle} />
        </View>

        <View style={styles.topBarRow}>
          <Image source={icons.search} style={styles.searchIcon} />
          <View style={styles.tabRow}>
            <View style={styles.tabMessages}>
              <Text style={styles.tabMessagesText}>Messages</Text>
              <View style={styles.tabBadgeActive}>
                <Text style={styles.tabBadgeText}>2</Text>
              </View>
            </View>
            <View style={styles.tabGroups}>
              <Text style={styles.tabGroupsText}>Groups</Text>
              <View style={styles.tabBadgeMuted}>
                <Text style={styles.tabBadgeMutedText}>10</Text>
              </View>
            </View>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.messagesList}>
          {messages.map((item, index) => (
            <View key={item.id} style={styles.messageRow}>
              <View style={styles.messageLeft}>
                {item.unread > 0 && <View style={styles.unreadDot} />}
                <View style={styles.messageAvatarWrapper}>
                  <Image
                    source={images.profile}
                    style={styles.messageAvatar}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.messageTextBlock}>
                  <Text style={styles.messageName}>{item.name}</Text>
                  <Text
                    style={styles.messagePreview}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {item.preview}
                  </Text>
                </View>
              </View>

              <View style={styles.messageMeta}>
                <Text style={styles.messageTime}>{item.time}</Text>
                {item.unread > 0 ? (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                ) : (
                  <Image source={icons.read} style={styles.readIcon} />
                )}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#087572",
  },
  headerBackground: {
    paddingTop: 40,
    paddingHorizontal: 16,
    paddingBottom: 20,
    backgroundColor: "#087572",
  },
  headerTopTexts: {
    marginBottom: 8,
  },
  headerSub: {
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#2AB28C",
  },
  headerTitle: {
    fontSize: 26,
    fontFamily: "Poppins-SemiBold",
    color: "#FFFFFF",
  },
  contactLabel: {
    marginTop: 6,
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    color: "#E5F7F2",
  },
  contactsRow: {},
  contactItem: {
    alignItems: "center",
    marginRight: 26,
  },
  contactAvatarWrapper: {
    width: 70,
    height: 70,
    borderRadius: 100,
    overflow: "hidden",
    backgroundColor: "#0F766E",
    marginBottom: 4,
  },
  contactAvatar: {
    width: "100%",
    height: "100%",
  },
  contactName: {
    fontSize: 14,
    fontFamily: "Poppins-Regular",
    color: "#FFFFFF",
  },
  sheet: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -12,
    paddingTop: 8,
  },
  sheetHandleContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  sheetHandle: {
    width: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E5E7EB",
  },
  topBarRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchIcon: {
    width: 24,
    height: 24,
    tintColor: "#676565ff",
    marginRight: 12,
    bottom: 4,
  },
  tabRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  tabMessages: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2AB28C",
    paddingRight: 8,
    paddingLeft: 40,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 8,
  },
  tabMessagesText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#FFFFFF",
  },
  tabBadgeActive: {
    marginLeft: 8,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#087572",
    alignItems: "center",
    justifyContent: "center",
  },
  tabBadgeText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#FFFFFF",
    top: 2,
  },
  tabGroups: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E5E7EB",
    paddingRight: 8,
    paddingLeft: 40,
    paddingVertical: 8,
    borderRadius: 999,
  },
  tabGroupsText: {
    fontSize: 14,
    fontFamily: "Poppins-SemiBold",
    color: "#4B5563",
  },
  tabBadgeMuted: {
    marginLeft: 8,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  tabBadgeMutedText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#4B5563",
    top: 2,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  messageLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  messageAvatarWrapper: {
    width: 70,
    height: 70,
    borderRadius: 100,
    overflow: "hidden",
    marginRight: 10,
  },
  messageAvatar: {
    width: "100%",
    height: "100%",
  },
  messageTextBlock: {
    flex: 1,
  },
  messageName: {
    fontSize: 15,
    fontFamily: "Poppins-SemiBold",
    color: "#111827",
  },
  messagePreview: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
    color: "#6B7280",
  },
  messageMeta: {
    alignItems: "flex-end",
    marginLeft: 10,
  },
  messageTime: {
    fontSize: 11,
    fontFamily: "Poppins-Regular",
    color: "#6B7280",
    marginBottom: 4,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#087572",
    alignItems: "center",
    justifyContent: "center",
  },
  unreadText: {
    fontSize: 12,
    fontFamily: "Poppins-SemiBold",
    color: "#FFFFFF",
    top: 2,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#2AB28C",
    marginRight: 8,
  },
  readIcon: {
    width: 16,
    height: 16,
    tintColor: "#2AB28C",
    resizeMode: "contain",
  },
});

export default MessageScreen;
