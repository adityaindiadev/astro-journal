import { useRef } from "react";
import { Animated, Button, View } from "react-native";

export default function Interpolation() {
  const anim = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    anim.setValue(0); // reset before starting
    Animated.timing(anim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();
  };

  // 👉 Interpolations
  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200], // move right 200px
  });

  const opacity = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1], // fade in
  });

  const rotate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"], // full rotation
  });

  const scale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2], // grow from 1x to 2x
  });

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Animated.View
        style={{
          width: 100,
          height: 100,
          backgroundColor: "tomato",
          opacity, // fade in
          transform: [
            { translateX }, // move right
            { rotate }, // rotate
            { scale }, // scale up
          ],
        }}
      />
      <View style={{ marginTop: 20 }}>
        <Button title="Start Animation" onPress={startAnimation} />
      </View>
    </View>
  );
}
