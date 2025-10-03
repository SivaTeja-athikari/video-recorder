import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  dateTime: string;
  location?: { lat: number; lng: number } | null;
  resolution: string;
}

const CameraOverlay = ({ dateTime, location, resolution }: Props) => (
  <View style={styles.overlay}>
    <Text style={styles.text}>{dateTime}</Text>
    {location ? (
      <Text style={styles.text}>
        Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
      </Text>
    ) : (
      <Text style={styles.text}>📍 OFF</Text>
    )}
    <Text style={styles.text}>{resolution}</Text>
  </View>
);

export default CameraOverlay;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    bottom: 100,
    left: 20,
  },
  text: {
    color: "white",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
    fontSize: 14,
    marginBottom: 4,
  },
});
