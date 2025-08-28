import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
 import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Maintab: undefined;
};

const Otp = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.text1}>enter your</Text>
        <Text style={styles.text1}>verification code</Text>

        <View style={styles.input}>
          <TextInput placeholder="1" style={styles.inputlable} />
          <TextInput placeholder="1" style={styles.inputlable} />
          <TextInput placeholder="1" style={styles.inputlable} />
          <TextInput placeholder="1" style={styles.inputlable} />
        </View>

        <View style={styles.heading1}>
          <Text style={styles.text2}>We send verification code to your</Text>
          <Text style={styles.text2}>email sachin****@gmail.com,You can</Text>
          <Text style={styles.text2}>check your index</Text>
        </View>
        <View style={styles.button}>
          <TouchableOpacity
            style={styles.button1}
             onPress={() => navigation.navigate('Maintab')}
          >
            <Text style={styles.buttontext}>verify</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#6cd7f1ff' },
  heading: {
    paddingLeft: 40,
    paddingRight: 40,
    marginTop: 20,
  },
  text1: {
    // textAlign:'center',
    fontSize: 40,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  input: {
    flexDirection: 'row',
    gap: 25,
  },
  inputlable: {
    marginTop: 20,
    height: 60,
    width: 60,
    borderColor: 'white',
    borderWidth: 2,
    // marginBottom:20,
    borderRadius: 10,
    // paddingHorizontal: 15,
    textAlign: 'center',
  },
  heading1: {
    // fontSize: 20,
    marginTop:30,
  },
  text2:{

 fontSize:20,
//  marginTop


  },


  button: {
    marginTop: 20,
    //
  },
  button1: {
    backgroundColor: '#5fe161ff',
    borderRadius: 10,
    alignItems: 'center',
    // paddingVertical:15,
    height: 50,
    //  paddingLeft:40,
    // paddingRight:40,
    justifyContent: 'center',
  },
  buttontext: {
    fontWeight: 'bold',
    fontSize: 30,
    textTransform: 'capitalize',
  },
});
