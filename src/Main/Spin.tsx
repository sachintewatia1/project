import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
} from "react-native";

const recentSpins = [
  { id:"1",day: "Jan 6", value: 5 },
  { id:"2",day: "Jan 5", value: 0 },
  { id:"3",day: "Jan 4", value: 10 },
  { id:"4",day: "Jan 3", value: 5 },
  { id:"5",day: "Jan 2", value: 25 },
];

export default function SpinWinScreen() {
  return (
    
        <View style={styles.container} >
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Spin & Win</Text>
      </View>

      
      <Text style={styles.subtitle}>
        Spin the wheel and win rewards{"\n"}One spin per day - Make it count!
      </Text>

      {/* Wheel Placeholder with Pointer
    //   <View style={styles.wheelWrapper}>
    //     <View style={styles.pointer} />
    //     <View style={styles.wheel} />
    //   </View> */}

      {/* Spin Button */}
      <TouchableOpacity style={styles.spinButton}>
        <Text style={styles.spinButtonText}>Spin to Win</Text>
      </TouchableOpacity>

      {/* Daily Streak Card */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.cardTitle}>Daily Streak</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>3 days</Text>
          </View>
        </View>
        
        <Text style={styles.progressText}>Streak Bonus Progress</Text>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: "42%" }]} />
        </View>
        <View style={styles.row}>
          <Text style={styles.nextBonus}> Next bonus: 10 points</Text>
          <Text style={styles.keepSpinning}>Keep spinning daily!</Text>
        </View>
      </View>

      {/* Recent Spins */}
      <Text style={styles.sectionTitle}>Recent Spins</Text>
      <FlatList
        data={recentSpins}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => (
          <View style={styles.spinBox}>
            <Text style={styles.spinValue}>{item.value}</Text>
            <Text style={styles.spinDay}>{item.day}</Text>
          </View>

        )}
      />
      </View>
   
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#3f3ccf",
    flex: 1,
    // alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 10,
  },
  headerTitle: {
    width:100,
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },
  subtitle: {
    textAlign: "center",
    color: "#ddd",
    fontSize: 14,
    marginBottom: 20,
  },
  wheelWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  wheel: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#ffb84d", // placeholder
    borderWidth: 6,
    borderColor: "#3498db",
  },
  pointer: {
    position: "absolute",
    top: -15,
    width: 0,
    height: 0,
    borderLeftWidth: 20,
    borderRightWidth: 20,
    borderBottomWidth: 30,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: "yellow",
    zIndex: 1,
  },
  spinButton: {
    width:"100%",
    marginTop: 10,
    backgroundColor: "#ffb300",
    paddingVertical: 15,
    
    borderRadius: 30,
    alignItems: "center",     
    justifyContent: "center", 
    
    
  },
  spinButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
    
  },
  card: {
    marginTop: 30,
    backgroundColor: "#4c49e6",
    padding: 15,
    borderRadius: 12,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  badge: {
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  badgeText: {
    color: "#3f3ccf",
    fontWeight: "600",
  },
  progressText: {
    color: "#ddd",
    fontSize: 12,
    marginTop: 10,
  },
  progressBarBackground: {
    marginVertical: 8,
    height: 6,
    backgroundColor: "#6666cc",
    borderRadius: 3,
    
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#ffb300",
  },
  nextBonus: {
    color: "#fff",
    fontSize: 12,
  },
  keepSpinning: {
    color: "#fff",
    fontSize: 12,
  },
  sectionTitle: {
    marginTop: 25,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
   
  },
  flatListContainer: {
    marginTop: 10,
    paddingVertical: 1,
  },
  spinBox: {
    width: 60,
    height: 70,
    backgroundColor: "#4c49e6",
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
    // justifyContent: "center",
    marginRight: 10,
  },
  spinValue: {
    color: "#ffb300",
    fontSize: 18,
    fontWeight: "700",
  },
  spinDay: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
  },
});


