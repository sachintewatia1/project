/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'

import { createNativeStackNavigator } from '@react-navigation/native-stack'
// import HomeScreen from './src/PersonalDetailsForm';
import PersonalDetailsForm from './src/PersonalDetailsForm';
import Login from './src/Login';
import Otp from './src/Otp';
import Maintab from './src/Main/Maintab';


const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="HomeScreen"  component={PersonalDetailsForm}  options={{ headerShown: false }}/>
        <Stack.Screen name="Login"  component={Login}  />
       <Stack.Screen name="Otp"  component={Otp}  />
        <Stack.Screen name="Maintab"  component={Maintab}  options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

// const styles = StyleSheet.create({})
// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Image,
//   TouchableOpacity,
// } from "react-native";
// // import Icon from "react-native-vector-icons/Ionicons";
// import Pdf from "react-native-pdf";

// const CatalogScreen = ({ navigation }: any) => {
//   const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

//   const data = [
//     { id: "1", name: "File name", size: "24KB", url: require('../Main/hi11.pdf') },
//     // { id: "2", name: "File name", size: "24KB", url: "https://morth.nic.in/sites/default/files/dd12-13_0.pdf" },
//     // { id: "3", name: "File name", size: "24KB", url: "https://morth.nic.in/sites/default/files/dd12-13_0.pdf" },
//   ];

//   const renderItem = ({ item }: any) => (
//     <TouchableOpacity style={styles.item} onPress={() => setSelectedPdf(item.url)}>
//       <Image
//         source={{
//           uri: "https://img.icons8.com/color/48/pdf.png",
//         }}
//         style={styles.icon}
//       />
//       <View style={{ flex: 1 }}>
//         <Text style={styles.fileName}>{item.name}</Text>
//         <Text style={styles.fileSize}>{item.size}</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => {
//           if (selectedPdf) {
//             setSelectedPdf(null); // close PDF view
//           } else {
//             navigation.goBack();
//           }
//         }}>
//           {/* <Icon name="arrow-back" size={24} color="#000" /> */}
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Catalogs</Text>
//       </View>

//       {/* Show PDF if selected */}
//       {selectedPdf ? (
//         <Pdf
//           source={{ uri: selectedPdf, cache: true }}
//           style={{ flex: 1 }}
//         />
//       ) : (
//         <FlatList
//           data={data}
//           keyExtractor={(item) => item.id}
//           renderItem={renderItem}
//           ItemSeparatorComponent={() => <View style={styles.separator} />}
//         />
//       )}
//     </View>
//   );
// };

// export default CatalogScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff" },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#eee",
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "600",
//     marginLeft: 15,
//   },
//   item: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 15,
//   },
//   icon: {
//     width: 35,
//     height: 35,
//     marginRight: 15,
//   },
//   fileName: {
//     fontSize: 16,
//     fontWeight: "500",
//     color: "#000",
//   },
//   fileSize: {
//     fontSize: 14,
//     color: "#888",
//   },
//   separator: {
//     height: 1,
//     backgroundColor: "#eee",
//     marginLeft: 65,
//   },
// });

// import { StyleSheet, Text, View,FlatList, TouchableOpacity } from 'react-native'
// import React from 'react'
// import Pdf from 'react-native-pdf'

// const App = () => {
//   const data=[
//     {id:1, name:"file name", url:require('./Pdf1.pdf')}
//   ];

//   const renderItem=({item})=>{
//     return   (
//       <TouchableOpacity>
//         <Text>{item.name}</Text>
//       </TouchableOpacity>
//     )
//   }
//   return (
//     <View style={styles.main}>
//       <View
//      <FlatList 
//      data={data}
//      renderItem={renderItem}
//      keyExtractor={(item,index)=>item.id}
//      />
//     </View>
//   )
// }

// export default App

// const styles = StyleSheet.create({
//   main:{
//     flex:1,
//   },
//   flatListHolder:{
//     borderWidth:2,
//     flex:1,
//     width:'95%',
//     alignSelf:'center',
//     paddind:10,

//   },
//   itemStyles:{
//     borderWidth:2,
//     marginVertical:5,
//     backgroundColor:'red',
//     padding:10,
//     borderColor:'white',
//     borderRadius:10,
//     width:'95'
//   }

// })

// import React, { useState } from "react";
// import { View, Text, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
// import Pdf, { Source } from "react-native-pdf";

// const pdfFiles: { id: string; name: string; size: string; source: Source | number }[] = [
//   { id: "1", name: "File 1", size: "24KB", source: require("./src/Main/assets/Pdf1.pdf") }, // local pdf
//   { id: "2", name: "File 2", size: "30KB", source: { uri: "http://www.pdf995.com/samples/pdf.pdf", cache: true } },
//   { id: "3", name: "File 3", size: "28KB", source: { uri: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf", cache: true } },
// ];

