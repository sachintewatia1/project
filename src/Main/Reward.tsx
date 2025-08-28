import { StyleSheet, Text, View,Image,TouchableOpacity,FlatList,ScrollView } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons';


const rewards=
[
   { id:"1" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Iphone.png")},
   { id:"2" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Bike.png")},
   { id:"3" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Iphone.png")},
   { id:"4" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Bike.png")},
    { id:"5" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Iphone.png")},
     { id:"6" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Bike.png")},
      { id:"7" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Iphone.png")},
       { id:"8" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Bike.png")}, 
       { id:"9" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Iphone.png")},
        { id:"10" , title:"win a iphone 16 Pro", points:100 ,image:require("../Main/images/Bike.png")},

];



const RewardsScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="#000" />
        <Text style={styles.headerTitle}>Rewards</Text>
      </View>

      {/* Grid of rewards */}
      <FlatList
        data={rewards}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} resizeMode="contain" />

            {/* Heart icon */}
            <TouchableOpacity style={styles.heart}>
              <Ionicons name="heart-outline" size={20} color="black" />
            </TouchableOpacity>

            {/* Title */}
            <Text style={styles.title}>{item.title}</Text>

            {/* Points button */}
            <TouchableOpacity style={styles.pointsBtn}>
              <Text style={styles.pointsText}>{item.points} pts</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

export default RewardsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    elevation: 2,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", marginLeft: 10 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    flex: 1,
    marginHorizontal: 5,
    elevation: 2,
  },
  image: { width: "100%", height: 100, borderRadius: 10 },
  heart: { position: "absolute", top: 15, right: 10 },
  title: { fontSize: 14, fontWeight: "500", marginTop: 10 },
  pointsBtn: {
    backgroundColor: "#007bff",
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 10,
    alignItems: "center",
  },
  pointsText: { color: "#fff", fontWeight: "600" },
});