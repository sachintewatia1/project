import { StyleSheet, Text, View, Image,TouchableOpacity,ScrollView } from 'react-native';
import React from 'react';
// import * as Progress from 'react-native-progress';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// const Tab = createBottomTabNavigator();
import { useState } from 'react';
 

const Profile = () => {
    const [activeTab, setActiveTab] = useState('');
  
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Personal':
        return (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            <Text style={styles.info1}>Mobile Number</Text>
             <Text style={styles.info}>9587565845</Text>
            <Text style={styles.info1}>Email</Text>
             <Text style={styles.info}>test@gmail.com</Text>
            <Text style={styles.info1}>Date of Birth</Text>
            <Text style={styles.info}>Not Added</Text>
            <Text style={styles.info1}>Anniversary </Text>
            <Text style={styles.info}>Not Added</Text>
            <Text style={styles.info1}>Address</Text>
             <Text style={styles.info}>Faridabad</Text>
          </View>
        );
      case 'Documents':
        return (
          <View>
           <View style={styles.card}>
              <Text style={styles.cardTitle}>Document Information</Text>
              <View style={styles.rowSpace}>
                <Text style={styles.cardText}>Aadhar Number</Text>
                <Text style={styles.verified}>Verified</Text>
              </View>
              <Text style={styles.cardTextBold}>998565425236</Text>
              <View style={styles.imageRow}>
                <View style={styles.imageBox}><Text>Front</Text></View>
                <View style={styles.imageBox}><Text>Back</Text></View>
              </View>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>PAN Card Information</Text>
              <View style={styles.rowSpace}>
                <Text style={styles.cardText}>PAN card Number</Text>
                <Text style={styles.verified}>Verified</Text>
              </View>
              <Text style={styles.cardTextBold}>998565425236</Text>
              <View style={[styles.imageBox, { alignSelf: 'center' }]}>
                <Text>Front</Text>
              </View>
            </View>
            </View>

        );
      case 'Bank':
        return (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Document Information</Text>
            <Text style={styles.info1}>Account Holder Name</Text>
            <Text style={styles.info}>Test</Text>
            <Text style={styles.info1}>Bank Name</Text>
            <Text style={styles.info}>Kotak</Text>
            <Text style={styles.info1}>Bank Account Number</Text>
            <Text style={styles.info}>998565425236</Text>
            <Text style={styles.info1}>Bank IFSC Code</Text>
            <Text style={styles.info}>KKBK000500</Text>
            <Text style={styles.info1}>Bank KYC Status</Text>
            <Text style={styles.info}>kYC  Status</Text>
          </View>
        );
      case 'Setting':
        return (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Settings</Text>
            <Text style={styles.info}>Notifications: Enabled</Text>
            <Text style={styles.info}>Language: English</Text>
            <Text style={styles.info}>Privacy Mode: Off</Text>
          </View>
        );
      default:
        return null;
    }
  };

  
    return (
      <ScrollView>



    <View style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.profileImage}>
           {/* <Image
            source={require('../images/pic/landscape.png')} // ✅ Make sure this image exists
            style={styles.profileImage}
          /> */}
          {/* <TouchableOpacity style={styles.cameraIcon}>
            <Icon name="camera" size={16} color="#fff" />
          </TouchableOpacity> */}


          {/* <Image
            source={require('../images/landscape.png')} // ✅ Make sure this image exists
            style={styles.profileImage}
          /> */}
        </View>
        <Text style={styles.username}>Test User</Text>
        <View style={styles.usernameside}>
          <Text style={styles.blue}>Plumber</Text>
          <Text style={styles.gold}>Silver Tier</Text>
        </View>
      </View>
       {/* Tier Progress */}
        <View style={styles.card1}>
          <View style={styles.rowSpaceBetween}>
            <Text style={styles.tierText}>Tier Progress</Text>
            <Text style={styles.tierLevel}>Silver</Text>
          </View>
           <Text style={styles.progressLabel}>Progress to Gold</Text>
          {/* <Progress.Bar progress={0.65} width={null} height={8} color="black" /> */}
          <Text style={styles.earnPoints}>
             Earn <Text style={{ color: 'blue' }}>350 more points</Text> to reach Gold tier
           </Text>
         </View>
         {/* <Tab.Navigator>
            <Tab.Screen name="Bank" component={Bank} />
         </Tab.Navigator> */}

          {/* Tabs */}
        <View style={styles.tabRow}>
          {['Personal', 'Documents', 'Bank', 'Setting'].map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.tabButton, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}>
              <Text
                style={activeTab === tab ? styles.activeTabText : styles.tabText}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {renderTabContent()}
      {/* </ScrollView> */}
    </View>
    </ScrollView>
   
    

  );
};
         
         
         
         {/* Tabs

         <View style={styles.tabRow}>
           {['Personal', 'Documents', 'Bank', 'Setting'].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.tabButton, item === 'Personal' && styles.activeTab]}
            >
              <Text style={item === 'Personal' ? styles.activeTabText : styles.tabText}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Personal Information */}
        {/* <View style={styles.infoCard}>
          <View style={styles.rowSpaceBetween}>
            <Text style={styles.cardTitle}>Personal Information</Text>
            {/* <Icon name="create-outline" size={18} /> */}
          {/* </View>
          <Text style={styles.info}>Mobile Number: 9587565845</Text>
          <Text style={styles.info}>Email: test@gmail.com</Text>
          <Text style={styles.info}>Date of Birth: Not Added</Text>
          <Text style={styles.info}>Date of Anniversary: Not Added</Text>
          <Text style={styles.info}>Address: Faridabad</Text>
        </View>  */}


