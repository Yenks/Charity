import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Pressable
} from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";


const interests = [
  "No Poverty",
  "Gender Equality",
  "Help Elders",
  "Zero Hunger",
  "Clean Water",
  "Reduced trash",
  "Good Health and Well Being",
];

const AOIScreen = () => {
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
  const navigation = useNavigation();

  return (
    
    <SafeAreaView style={styles.container}>
      {/* Text Main View */}
      <View style={styles.Viewtxt}>
        <Text style={styles.ftxt}>Areas you like?</Text>
        <Text style={styles.stxt}>Pick the areas that appeal to you most</Text>
      </View>

      {/* Interest section View */}
      <FlatList
        data={interests}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
      />

      {/* Continue Button */}

      <Pressable style={styles.btn}  onPress={() => navigation.navigate("SignUp")}>
              <Text style={styles.btnText}
              //onPress={() => navigation.navigate("Splash")}
              >Continue</Text>
            </Pressable>
    </SafeAreaView>
  );
};

export default AOIScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 20,
    marginTop: 40,
  },
  Viewtxt: {
    alignItems: "center",
    marginBottom: 20,
  },
  ftxt: {
    fontWeight: "700",
    fontSize: 32,
    textAlign: "center",
  },
  stxt: {
    fontSize: 16,
    textAlign: "center",
    color: "#6C7072",
    marginTop: 8,
  },
  list: {
    alignItems: "center",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    marginHorizontal: 5,
    marginBottom: 10,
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
  btn:{
    bottom:0,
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
