import { Image, StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import ProgressExample from "../components/ProgressBar";

const DonationInsideScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }} // extra space so last content isn’t hidden behind button
      >
        {/* Parent View 1 */}
        <View style={{ alignItems: "center", marginVertical: 0 }}>
          <Image
            style={styles.profile}
            source={require("../assets/Main photo.png")}
          />
        </View>

        {/* Parent View 2 Recent Donors */}
        <View style={styles.view2}>
          <Text style={styles.doonertxt}>Recent Donors</Text>
          <View>
            <Image
              style={styles.donnersPic}
              source={require("../assets/Frame 309.png")}
            />
          </View>
        </View>

        {/* Parent View 3 */}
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
        <View>
          <ProgressExample />
        </View>

        {/* Parent View 5 */}
        <View style={styles.view5}>
          <Text style={styles.view5Title}>
            Capacity Building Workshop on Sub-national
          </Text>
        </View>

        {/* Parent View 6 */}
        <View style={styles.view6}>
          <Text style={styles.paragraph}>
            The Division for Sustainable Development Goals, DESA, in
            collaboration with Paraguay’s Technical Secretariat for Planning and
            Economic Development
          </Text>

          <Text style={styles.paragraph}>
            The participating local governments (Boqueron, Campo Aceval,
            Filadelfia, Irala Ferndandez, Loma Plata and Mariscal Estigarribia)
            and the United Nations.
          </Text>

          <Text style={[styles.paragraph, styles.seeMore]}>See more</Text>
        </View>
      </ScrollView>

      {/* Floating Help her Button */}
      <TouchableOpacity style={styles.helpbtn} activeOpacity={0.9}>
        <Text style={styles.helptxt}>Help her</Text>
        <AntDesign name="heart" size={24} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default DonationInsideScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "white",
  },
  profile: {
    width: "100%",
    height: 250,
    borderRadius: 12,
  },
  view2: {
    marginVertical: 12,
  },
  donnersPic: {
    height: 50,
    width: "50%",
  },
  doonertxt: {
    fontSize: 18,
    fontWeight: "500",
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
  view5: {
    marginVertical: 12,
  },
  view5Title: {
    fontSize: 26,
    fontWeight: "500",
  },
  view6: {
    marginBottom: 12,
  },
  paragraph: {
    marginBottom: 8,
    fontSize: 16,
    lineHeight: 22,
    color: "#000",
  },
  seeMore: {
    color: "#4A6CF7",
    fontWeight: "500",
  },

  // Floating Button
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