// export default function App() {
//   const [selectedPdf, setSelectedPdf] = useState<Source | number | null>(null);

//   if (selectedPdf) {
//     return (
//       <View style={{ flex: 1 }}>
//         <TouchableOpacity style={styles.backButton} onPress={() => setSelectedPdf(null)}>
//           <Text style={styles.backText}>← Back</Text>
//         </TouchableOpacity>

//         <Pdf
//           source={selectedPdf} // ✅ Type matches (Source | number)
//           style={styles.pdf}
//           onError={(error) => console.log("PDF Error:", error)}
//         />
//       </View>
//     );
//   }

//   return (
//     <FlatList
//       data={pdfFiles}
//       keyExtractor={(item) => item.id}
//       renderItem={({ item }) => (
//         <TouchableOpacity style={styles.item} onPress={() => setSelectedPdf(item.source)}>
//           <View>
//             <Text style={styles.name}>{item.name}</Text>
//             <Text style={styles.size}>{item.size}</Text>
//           </View>
//         </TouchableOpacity>
//       )}
//     />
//   );
// }

// const styles = StyleSheet.create({
//   item: { flexDirection: "row", padding: 15, alignItems: "center" },
//   name: { fontSize: 16, fontWeight: "500" },
//   size: { fontSize: 12, color: "gray" },
//   pdf: { flex: 1, width: Dimensions.get("window").width, height: Dimensions.get("window").height },
//   backButton: { padding: 10, backgroundColor: "#007AFF" },
//   backText: { color: "white", fontSize: 16 },
// });

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Modal,
// } from "react-native";

// const ActionSheetExample = () => {
//   const [visible, setVisible] = useState(false);

//   return (
//     <View style={styles.container}>
//       {/* Button to open Action Sheet */}
//       <TouchableOpacity style={styles.openBtn} onPress={() => setVisible(true)}>
//         <Text style={{ color: "#fff", fontSize: 16 }}>Open Action Sheet</Text>
//       </TouchableOpacity>

//       {/* Action Sheet */}

//       <Modal
//         animationType="slide"
//         transparent={true}
//         visible={visible}
//         // onRequestClose={() => setVisible(false)}
//       >
//         <View style={styles.overlay}>
//           <View style={styles.sheet}>
//             {/* Header */}
//             <View style={styles.header}>
//               <Text style={styles.title}>Google Review & Earn Rewards!</Text>
//               <TouchableOpacity onPress={() => setVisible(false)}>
//                 <Text style={styles.close}>✕</Text>
//               </TouchableOpacity>
//             </View>

//             {/* Description */}
//             <Text style={styles.description}>
//               Share your experience by leaving a review on our Google page and
//               upload a screenshot. Your feedback helps us improve and serve you
//               better.
//             </Text>

//             {/* Buttons */}
//             <View style={styles.row}>
//               <TouchableOpacity style={styles.outlineBtn}>
//                 <Text style={styles.outlineText}>Leave a Review</Text>
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.outlineBtn}>
//                 <Text style={styles.outlineText}>Upload Screenshot</Text>
//               </TouchableOpacity>
//             </View>

//             {/* Submit */}
//             <TouchableOpacity style={styles.submitBtn}>
//               <Text style={styles.submitText}>Submit</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default ActionSheetExample;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f8f9fa",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   openBtn: {
//     backgroundColor: "#007bff",
//     padding: 15,
//     borderRadius: 10,
//   },
//   overlay: {
//     flex: 1,
//     justifyContent: "flex-end",
//     backgroundColor: "rgba(0,0,0,0.5)",
//   },
//   sheet: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderTopLeftRadius: 16,
//     borderTopRightRadius: 16,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: "bold",
//     flex: 1,
//   },
//   close: {
//     fontSize: 20,
//     color: "#333",
//     marginLeft: 10,
//   },
//   description: {
//     fontSize: 14,
//     color: "#555",
//     marginTop: 10,
//     marginBottom: 20,
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 20,
//   },
//   outlineBtn: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#007bff",
//     borderRadius: 10,
//     padding: 12,
//     marginHorizontal: 5,
//     alignItems: "center",
//   },
//   outlineText: {
//     color: "#007bff",
//     fontWeight: "500",
//   },
//   submitBtn: {
//     backgroundColor: "#007bff",
//     padding: 15,
//     borderRadius: 10,
//     alignItems: "center",
//   },
//   submitText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });
