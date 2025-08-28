// // import  { useState } from "react";
// // import { StyleSheet, Text, View ,FlatList,
// //   Image,
// //   TouchableOpacity,} from 'react-native'
// // import React from 'react'
// // import Pdf from 'react-native-pdf'
// // // import { ViewPropTypes } from 'deprecated-react-native-prop-types';



// // const Catalogs =  ({ navigation }: any) => {


// //  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

// //   const data = [
// //     { id: "1", name: "File name", size: "24KB", url: "http://www.africau.edu/images/default/sample.pdf" },
// //     { id: "2", name: "File name", size: "24KB", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
// //     { id: "3", name: "File name", size: "24KB", url: "http://www.orimi.com/pdf-test.pdf" },
// //   ];

// //   const renderItem = ({ item }: any) => (
// //     <TouchableOpacity style={styles.item} onPress={() => setSelectedPdf(item.url)}>
// //       <Image
// //         source={{
// //           uri: "https://img.icons8.com/color/48/pdf.png",
// //         }}
// //         style={styles.icon}
// //       />
// //       <View style={{ flex: 1 }}>
// //         <Text style={styles.fileName}>{item.name}</Text>
// //         <Text style={styles.fileSize}>{item.size}</Text>
// //       </View>
// //     </TouchableOpacity>
// //   );

// //   return (
// //     <View style={styles.container}>
// //       {/* Header */}
// //       <View style={styles.header}>
// //         <TouchableOpacity onPress={() => {
// //           if (selectedPdf) {
// //             setSelectedPdf(null); // close PDF view
// //           } else {
// //             navigation.goBack();
// //           }
// //         }}>
// //           {/* <Icon name="arrow-back" size={24} color="#000" /> */}
// //         </TouchableOpacity>
// //         <Text style={styles.headerTitle}>Catalogs</Text>
// //       </View>

// //       {/* Show PDF if selected */}
// //       {selectedPdf ? (
// //         <Pdf
// //           source={{ uri: selectedPdf, cache: true }}
// //           style={{ flex: 1 }}
// //         />
// //       ) : (
// //         <FlatList
// //           data={data}
// //           keyExtractor={(item) => item.id}
// //           renderItem={renderItem}
// //           ItemSeparatorComponent={() => <View style={styles.separator} />}
// //         />
// //       )}
// //     </View>
// //   );
// // };

// // export default Catalogs;

// // const styles = StyleSheet.create({
// //   container: { flex: 1, backgroundColor: "#fff" },
// //   header: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     padding: 15,
// //     borderBottomWidth: 1,
// //     borderBottomColor: "#eee",
// //   },
// //   headerTitle: {
// //     fontSize: 18,
// //     fontWeight: "600",
// //     marginLeft: 15,
// //   },
// //   item: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     padding: 15,
// //   },
// //   icon: {
// //     width: 35,
// //     height: 35,
// //     marginRight: 15,
// //   },
// //   fileName: {
// //     fontSize: 16,
// //     fontWeight: "500",
// //     color: "#000",
// //   },
// //   fileSize: {
// //     fontSize: 14,
// //     color: "#888",
// //   },
// //   separator: {
// //     height: 1,
// //     backgroundColor: "#eee",
// //     marginLeft: 65,
// //   },
// // });
// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Image,
//   TouchableOpacity,
// } from "react-native";
// import Pdf from "react-native-pdf";
// // import Icon from "react-native-vector-icons/Ionicons";

// const Catalogs = () => {
//   const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

//   const data = [
//     { id: "1", name: "Product Catalog", size: "24KB", url: "http://www.africau.edu/images/default/sample.pdf" },
//     { id: "2", name: "Price List", size: "30KB", url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" },
//     { id: "3", name: "Offer Sheet", size: "20KB", url: "http://www.orimi.com/pdf-test.pdf" },
//   ];

//   const renderItem = ({ item }: any) => (
//     <TouchableOpacity style={styles.item} onPress={() => setSelectedPdf(item.url)}>
//       <Image
//         source={{ uri: "https://img.icons8.com/color/48/pdf.png" }}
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
//         <TouchableOpacity onPress={() => setSelectedPdf(null)}>
//           {/* <Icon name="arrow-back" size={24} color="#000" /> */}
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Catalogs</Text>
//       </View>

//       {/* Show PDF or List */}
//       {selectedPdf ? (
//         <Pdf
//           source={{ uri: selectedPdf, cache: true }}
//           style={{ flex: 1 }}
//           onError={(error) => console.log(error)}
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

// export default Catalogs;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff" },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     padding: 15,
//     borderBottomWidth: 1,
//     borderBottomColor: "#eee",
//   },
//   headerTitle: { fontSize: 18, fontWeight: "600", marginLeft: 15 },
//   item: { flexDirection: "row", alignItems: "center", padding: 15 },
//   icon: { width: 35, height: 35, marginRight: 15 },
//   fileName: { fontSize: 16, fontWeight: "500", color: "#000" },
//   fileSize: { fontSize: 14, color: "#888" },
//   separator: { height: 1, backgroundColor: "#eee", marginLeft: 65 },
// });
// // 
// import { StyleSheet, Text, View,FlatList, Touchable, TouchableOpacity } from 'react-native'
// import React from 'react'
// import Pdf from 'react-native-pdf'
// // import { FlatList } from 'react-native/types_generated/index'

// const Catalogs = () => {
//     const data=[
//       {  id:1, name:File },
//        {  id:2, name:File },
//         {  id:3, name:File },
//          {  id:4, name:File },
//     ]
//     ;
//     const renderItem=({item})=>{
//         return(
//             <TouchableOpacity>
//                 <Text>{item?.name}</Text>
//             </TouchableOpacity>
//         )
//     }
//   return (
//     <View style={styles.container}>
//       <FlatList 
//       data={data}
//       renderItem={renderItem}
//       keyExtractor={(item,index)=>item?.id}
//       />
//     </View>
//   )
// }

// export default Catalogs

// const styles = StyleSheet.create({
//     container:{flex:1,}
// })

// import React from "react";
// import { StyleSheet, Text, View, FlatList, TouchableOpacity } from "react-native";

// type PdfItem = {
//   id: string;
//   name: string;
//   url: string;
// };

// const Catalogs = () => {
//   const data: PdfItem[] = [
//     { id: "1", name: "Product Catalog", url: require('./Pdf1.pdf') },
//     // { id: "2", name: "Price List", url: "https://www.africau.edu/images/default/sample.pdf" },
//     // { id: "3", name: "User Guide", url: "https://www.orimi.com/pdf-test.pdf" },
//     { id: "2", name: "Warranty Info", url: require('./Pdf2.pdf') },
//   ];

//   const renderItem = ({ item }: { item: PdfItem }) => {
//     return (
//       <TouchableOpacity
//         style={styles.item}
//         onPress={() => {
//           // Later you can use react-native-pdf or Linking.openURL
//           console.log("Open PDF:", item.url);
//         }}
//       >
//         <Text style={styles.name}>{item.name}</Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={data}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//       />
//     </View>
//   );
// };

// export default Catalogs;

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16 },
//   item: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderColor: "#ddd",
//   },
//   name: {
//     fontSize: 16,
//     fontWeight: "500",
//   },
// });
// import React, { useState } from "react";
// import { StyleSheet, Text, View, FlatList, TouchableOpacity, Dimensions } from "react-native";
// import Pdf from "react-native-pdf";

// type PdfItem = {
//   id: string;
//   name: string;
//   url: any;
// };

// const Catalogs = () => {
//   const [selectedPdf, setSelectedPdf] = useState<any>(null);

//   const data: PdfItem[] = [
//     { id: "1", name: "Product Catalog", url: require("./Pdf1.pdf") },
//     { id: "2", name: "Warranty Info", url: require("./Pdf2.pdf") },
//   ];

//   const renderItem = ({ item }: { item: PdfItem }) => {
//     return (
//       <TouchableOpacity
//         style={styles.item}
//         onPress={() => setSelectedPdf(item.url)}
//       >
//         <Text style={styles.name}>{item.name}</Text>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {/* List of PDFs */}
//       <FlatList
//         data={data}
//         renderItem={renderItem}
//         keyExtractor={(item) => item.id}
//       />

//       {/* Show PDF if selected */}
//       {selectedPdf && (
//         <View style={styles.pdfContainer}>
//           <Pdf
//             source={selectedPdf}
//             style={styles.pdf}
//             onError={(error) => {
//               console.log("PDF load error:", error);
//             }}
//           />
//         </View>
//       )}
//     </View>
//   );
// };

// export default Catalogs;

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16 },
//   item: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderColor: "#ddd",
//   },
//   name: {
//     fontSize: 16,
//     fontWeight: "500",
//   },
//   pdfContainer: {
//     flex: 1,
//     marginTop: 20,
//     borderWidth: 1,
//     borderColor: "#ccc",
//   },
//   pdf: {
//     flex: 1,
//     width: Dimensions.get("window").width - 32,
//     height: 400, // You can adjust height
//   },
// });
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";
import Pdf from "react-native-pdf";

const CatalogScreen = ({ navigation }: any) => {
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const data = [
    { id: "1", name: "File name", size: "24KB", url: "https://morth.nic.in/sites/default/files/dd12-13_0.pdf" },
    { id: "2", name: "File name", size: "24KB", url: "https://morth.nic.in/sites/default/files/dd12-13_0.pdf" },
    { id: "3", name: "File name", size: "24KB", url: "https://morth.nic.in/sites/default/files/dd12-13_0.pdf" },
  ];

  const renderItem = ({ item }: any) => (
    <TouchableOpacity style={styles.item} onPress={() => setSelectedPdf(item.url)}>
      <Image
        source={{
          uri: "https://img.icons8.com/color/48/pdf.png",
        }}
        style={styles.icon}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.fileName}>{item.name}</Text>
        <Text style={styles.fileSize}>{item.size}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
          if (selectedPdf) {
            setSelectedPdf(null); // close PDF view
          } else {
            navigation.goBack();
          }
        }}>
          {/* <Icon name="arrow-back" size={24} color="#000" /> */}
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Catalogs</Text>
      </View>

      {/* Show PDF if selected */}
      {selectedPdf ? (
        <Pdf
          source={{ uri: selectedPdf, cache: true }}
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </View>
  );
};

export default CatalogScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 15,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  icon: {
    width: 35,
    height: 35,
    marginRight: 15,
  },
  fileName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#000",
  },
  fileSize: {
    fontSize: 14,
    color: "#888",
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginLeft: 65,
  },
});
