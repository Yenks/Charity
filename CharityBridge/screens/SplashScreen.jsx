import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const AOIScreen = () => {
     const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Text Parent View */}
      <View style={styles.textParent}>
        <Text style={styles.text}>Small change, big difference</Text>
      </View>

      {/* Pic Parent View */}
      <View style={styles.imageview}>
        <Image style={styles.image} source={require("../assets/NewPic.png")} />
      </View>

      {/* Button */}
      <Pressable style={styles.btn}  onPress={() => navigation.navigate("AOI")}>
        <Text style={styles.btnText}
        
        >Get Started</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default AOIScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAEAEA",
   // paddingTop: 50,
  },
  image: {
    width: 700,
    height: 700,
   
  },
  imageview: {
    alignItems: "center",
   
  },
  text: {
    fontWeight: "600",
    fontSize: 30,
    textAlign: "center",
  },
  textParent: {
    alignItems: "center",
    marginHorizontal: 60,
    
  },
  btn:{
    bottom:80,
    alignItems: "center",
    marginHorizontal:20,
    backgroundColor:"#4E6AFF",
    borderRadius:8,
    width:"90%",
    height:40,
    justifyContent:"center"
  },
  btnText:{
 textAlign: "center",
 justifyContent:"center",
 color:"white"
  },
});
