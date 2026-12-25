import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Href, useRouter } from 'expo-router'

type Btn ={
     text:string;
     route:Href;
}

export default function YellowBtn({text,route}:Btn) {
    const router = useRouter()
  return (
    <Pressable className="w-52 bg-[#F37215] h-14 rounded-full flex items-center justify-center"
    onPress={() => router.push(route)}
    >
            <Text className="text-white">{text}</Text>
          </Pressable>
  )
}