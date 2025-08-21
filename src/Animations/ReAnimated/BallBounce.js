import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

const BallBounceWithSquash = () => {
  const translateY = useSharedValue(0); // Ball's Y position
  const progress = useSharedValue(0);   // Animation progress for squash/stretch

  useEffect(() => {
    // Bounce loop
    translateY.value = withRepeat(
      withSpring(-150, {
        damping: 6,
        stiffness: 120,
        mass: 0.6,
      }),
      -1,
      true
    );

    // Progress tracker for squash/stretch
    progress.value = withRepeat(
      withTiming(1, {
        duration: 500,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    // Squash when reaching the bottom (progress = 0 or 1)
    const scaleY = interpolate(progress.value, [0, 0.5, 1], [1, 1.2, 1]);
    const scaleX = interpolate(progress.value, [0, 0.5, 1], [1, 0.8, 1]);

    return {
      transform: [
        { translateY: translateY.value },
        { scaleY },
        { scaleX },
      ],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.ball, animatedStyle]} />
    </View>
  );
};

export default BallBounceWithSquash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 100,
    backgroundColor: '#fff',
  },
  ball: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'tomato',
  },
});