//   );
// };

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  
  profilecontainer: {
    // borderRadius: 60,
    // overflow: 'hidden',
  },
  cameraIcon: {
    position: 'absolute',
    right: 140,
    top: 50,
    backgroundColor: '#007aff',
    borderRadius: 12,
    padding: 4,
  },
   profileSection: { alignItems: 'center',  },
  profileImage: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#ddd',},
  username: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  usernameside:{
    flexDirection: 'row',
    marginTop: 6,
  },
  blue:{

    backgroundColor: '#D6E4FF',
    color: '#0052CC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 12,
    marginRight: 8,
  },
  gold:{

backgroundColor: '#FFF7E6',
    color: '#FAAD14',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 12,

  },
  card1: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 10,
    marginVertical: 16,
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tierText: {
    fontSize: 14,
    fontWeight: '600',
  },
  tierLevel: {
    color: 'blue',
  },
  progressLabel: {
    marginTop: 8,
    marginBottom: 4,
  },
  earnPoints: {
    marginTop: 6,
    fontSize: 12,
  },

    tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#EEE',
    paddingVertical: 10,
    borderRadius: 8,
    // marginTop: 5,
  },
  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  tabText: { color: '#666' },
  activeTab: { backgroundColor: '#fff', borderRadius: 26 },
  activeTabText: { fontWeight: 'bold', color: '#000' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginVertical: 16,
    elevation: 2,
  },
  cardTitle: { fontSize: 15, fontWeight: 'bold',  },
  info: { fontSize: 15, marginVertical: 1,fontWeight:'500' },
  info1:{fontSize:18, marginTop:10 },

  aadharimage:{ flexDirection: 'row',
    marginTop: 6, },
    infofront:{ backgroundColor: '#D6E4FF',
    color: '#0052CC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 5,
    fontSize: 12,
    marginRight: 8,},

    // cardTitle: { fontWeight: 'bold', marginBottom: 8 },
  cardText: { color: '#555' },
  cardTextBold: { fontWeight: 'bold', marginBottom: 10 },
  rowSpace: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  verified: {
    backgroundColor: '#d4f8e8',
    color: 'green',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  imageBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 30,
    width: '48%',
    alignItems: 'center',
  },

});

