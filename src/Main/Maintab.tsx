// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const Maintab = () => {
//   return (
//     <View>
//       <Text>Mai</Text>
//     </View>
//   )
// }

// export default Maintab


// const styles = StyleSheet.create({})import { StyleSheet, Text, View } from 'react-native'

// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
// import Home from './Home';
// import Profile from './Profile';

// import Earn from './Earn';
// import LeaderboardScreen from './LeaderboardScreen';
// import Catalogs from './Catalogs';


// const Tab = createBottomTabNavigator();


// const Maintab = () => {
//   return (
//     <Tab.Navigator
      
//     >
//       <Tab.Screen name="Home" component={Home} />
//        <Tab.Screen name="Profile" component={Profile} />
//       <Tab.Screen name="InviteScreen" component={Earn}/>
//       <Tab.Screen name="Leaderboard" component={LeaderboardScreen}/>
//             {/* <Tab.Screen name="Catalogs" component={Catalogs}/> */}

//         </Tab.Navigator>
//   );
// };



    import { StyleSheet, Text, View,TouchableOpacity } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons'; // ✅ import icons
 import Svg, { Path } from "react-native-svg";

import Home from './Home';
import Profile from './Profile';
import Earn from './Earn';
import LeaderboardScreen from './LeaderboardScreen';
import Catalogs from './Catalogs';
import Scan from './Scan';
import Reward from './Reward';
import Spin from './Spin';


const Tab = createBottomTabNavigator();
// function TabBarBackground() {
//   return (
//     <Svg width="100%" height="70" style={{ position: "absolute", bottom: 0 }}>
//       <Path
//         d={`
//           M0 0 
//           H100 
//           C150 0, 170 0, 180 35
//           C190 70, 230 70, 240 35
//           C250 0, 270 0, 320 0 
//           H500 V70 H0 Z
//         `}
//         fill="white"
//         stroke="#eee"

//       />
//     </Svg>
//   );
// }

function CustomButton({ children, onPress }: any) {
  return (
    <TouchableOpacity style={styles.customBtn} onPress={onPress}>
      {children}
    </TouchableOpacity>
  );
}

const Maintab = () => {
  return (
    <Tab.Navigator
     screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: "relative",
          height: 60,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          backgroundColor: "transparent",
          elevation: 0,
        },
        tabBarActiveTintColor: "#007bff",
        tabBarInactiveTintColor: "gray",
      }}
         
    >
      <Tab.Screen name="Home" component={Home} 
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }} />
      <Tab.Screen name="Profile" component={Profile} options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="gift-outline" size={24} color={color} />
          ),
        }}/>
         
      <Tab.Screen name="InviteScreen" component={Earn} 
      options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={24} color={color} />
          ),
        }}/>

        <Tab.Screen name="Scan" component={Scan}
         options={{
          tabBarButton: (props) => (
            <CustomButton {...props}>
              <View style={styles.centerIcon}>
                <Ionicons name="qr-code-outline" size={28} color="#fff" />
              </View>
            </CustomButton>
          ),
        }}/>
      <Tab.Screen name="Leaderboard" component={LeaderboardScreen} 
      options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="bar-chart-outline" size={24} color={color} />
          ),
        }}/>
     
      <Tab.Screen name="Reward" component={Reward} 
      options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="gift-outline" size={24} color={color} />
          ),
        }}/>

        <Tab.Screen name="Spin" component={Spin} 
      options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="trophy-outline" size={24} color={color} />
          ),
        }}/>
    </Tab.Navigator>
    
    
  );
};

export default Maintab;

  

const styles = StyleSheet.create({
  customBtn: {
    top: -20,
    justifyContent: "center",
    alignItems: "center",
  },
  centerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom:20
  },
})

// import { StyleSheet, View, TouchableOpacity } from "react-native";
// import React from "react";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import Ionicons from "react-native-vector-icons/Ionicons"; // ✅ Correct import
// import Svg, { Path } from "react-native-svg";

// import Home from "./Home";
// import Profile from "./Profile";
// import Earn from "./Earn";
// import LeaderboardScreen from "./LeaderboardScreen";
// import Catalogs from "./Catalogs";
// import Scan from "./Scan";

// const Tab = createBottomTabNavigator();

// // ✅ Background Curve
// const TabBarBackground = () => (
//   <Svg width="100%" height="70" style={{ position: "absolute", bottom: 0 }}>
//     <Path
//       d={`
//         M0 0 
//         H100 
//         C150 0, 170 0, 180 35
//         C190 70, 230 70, 240 35
//         C250 0, 270 0, 320 0 
//         H500 V70 H0 Z
//       `}
//       fill="white"
//       stroke="#eee"
//     />
//   </Svg>
// );

// // ✅ Custom Middle Button
// const CustomButton = ({ children, onPress }: any) => (
//   <TouchableOpacity style={styles.customBtn} onPress={onPress}>
//     {children}
//   </TouchableOpacity>
// );

// const Maintab = () => {
//   return (
//     <View style={{ flex: 1 }}>
//       <Tab.Navigator
//         screenOptions={{
//           headerShown: false,
//           tabBarShowLabel: true,
//           tabBarStyle: {
//             position: "absolute",
//             height: 60,
//             borderTopLeftRadius: 20,
//             borderTopRightRadius: 20,
//             backgroundColor: "transparent", // so SVG shows
//             elevation: 0,
//           },
//           tabBarActiveTintColor: "#007bff",
//           tabBarInactiveTintColor: "gray",
//         }}
//       >
//         <Tab.Screen
//           name="Home"
//           component={Home}
//           options={{
//             tabBarIcon: ({ color }) => (
//               <Ionicons name="home-outline" size={24} color={color} />
//             ),
//           }}
//         />

//         <Tab.Screen
//           name="Profile"
//           component={Profile}
//           options={{
//             tabBarIcon: ({ color }) => (
//               <Ionicons name="gift-outline" size={24} color={color} />
//             ),
//           }}
//         />

//         <Tab.Screen
//           name="Scan"
//           component={Scan}
//           options={{
//             tabBarButton: (props) => (
//               <CustomButton {...props}>
//                 <View style={styles.centerIcon}>
//                   <Ionicons name="qr-code-outline" size={28} color="#fff" />
//                 </View>
//               </CustomButton>
//             ),
//           }}
//         />

//         <Tab.Screen
//           name="InviteScreen"
//           component={Earn}
//           options={{
//             tabBarIcon: ({ color }) => (
//               <Ionicons name="person-outline" size={24} color={color} />
//             ),
//           }}
//         />

//         <Tab.Screen
//           name="Leaderboard"
//           component={LeaderboardScreen}
//           options={{
//             tabBarIcon: ({ color }) => (
//               <Ionicons name="bar-chart-outline" size={24} color={color} />
//             ),
//           }}
//         />
//       </Tab.Navigator>

//       {/* ✅ Keep SVG background OUTSIDE Navigator */}
//       <TabBarBackground />
//     </View>
//   );
// };

// export default Maintab;

// const styles = StyleSheet.create({
//   customBtn: {
//     top: -20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   centerIcon: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: "#007bff",
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 5,
//   },
// });
