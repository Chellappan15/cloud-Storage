import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import Octicons from '@react-native-vector-icons/octicons';
import { router } from 'expo-router';
import { AddUser, LoginUser, UserAuthDetails } from '../apiservices/api-services';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ToastManager, { Toast } from 'toastify-react-native';
import { toastConfig } from '../utils/ui/CustomToast';

const { width } = Dimensions.get('window');

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const login = async () => {
    if (email === "") {
      Toast.show({
        type: "error",
        text1: "Email is required",
        position: "top",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Toast.show({
        type: "error",
        text1: "Invalid email format",
        position: "top",
      });
      return;
    }
    if (password === "") {
      Toast.show({
        type: "error",
        text1: "Password is required",
        position: "top",
      });
      return;
    }
    if (password.length < 8) {
      Toast.show({
        type: "error",
        text1: "Password must be at least 8 characters",
        position: "top",
      });
      return;
    }
    const userDetails: Partial<UserAuthDetails> = {
      UserEmail: email,
      Password: password
    }
    const res = await LoginUser(userDetails);
    if (res?.status) {
      router.replace("/(tabs)");
    } else {
      Toast.show({
        type: "error",
        text1: "Login failed",
        text2: res?.message,
        position: "top",
      });
    }
  }

  const addUser = async () => {
    if (name === "") {
      Toast.show({
        type: "error",
        text1: "Name is required",
        position: "top",
      });
      return;
    }
    if (email === "") {
      Toast.show({
        type: "error",
        text1: "Email is required",
        position: "top",
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Toast.show({
        type: "error",
        text1: "Invalid email format",
        position: "top",
      });
      return;
    }
    if (password === "") {
      Toast.show({
        type: "error",
        text1: "Password is required",
        position: "top",
      });
      return;
    }
    if (password.length < 8) {
      Toast.show({
        type: "error",
        text1: "Password must be at least 8 characters",
        position: "top",
      });
      return;
    }
    const userDetails: UserAuthDetails = {
      UserEmail: email,
      Password: password,
      Name: name
    }
    const response = await AddUser(userDetails);
    if (response?.status) {
      router.replace("/(tabs)")
    } else {
      Toast.show({
        type: "error",
        text1: "Upload failed",
        text2: response?.message,
        position: "top",
      });
    }
  }

  return (
    <LinearGradientView style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          {/* Header Branding */}
          <View style={styles.headerContainer}>
            <View style={styles.logoCircle}>
              <MaterialIcons name="flash-on" size={40} color="#FFF" />
            </View>
            <Text style={styles.brandName}>NEXUS</Text>
            <Text style={styles.subtitle}>
              {isLogin ? 'Welcome back! Design your world.' : 'Join us and start creating.'}
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            {/* Toggle Tabs */}
            <View style={styles.tabContainer}>
              <TouchableOpacity
                style={[styles.tab, isLogin && styles.activeTab]}
                onPress={() => setIsLogin(true)}
              >
                <Text style={[styles.tabText, isLogin && styles.activeTabText]}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.tab, !isLogin && styles.activeTab]}
                onPress={() => setIsLogin(false)}
              >
                <Text style={[styles.tabText, !isLogin && styles.activeTabText]}>Sign Up</Text>
              </TouchableOpacity>
            </View>

            {/* Inputs */}
            <View style={styles.form}>
              {!isLogin && (
                <View style={styles.inputWrapper}>
                  <MaterialIcons name="person-outline" size={20} color="#6C63FF" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Full Name"
                    placeholderTextColor="#A0A0B0"
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              )}

              <View style={styles.inputWrapper}>
                <MaterialIcons name="mail-outline" size={20} color="#6C63FF" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  placeholderTextColor="#A0A0B0"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={styles.inputWrapper}>
                <MaterialIcons name="lock" size={20} color="#6C63FF" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#A0A0B0"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                  <Octicons
                    name={showPassword ? 'eye' : 'eye-closed'}
                    size={20}
                    color="#A0A0B0"
                  />
                </TouchableOpacity>
              </View>

              {isLogin && (
                <TouchableOpacity style={styles.forgotPasswordAlign}>
                  <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>
              )}

              {/* Action Button */}
              <TouchableOpacity style={styles.submitButton} activeOpacity={0.8} onPress={() => {
                if (isLogin) {
                  login()
                } else {
                  addUser()
                }
              }}>
                <Text style={styles.submitButtonText}>
                  {isLogin ? 'GET STARTED' : 'CREATE ACCOUNT'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Social Logins */}
          {/* <Text style={styles.orText}>Or connect with</Text>
          <View style={styles.socialContainer}>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#E4405F' }]}>
              <MaterialIcons name="logo-instagram" size={22} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#1877F2' }]}>
              <MaterialIcons name="logo-facebook" size={22} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#000000' }]}>
              <MaterialIcons name="logo-apple" size={22} color="#FFF" />
            </TouchableOpacity>
          </View> */}
          <ToastManager config={toastConfig} />
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradientView>
  );
}

// Simple fallback wrapper for background layout coloring if expo-linear-gradient isn't present yet
const LinearGradientView = ({ children, style }: any) => (
  <View style={[style, { backgroundColor: '#1A1B2F' }]}>{children}</View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF007F',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF007F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFF',
    letterSpacing: 4,
    marginTop: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#A0A0B0',
    marginTop: 5,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: width * 0.88,
    backgroundColor: '#262847',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#1A1B2F',
    borderRadius: 14,
    padding: 4,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#6C63FF',
  },
  tabText: {
    color: '#A0A0B0',
    fontWeight: '600',
    fontSize: 15,
  },
  activeTabText: {
    color: '#FFF',
  },
  form: {
    gap: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1B2F',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: '#31345E',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#FFF',
    fontSize: 15,
  },
  eyeIcon: {
    padding: 4,
  },
  forgotPasswordAlign: {
    alignSelf: 'flex-end',
    marginTop: -4,
  },
  forgotPasswordText: {
    color: '#FF007F',
    fontSize: 13,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#FF007F',
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#FF007F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  orText: {
    color: '#6C63FF',
    marginVertical: 25,
    fontWeight: '600',
    fontSize: 14,
  },
  socialContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  socialButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
});