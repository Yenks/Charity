import { View, Text, StyleSheet, Pressable, Image, TextInput } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";

const LoginScreen = () => {
  const navigation = useNavigation();

  // state to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <Pressable onPress={() => navigation.goBack()}>
          <MaterialIcons name="keyboard-arrow-left" size={28} color="black" />
        </Pressable>
        <Text style={styles.signUpTxt}>Log in</Text>
        <View style={{ width: 28 }} />
      </View>

      {/* Picture View */}
      <View style={styles.imageview}>
        <Image
          style={styles.image}
          source={require("../assets/Charity-pana 1.png")}
        />
      </View>

      {/* Input Fields */}
      <View style={styles.inputFields}>
        {/* Email */}
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#72777A"
            style={styles.textInput}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password */}
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#72777A"
            style={styles.textInput}
            secureTextEntry={!showPassword} // hide/show password
          />
          <Pressable
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <MaterialIcons
              name={showPassword ? "visibility" : "visibility-off"}
              size={22}
              color="#72777A"
            />
          </Pressable>
        </View>
        <Pressable onPress={() => console.log("Forgot password pressed")}>
  <Text style={styles.forgotPasswordTxt}>Forgot Password?</Text>
</Pressable>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <Pressable
          style={styles.btn}
          onPress={() => navigation.navigate("Main")}
        >
          <Text style={styles.btnText}>Log in</Text>
        </Pressable>

        <Pressable onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.haveAccountTxt}>
            Don't you have an account?
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginTop: 10,
  },
  signUpTxt: {
    fontSize: 20,
    textAlign: "center",
    flex: 1,
  },
  imageview: {
    alignItems: "center",
    paddingTop: 12,
  },
  image: {
    height: 260,
    width: 260,
  },
  inputFields: {
    paddingTop: 20,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    height: 45,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
    borderColor: "#72777A",
    borderWidth: 1,
    marginBottom: 12,
  },
  textInput: {
    flex: 1,
    color: "#000",
  },
  eyeIcon: {
    marginLeft: 10,
  },
  forgotPasswordTxt: {
  color: "#4E6AFF",
  fontSize: 14,
  textAlign: "left",
  marginBottom: 20, // spacing before bottom section
},

  bottomSection: {
    marginTop: "auto", // pushes content to the bottom
    alignItems: "center",
    paddingBottom: 20,
  },
  btn: {
    alignItems: "center",
    backgroundColor: "#4E6AFF",
    borderRadius: 8,
    width: "100%",
    height: 45,
    justifyContent: "center",
    marginBottom: 20,
  },
  btnText: {
    textAlign: "center",
    color: "white",
    fontWeight: "600",
  },
  haveAccountTxt: {
    color: "#4E6AFF",
    fontSize: 14,
  },
});
