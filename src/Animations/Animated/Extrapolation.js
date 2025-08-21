import { useRef } from "react";
import { Animated, Button, Text, View } from "react-native";

export default function Extrapolation() {
  const anim = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    anim.setValue(0);
    Animated.timing(anim, {
      toValue: 2, // 👈 goes beyond input range [0, 1]
      duration: 3000,
      useNativeDriver: false,
    }).start();
  };

  // 🔹 1. Extrapolate EXTEND (default)
  const extendOutput = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
    extrapolate: "extend", // keep mapping beyond
  });

  // 🔹 2. Extrapolate CLAMP
  const clampOutput = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
    extrapolate: "clamp", // stop at 0 and 100
  });

  // 🔹 3. Extrapolate IDENTITY
  const identityOutput = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100],
    extrapolate: "identity", // return input directly
  });

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Animated.View
        style={{
          width: 50,
          height: 50,
          backgroundColor: "tomato",
          marginBottom: 30,
          transform: [{ translateY: identityOutput }], // try extend
        }}
      />

      <Text>Extrapolate: extend → keeps going beyond 100</Text>
      <Text>Extrapolate: clamp → stops at 100</Text>
      <Text>Extrapolate: identity → outputs raw input</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Start Animation " onPress={startAnimation} />
      </View>
      <View style={{ marginTop: 20 }}>
        {/* <Button title="Start Animation clamp" onPress={startAnimation} />
      </View>
      <View style={{ marginTop: 20 }}>
        <Button title="Start Animation identity" onPress={startAnimation} /> */}
      </View>
    </View>
  );
}
