import React, { useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

export default function App() {
    const scrollY = useRef(new Animated.Value(0)).current;

    // diffClamp keeps the header movement between 0 and 100
    const headerTranslate = Animated.diffClamp(scrollY, 0, 100).interpolate({
        inputRange: [0, 100],
        outputRange: [0, -100], // moves header up to -100
        extrapolate: "clamp",
    });

    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        {
            useNativeDriver: true,
            listener: (event) => {
                const y = event.nativeEvent.contentOffset.y;
                console.log("Scroll Y:", y);
            },
        }
    );

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.header,
                    { transform: [{ translateY: headerTranslate }] },
                ]}
            >
                <Text style={styles.headerText}>Header</Text>
            </Animated.View>

            <Animated.ScrollView
                contentContainerStyle={{ paddingTop: 100 }}
                scrollEventThrottle={16}
                onScroll={handleScroll}
            >
                {Array.from({ length: 30 }).map((_, i) => (
                    <Text key={i} style={styles.item}>
                        Item {i + 1}
                    </Text>
                ))}
            </Animated.ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 100,
        backgroundColor: "tomato",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
    },
    headerText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
    item: { fontSize: 18, padding: 20, borderBottomWidth: 1 },
});
