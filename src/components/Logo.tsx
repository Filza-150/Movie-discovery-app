import { View, Text, Image } from 'react-native'
import React from 'react'

export default function Logo() {
  return (
    <View className="mt-11 mx-3 ">
          <Image className="w-48 h-24"
          source={require('../../assets/images/Cineverse Orange Film Reel Logo (1).png')}
          />
        </View>
  )
}