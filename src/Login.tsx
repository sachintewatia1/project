


import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type RootStackParamList = {
  Otp: undefined;
};

const Login = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const handleLogin = () => {
    let newErrors = { email: '', password: '' };
    let isValid = true;

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Enter a valid email';
      isValid = false;
    }

    // Password validation
    if (!password.trim()) {
      newErrors.password = 'Password is required';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      navigation.navigate('Otp');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.image}>
        <Image
          source={require('../images/Login.png')}
          style={styles.logoimage}
        />
      </View>

      <Text style={styles.text1}>Login</Text>

      <View style={styles.heading}>
        <View style={styles.top}>
          <Text style={styles.text2}>Let's get started</Text>
          <Text style={styles.text3}>Create an account</Text>
        </View>

        {/* Email */}
        <View style={styles.inputnext}>
          <Text style={styles.inputlable}>Email</Text>
          <TextInput
            placeholder="example@gmail.com"
            style={styles.input1}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
        </View>

        {/* Password */}
        <View style={styles.inputnext}>
          <Text style={styles.inputlable}>Password</Text>
          <TextInput
            placeholder="password"
            style={styles.input1}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
        </View>

        {/* Login Button */}
        <View style={styles.button}>
          <TouchableOpacity style={styles.button1} onPress={handleLogin}>
            <Text style={styles.buttontext}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6cd7f1ff',
  },
  logoimage: {
    marginTop: 2,
    width: 250,
    height: 250,
  },
  image: {
    alignItems: 'center',
  },
  text1: {
    marginTop: 20,
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  top: {
    marginTop: 20,
  },
  text2: {
    fontSize: 30,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  text3: {},
  heading: {
    paddingLeft: 40,
    paddingRight: 40,
  },
  inputlable: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  input1: {
    marginTop: 5,
    height: 50,
    borderColor: 'white',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  inputnext: {},
  button: {
    marginTop: 20,
  },
  button1: {
    backgroundColor: '#5fe161ff',
    borderRadius: 10,
    alignItems: 'center',
    height: 50,
    justifyContent: 'center',
  },
  buttontext: {
    fontWeight: 'bold',
    fontSize: 30,
    textTransform: 'capitalize',
  },
  errorText: {
    color: 'red',
    marginTop: 5,
    fontSize: 14,
  }
})
