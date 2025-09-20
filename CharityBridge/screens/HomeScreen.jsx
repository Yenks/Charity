import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import ProgressExample from "../components/ProgressBar";

const interests = [
  "No Poverty",
  "Gender Equality",
  "Help Elders",
  "Zero Hunger",
  "Clean Water",
  "Reduced trash",
  "Good Health and Well Being",
];

const data = [
  {
    id: "1",
    image: require("../assets/Banner1.png"),
    label: "09 Regional Consultation for Latin America and the Caribbean",
  },
  {
    id: "2",
    image: require("../assets/Banner1.png"),
    label: "09 Regional Consultation for Latin America and the Caribbean",
  },
  {
    id: "3",
    image: require("../assets/Banner1.png"),
    label: "09 Regional Consultation for Latin America and the Caribbean",
  },
  {
    id: "4",
    image: require("../assets/Banner1.png"),
    label: "09 Regional Consultation for Latin America and the Caribbean",
  },
];

const programs = [
  { id: "1", label: "Trending Programs" },
  { id: "2", label: "Local Programs" },
  { id: "3", label: "Globle Programs" }, // keeping your spelling
];

const HomeScreen = () => {
  const [selected, setSelected] = useState([]);

  const toggleSelect = (item) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  const renderItem = ({ item }) => {
    const isSelected = selected.includes(item);
    return (
      <TouchableOpacity
        style={[styles.chip, isSelected && styles.chipSelected]}
        onPress={() => toggleSelect(item)}
      >
        <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
      <SafeAreaView style={{ flex: 1, paddingHorizontal: 20 }}>
        {/* Parent View 1 */}
        <View style={styles.view1}>
          <Text style={styles.greetings}>Hello John!</Text>
          <Image
            style={styles.profile}
            source={require("../assets/ProfilePic.png")}
          />
        </View>

        {/* Parent View 2 */}
        <View style={styles.view2}>
          <Text style={styles.txt2}>Small change, big difference!</Text>
        </View>

        {/* Parent View 3 */}
        <View style={styles.view3} />

        {/* Parent View 4 */}
        <View style={styles.searchBar}>
          <EvilIcons
            name="search"
            size={24}
            color="#888"
            style={{ marginRight: 4 }}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#888"
            underlineColorAndroid="transparent"
          />
          <MaterialCommunityIcons
            name="microphone-outline"
            size={24}
            color="#888"
            style={{ marginLeft: 4 }}
          />
        </View>

        {/* Parent View 5 - Chips */}
        {/* Parent View 5 - Chips */}
        <FlatList
          data={interests}
          keyExtractor={(item) => item}
          renderItem={renderItem} // use your existing function
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
        />

        {/* Parent View 6 */}
        <View style={styles.view6}>
          <Text style={styles.toptxt}>Top Programs</Text>
        </View>

        {/* Parent View 7 - Horizontal cards */}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list1}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.text}>{item.label}</Text>
            </View>
          )}
        />

        {/* Parent View 8 */}
        <View style={styles.view8}>
          <Text style={styles.justtxt}>Just for you</Text>
        </View>

        {/* Parent View 9 - Horizontal programs */}
        <FlatList
          data={programs}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.programList}
          renderItem={({ item }) => {
            const isSelected = selected.includes(item.id);
            return (
              <TouchableOpacity
                style={[
                  styles.programChip,
                  isSelected && styles.programChipSelected,
                ]}
                onPress={() =>
                  setSelected((prev) =>
                    prev.includes(item.id)
                      ? prev.filter((i) => i !== item.id)
                      : [...prev, item.id]
                  )
                }
              >
                <Text
                  style={[
                    styles.programText,
                    isSelected && styles.programTextSelected,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />

        {/* Parent View 10 - Repeated workshops */}
        {[1, 2, 3, 4, 5].map((item) => (
          <View key={item} style={styles.view10}>
            <View style={styles.marketview}>
              <Image
                style={styles.marketImage}
                source={require("../assets/market1.png")}
              />
            </View>
            <View style={styles.lasttxt}>
              <Text style={styles.marketTitle}>
                Capacity Building Workshop on Sub-national
              </Text>
              <Text style={styles.marketPrice}>$ 85000</Text>
              {/* <ProgressExample /> */}
            </View>
          </View>
        ))}
      </SafeAreaView>
    </ScrollView>
  );
};

export default HomeScreen;

export const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EBEEEF",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 44,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
    paddingHorizontal: 8,
    color: "#000",
    backgroundColor: "transparent",
    borderWidth: 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "white",
  },
  view1: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greetings: {
    fontSize: 30,
    fontWeight: "600",
  },
  profile: {
    borderRadius: "100%",
    height: 60,
    width: 60,
  },
  view2: {
    paddingBottom: 35,
  },
  txt2: {
    fontSize: 16,
  },
  view3: {
    height: 1,
    width: "100%",
    backgroundColor: "#EBEEEF",
    marginBottom: 10,
  },
  view4: {
    height: 40,
    width: "100%",
    backgroundColor: "#EBEEEF",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 5,
  },
  child1view4: {
    display: "flex",
    flexDirection: "row",
    gap: 12,
  },
  view5: {
    marginVertical: 10,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    marginHorizontal: 5,
  },

  chipSelected: {
    backgroundColor: "#E5E9FF",
    borderColor: "#4A6CF7",
  },
  chipText: {
    fontSize: 14,
    color: "#000",
  },
  chipTextSelected: {
    color: "#4A6CF7",
    fontWeight: "600",
  },
  item: {
    padding: 10,
    marginHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "#eee",
  },
  selectedItem: {
    backgroundColor: "#007BFF",
  },
  itemText: {
    color: "#333",
  },
  selectedText: {
    color: "#fff",
    fontWeight: "bold",
  },
  list: {
    paddingVertical: 10,
  },
  view6: {
    marginVertical: 12,
  },
  toptxt: {
    fontSize: 16,
    fontWeight: "800",
  },
  list1: {
    paddingHorizontal: 10,
  },
  card: {
    marginRight: 15,
    alignItems: "center",
    width: 200,
  },
  image: {
    width: 200,
    height: 120,
    resizeMode: "cover",
    borderRadius: 10,
  },
  text: {
    marginTop: 6,
    fontSize: 14,
    textAlign: "center",
    fontWeight: "600",
  },
  label: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
  },
  view8: {
    marginTop: 30,
  },
  justtxt: {
    fontWeight: "600",
    fontSize: 18,
  },
  programList: {
    paddingVertical: 5,
  },
  programChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
    alignItems: "center",
  },
  programChipSelected: {
    borderBottomWidth: 3,
    borderBottomColor: "#4A6CF7",
    paddingBottom: 5,
  },
  programText: {
    fontSize: 14,
    color: "#000",
  },
  programTextSelected: {
    color: "#4A6CF7",
    fontWeight: "600",
  },
  marketImage: {
    height: 80,
    width: 100,
    borderRadius: 8,
  },

  lasttxt: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginHorizontal: 12,
    width: 220,
  },
  view10: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    padding: 10,
  },
  marketview: {
    marginRight: 15,
  },
  marketImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  lasttxt: {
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
