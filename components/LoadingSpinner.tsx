import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/useTheme";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import { useRef } from "react";
import { Text, View } from "react-native";
const LoadingSpinner = () => {
  const { colors } = useTheme();

  const homeStyles = createHomeStyles(colors);

  const animation = useRef<LottieView>(null);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={homeStyles.container}
    >
      <View style={homeStyles.loadingContainer}>
        <LottieView
          ref={animation}
          autoPlay
          style={{
            width: 40,
            height: 40,
          }}
          source={require("@/assets/animations/loading_spinner.json")}
        />
        <Text style={homeStyles.loadingText}>Loading your todos...</Text>
      </View>
    </LinearGradient>
  );
};

export default LoadingSpinner;
