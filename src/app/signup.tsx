import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Signup() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="flex-1 bg-[#0D1715] justify-center px-6 py-12">
    

      {/* Logo */}
      <Image
        source={require('../../assets/images/Cineverse Orange Film Reel Logo (1).png')}
        className="w-[190px] h-[110px] self-center mb-9"
        resizeMode="contain"
      />

      {/* Heading */}
      <Text className="text-[32px] font-bold text-white">
        Create Account
      </Text>

      <Text className="text-[#999] text-[15px] mt-2 mb-8">
        Your cinematic journey starts here.
      </Text>

      {/* Full Name */}
      <View className="flex-row items-center bg-[#1C2825] border border-[#35413E] rounded-2xl px-4 h-[58px] mb-4">
        <Ionicons name="person-outline" size={22} color="#999" />

        <TextInput
          placeholder="Full Name"
          placeholderTextColor="#888"
          className="flex-1 text-white text-base ml-3"
        />
      </View>

      {/* Email */}
      <View className="flex-row items-center bg-[#1C2825] border border-[#35413E] rounded-2xl px-4 h-[58px] mb-4">
        <Ionicons name="mail-outline" size={22} color="#999" />

        <TextInput
          placeholder="Email Address"
          placeholderTextColor="#888"
          keyboardType="email-address"
          autoCapitalize="none"
          className="flex-1 text-white text-base ml-3"
        />
      </View>

      {/* Password */}
      <View className="flex-row items-center bg-[#1C2825] border border-[#35413E] rounded-2xl px-4 h-[58px] mb-4">
        <Ionicons
          name="lock-closed-outline"
          size={22}
          color="#999"
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          className="flex-1 text-white text-base ml-3"
        />

        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
        >
          <Ionicons
            name={showPassword ? 'eye-outline' : 'eye-off-outline'}
            size={22}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* Signup Button */}
      <TouchableOpacity
        className="bg-[#FF7917] rounded-full py-[17px] items-center mt-3"
        onPress={() => router.replace('/login')}
      >
        <Text className="text-white text-lg font-bold">
          Sign Up
        </Text>
      </TouchableOpacity>

      {/* Divider */}
      <View className="flex-row items-center my-6">
        <View className="flex-1 h-px bg-[#35413E]" />

        <Text className="text-[#999] mx-4">OR</Text>

        <View className="flex-1 h-px bg-[#35413E]" />
      </View>

      {/* Google Button */}
      <TouchableOpacity className="flex-row items-center justify-center border border-[#35413E] rounded-full py-4 gap-3">
        <Ionicons name="logo-google" size={22} color="#fff" />

        <Text className="text-white text-base">
          Continue with Google
        </Text>
      </TouchableOpacity>

      {/* Footer */}
      <View className="flex-row justify-center flex-wrap mt-8">
        <Text className="text-[#999] text-sm">
          Already have an account?{' '}
        </Text>

        <TouchableOpacity onPress={() => router.push('/login')}>
          <Text className="text-[#FF7917] font-bold text-sm">
            Log In
          </Text>
        </TouchableOpacity>
      </View>
      
    </View>
  );
}
