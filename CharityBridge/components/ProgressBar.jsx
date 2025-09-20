import React from "react";
import { View, Text, StyleSheet } from "react-native";
import * as Progress from "react-native-progress";
import { Dimensions } from "react-native";

const screenWidth = Dimensions.get("window").width;

export default function ProgressExample() {
  const progress = 0.3; // 30%

  return (
    <View style={styles.container}>
      <Progress.Bar
  progress={progress}
  width={screenWidth * 0.78} // 90% of screen width
  color="#4A6CF7"
  borderRadius={50}
  unfilledColor="#e5e5e5"
  height={12}
/>
      <Text style={styles.percent}>{Math.round(progress * 100)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginVertical: 12,
   
  },
  percent: {
    fontSize: 16,
    color: "#666",
  },
});
