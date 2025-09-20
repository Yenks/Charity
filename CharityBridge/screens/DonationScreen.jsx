import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Pressable,
  TextInput
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
import AntDesign from "@expo/vector-icons/AntDesign";
import ProgressExample from "../components/ProgressBar";

const DonationScreen = () => {
  const [pressed, setPressed] = useState(false);
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Parent View 1 */}
        <View style={styles.view1}>
          {/* Left icon */}
          <TouchableOpacity onPress={() => navigation.navigate("Home")}>
            <MaterialIcons name="keyboard-arrow-left" size={28} color="black" />
          </TouchableOpacity>

          {/* Middle image */}
          <View style={{ flex: 1, alignItems: "center" }}>
            <Image
              style={styles.objects}
              source={require("../assets/OBJECTS.png")}
            />
          </View>
        </View>

        {/* Parent View 2 */}
        <View>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "600",
              color: "#000",
              marginTop: 40,
              marginBottom: 20,
            }}
          >
            California Ends Strict Virus Restrictions
          </Text>
        </View>

        {/* Parent View 3*/}
        <View style={styles.view3}>
          <View>
            <Text style={styles.v3c1txt}>$190,000</Text>
          </View>
          <View style={styles.v3c2}>
            <AntDesign name="clock-circle" size={20} color="#4A6CF7" />
            <Text style={styles.v3c2txt}>15 days left</Text>
          </View>
        </View>

        {/* Parent View 4 */}
        <ProgressExample />

        {/* Parent View 5 */}
        <View>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "500",
              color: "#000",
              marginVertical: 20,
            }}
          >
            Doantion amount{" "}
          </Text>
        </View>

        {/* Parent View 6 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            borderWidth: 1,
            borderColor: "#D0D0D0",
            borderRadius: 10,
            padding: 15,
          }}
        >
          <Text>$</Text>
          <TextInput
            style={{ flex: 1, fontSize: 16, color: "#000" }}
            placeholder="Enter the amount"
            placeholderTextColor="#72777A"
            keyboardType="numeric"
          />
        </View>

        {/* Parent View 7 */}
        <View style={{ marginVertical: 20, gap: 10, flexDirection: "row" }}>
          {["5.00 ", "15.00", "25.00"].map((amount) => (
            <TouchableOpacity
              key={amount}
              onPress={() => {
                setPressed((prev) => (prev === amount ? null : amount));
              }}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                // borderWidth: 1,
                borderColor: pressed === amount ? "#4A6CF7" : "#D0D0D0",
                borderRadius: 10,
                padding: 10,
                width: 80,
                height: 50,
                backgroundColor: pressed === amount ? "#E5E9FF" : "#fff",
              }}
            >
              <Text
                style={{
                  color: pressed === amount ? "#4A6CF7" : "#000",
                  fontWeight: pressed === amount ? "bold" : "normal",
                }}
              >
                $ {amount}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Parent View 8 */}
        <View>
          <Text style={{ fontSize: 18, fontWeight: "600" }}>
            How often you wish to donate
          </Text>
        </View>

        {/* Parent View 9 */}
        <View
          style={{
            marginVertical: 20,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          {["One Time", "Every Three Months", "Yearly"].map((label) => (
            <TouchableOpacity
              key={label}
              onPress={() => {
                setPressed((prev) => (prev === label ? null : label));
              }}
              style={{
                flex: 1,
                marginHorizontal: 5,
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: pressed === label ? "#4A6CF7" : "#D0D0D0",
                borderRadius: 12,
                paddingVertical: 6,
                paddingHorizontal: 8,
                backgroundColor: pressed === label ? "#E5E9FF" : "#fff",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 4,
                elevation: pressed === label ? 3 : 0,
                minHeight: 32,
              }}
            >
              <Text
                style={{
                  color: pressed === label ? "#4A6CF7" : "#222",
                  fontWeight: pressed === label ? "bold" : "500",
                  fontSize: 13,
                  textAlign: "center",
                  flex: 1,
                }}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Parent View 10 */}
        {/* Floating Help her Button is now outside ScrollView for overlay effect */}
      </ScrollView>
      <TouchableOpacity style={styles.helpbtn} activeOpacity={0.9}>
        <Text style={styles.helptxt}>Help her</Text>
        <AntDesign name="heart" size={24} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default DonationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "white",
  },
  view1: {
    flexDirection: "row",
    // alignItems: "center",
    paddingTop: 20, // adjust as needed
  },
  objects: {
    width: 200,
    height: 200,
    // resizeMode: "contain",
  },
  view3: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  v3c1txt: {
    fontSize: 16,
    fontWeight: "500",
  },
  v3c2: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  v3c2txt: {
    fontSize: 16,
    color: "#4A6CF7",
  },
  helpbtn: {
    position: "absolute",
    bottom: 20, // adjust for tab bar height
    left: 20,
    right: 20,
    height: 50,
    backgroundColor: "#E42424",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    elevation: 5, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  helptxt: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
