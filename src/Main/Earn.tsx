
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  FlatList,ScrollView
} from 'react-native';
// import { ScrollView } from 'react-native/types_generated/index';

const shareOptions = [
  { id: '1', label: 'Whatsapp', icon: require('../Main/images/Whats.png') },
  { id: '2', label: 'SMS', icon: require('../Main/images/Sms.png') },
  { id: '3', label: 'Email', icon: require('../Main/images/Mail.png') },
  { id: '4', label: 'More', icon: require('../Main/images/More.png') },
];

const contacts = [
  { id: '1', name: 'Username', phone: '+91 9876543210' },
  { id: '2', name: 'Username', phone: '+91 9876543210' },
  { id: '3', name: 'Username', phone: '+91 9876543210' },
  { id: '4', name: 'Username', phone: '+91 9876543210' },
  { id: '5', name: 'Username', phone: '+91 9876543210' },
  { id: '6', name: 'Username', phone: '+91 9876543210' },
  { id: '7', name: 'Username', phone: '+91 9876543210' },
  { id: '8', name: 'Username', phone: '+91 9876543210' },
  { id: '9', name: 'Username', phone: '+91 9876543210' },
  { id: '10', name: 'Username', phone: '+91 9876543210' },
  { id: '11', name: 'Username', phone: '+91 9876543210' },
  { id: '12', name: 'Username', phone: '+91 9876543210' },

];

const Earn = () => {
  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Earn 100 Points!</Text>
        <Text style={styles.headerSub}>
          Invite your contacts and friends & family to EzeOne. Earn on their successful signup.
        </Text>
        <Image
          source={require('../Main/images/Logo.png')}
          style={styles.bannerImage}
          resizeMode="contain"
        />
      </View>

      {/* Share */}
      <View style={styles.shareContainer}>
        <Text style={styles.shareTitle}>Invite</Text>
        <View style={styles.shareOptions}>
          {shareOptions.map(item => (
            <View key={item.id} style={styles.shareItem}>
              <Image source={item.icon} style={styles.shareIcon} />
              <Text style={styles.shareLabel}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Search */}
      <TextInput
        style={styles.searchInput}
        placeholder="Search rewards, offers, or help..."
        placeholderTextColor="#999"
      />

      {/* Contact*/}
      <ScrollView>
      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.contactItem}>
            <Image source={require('../Main/images/User.png')} style={styles.user} />
            <View>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactPhone}>{item.phone}</Text>
            </View>
            <TouchableOpacity style={styles.inviteButton}>
              <Text style={styles.inviteText}>INVITE</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      </ScrollView>
    </View>
  );
};

export default Earn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#1D3E9A',
    // paddingHorizontal: 20,
    paddingTop: 60,
    // paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  headerSub: {
    fontSize: 15,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
  },
  bannerImage: {
    width: 350,
    height: 200,
    marginTop: 20,
  },
  shareContainer: {
    padding: 16,
  },
  shareTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  shareOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  shareItem: {
    alignItems: 'center',
  },
  shareIcon: {
    width: 40,
    height: 40,
    marginBottom: 5,
  },
  shareLabel: {
    fontSize: 12,
    color: '#000',
  },
  searchInput: {
    marginHorizontal: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 8,
    fontSize: 14,
    color: '#000',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomColor: '#d2dbf5ff',
    borderBottomWidth: 1,
  },
  user: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  contactName: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  contactPhone: {
    fontSize: 13,
    color: '#666',
  },
  inviteButton: {
    marginLeft: 'auto',
    borderColor: '#1D3E9A',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  inviteText: {
    color: '#1D3E9A',
    fontWeight: 'bold',
  },
});