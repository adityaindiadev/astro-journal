import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, useAnimatedValue, View } from 'react-native';
// import AddValue from './AddValue';
// import Interpolate from './Interpolation';
// import Extrapolation from './Extrapolation';
// import DiffClamp from './DiffClamp';
// import EasingComp from './EasingComp';
import Circle from './Circle';
// VCF

function BasicAnimation() {

  // const position = useRef(new Animated.Value(0)).current //V
  const position = useAnimatedValue(0) // V

  const xyValue = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current

  // F

  function startAnimation() {
    Animated.timing(position, {
      toValue: 300,
      duration: 1000,
      useNativeDriver: false
    }).start(() => {
      Animated.timing(position, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: false
      }).start(() => {
        startAnimation()
      })
    })
  }

  function startXYAnimation() {
    Animated.timing(xyValue, {
      toValue: { x: 100, y: -100 },
      duration: 1000,
      useNativeDriver: false
    }).start(() => {
      Animated.timing(xyValue, {
        toValue: { x: 0, y: 0 },
        duration: 1000,
        useNativeDriver: false
      }).start(()=>{
        startXYAnimation()
      })
    })

  }

  useEffect(() => {
    startXYAnimation()

    return () => {

    }
  }, [])




  return (
    <View style={styles.container}>
      {/* C */}
      <Animated.View style={[styles.ball, 
        // { bottom: position, },
         { transform: xyValue.getTranslateTransform() }]} />
    
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 0,
    backgroundColor: '#fff',
  },
  ball: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'tomato',
    // bottom: 0,
    left: 0,
    top: 0
  },
});


const AnimatedEx = Circle
export default AnimatedEx