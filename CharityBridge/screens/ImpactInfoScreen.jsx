import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import ProgressExample from "../components/ProgressBar";
import * as Progress from "react-native-progress";
import { Dimensions } from "react-native";


const progress = 0.3;
const screenWidth = Dimensions.get("window").width;

const ImpactInfoScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Parent view 1 */}
        <View style={styles.view1}>
          <Image
            style={styles.profile}
            source={require("../assets/ProfilePic.png")}
          />
        </View>

        {/* Parent view 2 */}
        <View style={styles.view2}>
          {/* V2C1 Card */}
          <View style={styles.v2c1}>
            <View style={styles.cardtxt}>
              <View style={styles.cardtxt1}>
                <Text style={styles.congratstxt}>Congratulations 🎉 John!</Text>
                <Text style={styles.youtxt}>You have won gold medal</Text>
              </View>
              <View style={styles.cardtxt2}>
                <Text style={styles.moneytxt}>$48.9k Donations!</Text>
              </View>
            </View>

            <View>
              {/* Badge */}
              <Image
                style={styles.badge}
                source={require("../assets/Badge.png")}
              />
            </View>
          </View>

          {/* V2C2 */}
          <View style={styles.v2c2}>
            {/* Text */}
            <View style={styles.cardtxt2}>
              <Text style={styles.people}>2.4B Peoples</Text>
              <Text style={styles.help}>You helped</Text>
            </View>

            {/* ICON */}
            <View style={styles.icon}>
              <Ionicons name="person-outline" size={40} color="#627BFF" />
            </View>
          </View>

          {/* V2C3 */}
          <View style={styles.v2c2}>
            {/* Text */}
            <View style={styles.cardtxt2}>
              <Text style={styles.people}>114 programs</Text>
              <Text style={styles.help}>Total of all programs</Text>
            </View>

            {/* ICON */}
            <View style={styles.icon}>
              <Ionicons name="cube-outline" size={40} color="#627BFF" />
            </View>
          </View>
        </View>

       
        {/* Parent view 3 */}
        <View style={styles.view3}>
            {/* Header */}
            <View style={styles.view3header}>
                <Text style={styles.impacttxt}>Your impact</Text>
                <View style={{flexDirection: "row", alignItems: "center", gap: 4}}>
                    <Text style={styles.lasttxt}>last 7 days</Text>
                    <MaterialIcons name="keyboard-arrow-down" size={24} color="black" />
                </View>
            </View>
            
            {/* progressbars */}
            <View>
              

              
                {/* Bar1 */}
                <View style={{marginVertical: 0, flexDirection:"column",gap:5 }}>
                    {/* Bar header Text */}
                   <View style={styles.bartxt}>
                    <Text>No Poverty</Text>
                    <Text>55%</Text>
                   </View>
                   {/* Bar */}
                    <View style={styles.container1}>
                    <Progress.Bar
                    progress={progress}
                    width={screenWidth * 0.89} // 90% of screen width
                    color="#4A6CF7"
                    borderRadius={50}
                    unfilledColor="#e5e5e5"
                    height={12}
                  />
                        
                      </View>
                </View>
                {/* Bar1 */}
                <View style={{marginVertical: 0, flexDirection:"column",gap:5 }}>
                    {/* Bar header Text */}
                   <View style={styles.bartxt}>
                    <Text>No Poverty</Text>
                    <Text>55%</Text>
                   </View>
                   {/* Bar */}
                    <View style={styles.container1}>
                    <Progress.Bar
                    progress={progress}
                    width={screenWidth * 0.89} // 90% of screen width
                    color="#4A6CF7"
                    borderRadius={50}
                    unfilledColor="#e5e5e5"
                    height={12}
                  />
                        
                      </View>
                </View>
                {/* Bar1 */}
                <View style={{marginVertical: 0, flexDirection:"column",gap:5 }}>
                    {/* Bar header Text */}
                   <View style={styles.bartxt}>
                    <Text>No Poverty</Text>
                    <Text>55%</Text>
                   </View>
                   {/* Bar */}
                    <View style={styles.container1}>
                    <Progress.Bar
                    progress={progress}
                    width={screenWidth * 0.89} // 90% of screen width
                    color="#4A6CF7"
                    borderRadius={50}
                    unfilledColor="#e5e5e5"
                    height={12}
                  />
                        
                      </View>
                </View>
                {/* Bar1 */}
                <View style={{marginVertical: 0, flexDirection:"column",gap:5 }}>
                    {/* Bar header Text */}
                   <View style={styles.bartxt}>
                    <Text>No Poverty</Text>
                    <Text>55%</Text>
                   </View>
                   {/* Bar */}
                    <View style={styles.container1}>
                    <Progress.Bar
                    progress={progress}
                    width={screenWidth * 0.89} // 90% of screen width
                    color="#4A6CF7"
                    borderRadius={50}
                    unfilledColor="#e5e5e5"
                    height={12}
                  />
                        
                      </View>
                </View>

     
            </View>

            
        </View>


  {/* Parent view 4 */}
    <View style={{paddingTop:20, flexDirection:"column", gap:10}}>
        <Text style={{fontSize:20, fontWeight:"500"}}>Recent Donation</Text>
        <View>
            {[1, 2, 3, 4, 5].map((item) => (
                  <View key={item} style={styles.view10}>
                    <View style={styles.marketview}>
                      <Image
                        style={styles.marketImage}
                        source={require("../assets/market1.png")}
                      />
                    </View>
                    <View style={styles.lasttxt1}>
                      <Text style={styles.marketTitle}>
                        Capacity Building Workshop on Sub-national
                      </Text>
                      <Text style={styles.marketPrice}>$ 85000</Text>
                      <View style={styles.container1}>
                    <Progress.Bar
                    progress={progress}
                    width={screenWidth * 0.5} // 90% of screen width
                    color="#4A6CF7"
                    borderRadius={50}
                    unfilledColor="#e5e5e5"
                    height={12}
                  />
                  <Text style={styles.percent}>{Math.round(progress * 100)}%</Text>
                        
                      </View>
                      
                    </View>
                  </View>
                ))}
        </View>
    </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ImpactInfoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  profile: {
    borderRadius: 100, // 
    height: 120,
    width: 120,
  },
  view1: {
    alignItems: "center",
    paddingTop: 70,
  },
  view2: {
    paddingVertical: 20,
    flexDirection: "column",
    gap: 20,
  },
  cardtxt: {
    flexDirection: "column",
    justifyContent: "space-between",
  },
  v2c1: {
    height: 120,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#EBEEEF",
    borderRadius: 12,
    backgroundColor: "white",
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  congratstxt: {
    fontSize: 18,
    fontWeight: "600",
    color: "grey",
  },
  youtxt: {
    color: "grey",
  },
  moneytxt: {
    color: "#4E6AFF",
    fontSize: 18,
  },
  v2c2: {
    height: 90,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#EBEEEF",
    borderRadius: 12,
    backgroundColor: "white",
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    alignItems: "center",
  },
  people: {
    fontSize: 22,
    fontWeight: "400",
  },
  help: {
    fontSize: 16,
  },
  icon: {
    height: 70,
    width: 70,
    borderRadius: 50,
    backgroundColor: "#EEF1FF",
    justifyContent: "center",
    alignItems: "center",
  },
  view3: {
    marginTop: 10,
  },
    view3header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    impacttxt: {
        fontSize: 22,
        fontWeight: "400",
    },
    lasttxt: {
        fontSize: 16,
    },
    bartxt:{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        top:10
    },
    container1: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginVertical: 12,
   
  },
  percent: {
    fontSize: 16,
    color: "#666",
  },
view10: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    paddingVertical: 10,
  },
  marketview: {
    marginRight: 15,
  },
  marketImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  lasttxt1: {
    flex: 1,
  },
  marketTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  marketPrice: {
    fontSize: 14,
    color: "#4A6CF7",
    fontWeight: "500",
  },
});
