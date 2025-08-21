import React, { useRef } from "react";
import { Animated, Button, Easing, View } from "react-native";

export default function Circle() {
    const anim1 = useRef(new Animated.Value(0)).current;
    const anim2 = useRef(new Animated.Value(50)).current;
    const reset = useRef(false);
    const loopRef = useRef(null);
    const combined = Animated.multiply(anim1, new Animated.Value(4));
    const startAnimation = () => {
        // runAnimationWithLoop()
        // return
        Animated.timing(anim1, {
            toValue: 50,
            duration: 1000,
            easing:Easing.bounce,
            useNativeDriver: false,
        }).start();

        Animated.timing(anim2, {
            toValue: 0,
            duration: 1100,
            easing:Easing.bounce,
            useNativeDriver: false,
        }).start(() => {
            resetAnimation()
        });
    };

    const resetAnimation = () => {

        // if (loopRef.current) {
        //     loopRef.current.stop(); // stops the running loop
        //     loopRef.current = null; // clear reference
        // }
        // return
        Animated.spring(anim1, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
        }).start();
        Animated.spring(anim2, {
            toValue: 50,
            duration: 1100,
            useNativeDriver: false,
        }).start(() => {
            console.log(reset);

            if (!reset.current) {
                // console.log("hh");
                startAnimation()
            }
        });
    };

    const runAnimationWithLoop = () => {
        loopRef.current = Animated.loop(
            Animated.sequence(
                [
                    Animated.parallel([
                        Animated.timing(anim1, {
                            toValue: 50,
                            duration: 1000,
                            useNativeDriver: false,
                        }),

                        Animated.timing(anim2, {
                            toValue: 0,
                            duration: 1000,
                            useNativeDriver: false,
                        })
                    ]),
                    Animated.parallel([
                        Animated.timing(anim1, {
                            toValue: 0,
                            duration: 1000,
                            useNativeDriver: false,
                        }),

                        Animated.timing(anim2, {
                            toValue: 50,
                            duration: 1000,
                            useNativeDriver: false,
                        })
                    ])
                ]
            ), { iterations: Infinity }
        )
        loopRef.current.start();
    }

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", flexDirection: 'row', gap: 8 }}>
            <Animated.View
                style={{
                    width: 100,
                    height: 100,
                    backgroundColor: "tomato",
                    borderRadius: anim1,
                }}
            />
            <Animated.View
                style={{
                    width: 100,
                    height: 100,
                    backgroundColor: "tomato",
                    borderRadius: anim2,
                    transform: [{ translateY: combined }], // anim1 + anim2

                }}
            />
            <View style={{ flexDirection: "row", marginTop: 20 }}>
                <Button title="Start" onPress={() => {
                    reset.current = false
                    startAnimation()
                }} />
                <View style={{ width: 20 }} />
                <Button title="Reset" onPress={() => {
                    reset.current = true

                    resetAnimation(
                    )
                }} />
            </View>
        </View>
    );
}
