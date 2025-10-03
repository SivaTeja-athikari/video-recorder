import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";

interface Props {
  isRecording: boolean;
  onPress: () => void;
}

const ShutterButton = ({ isRecording, onPress }: Props) => (
  <TouchableOpacity
    style={[styles.shutter, isRecording && { backgroundColor: "gray" }]}
    onPress={onPress}
  />
);

export default ShutterButton;

const styles = StyleSheet.create({
  shutter: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "red",
  },
});
