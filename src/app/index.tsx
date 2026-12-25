import { Text, View, StyleSheet, Image} from "react-native";
import "../../global.css"
import YellowBtn from "@/components/YellowBtn";
import Logo from "@/components/Logo";


export default function Index() {
  return (
    <View className="flex-1">
      <Image className="w-full h-full"
        source={require('../../assets/images/Cinematic Fanned Movie Cards.png')}
        style={StyleSheet.absoluteFill}
         resizeMode="cover" 
        />
        <Logo />
        <View className="mt-auto mb-20 mx-6 w-[51%]">
          <Text className="text-white text-5xl font-extrabold">Find Your Escape</Text>
          <Text className="text-[#676A67] py-2">Your Next Movie Adventure Starts Here</Text>
          <YellowBtn text="Get Started" route="/signup" />
        </View>
    </View>
  );
}

