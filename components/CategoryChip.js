import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const CategoryChip = ({ label, active, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}
    >
      <Text
        style={[
          styles.chipText,
          active ? styles.chipTextActive : styles.chipTextInactive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: "#087572",
  },
  chipInactive: {
    backgroundColor: "#E5E7EB",
  },
  chipText: {
    fontSize: 12,
    fontFamily: "Poppins-Regular",
  },
  chipTextActive: {
    color: "#ffffff",
  },
  chipTextInactive: {
    color: "#4B5563",
  },
});

export default CategoryChip;
