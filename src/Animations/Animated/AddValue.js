import React, { useRef } from "react";
import { Animated, Button, View } from "react-native";

export default function App() {
  const anim1 = useRef(new Animated.Value(0)).current;
  const anim2 = useRef(new Animated.Value(0)).current;

  // Result of adding two animated values
  const combined = Animated.add(anim1, anim2);

  const startAnimation = () => {
    Animated.timing(anim1, {
      toValue: 100,
      duration: 1000,
      useNativeDriver: false,
    }).start();

    Animated.timing(anim2, {
      toValue: 50,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  };

  const resetAnimation = () => {
    Animated.timing(anim1, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start();

    Animated.timing(anim2, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", flexDirection:'row', gap:8 }}>
      <Animated.View
        style={{
          width: 100,
          height: 100,
          backgroundColor: "tomato",
          transform: [{ translateY: anim1 }], // anim1 + anim2
        }}
      />
      <Animated.View
        style={{
          width: 100,
          height: 100,
          backgroundColor: "tomato",
          transform: [{ translateY: combined }], // anim1 + anim2
        }}
      />
      <View style={{ flexDirection: "row", marginTop: 20 }}>
        <Button title="Start" onPress={startAnimation} />
        <View style={{ width: 20 }} /> 
        <Button title="Reset" onPress={resetAnimation} />
      </View>
    </View>
  );
}
