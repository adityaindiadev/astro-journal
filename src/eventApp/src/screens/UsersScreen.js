import React, { useContext, useState } from "react";
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { AppContext } from "../../EventApp";

export default function UsersScreen({ navigation }) {
    const { users, setUsers } = useContext(AppContext);
    const [name, setName] = useState("");

    function addUser() {
        if (!name.trim()) return;
        setUsers((prev) => [
            ...prev,
            { id: Date.now().toString(), userName: name.trim(), subscribedEvents: [] },
        ]);
        setName("");
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>User Management</Text>

            {/* Add User */}
            <View style={styles.inputRow}>
                <TextInput
                    placeholder="Enter user name..."
                    value={name}
                    onChangeText={setName}
                    style={styles.input}
                />
                <Pressable onPress={addUser} style={styles.addBtn}>
                    <Text style={styles.addBtnText}>Add</Text>
                </Pressable>
            </View>

            <Text style={styles.sectionTitle}>Users</Text>

            <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No users found</Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View>
                            <Text style={styles.userName}>{item.userName}</Text>
                            <Text style={styles.subText}>
                                {item.subscribedEvents.length} subscribed events
                            </Text>
                        </View>

                        <Pressable
                            style={styles.openBtn}
                            onPress={() => navigation.navigate("Events", { userId: item.id })}
                        >
                            <Text style={styles.openText}>Open</Text>
                        </Pressable>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#F8FAFF" },
    header: {
        fontSize: 22,
        fontWeight: "700",
        color: "#333",
        marginBottom: 20,
        textAlign: "center",
    },

    // Input row
    inputRow: { flexDirection: "row", marginBottom: 20 },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 12,
        backgroundColor: "#fff",
        marginRight: 10,
    },
    addBtn: {
        backgroundColor: "#4CAF50",
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    addBtnText: { color: "#fff", fontWeight: "600" },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 12,
        color: "#333",
    },
    emptyText: { textAlign: "center", marginTop: 20, color: "#888" },

    // User card
    card: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    userName: { fontSize: 16, fontWeight: "600", color: "#222" },
    subText: { fontSize: 13, color: "#666", marginTop: 2 },

    openBtn: {
        backgroundColor: "#2196F3",
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    openText: { color: "#fff", fontWeight: "600" },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "85%",
        maxHeight: "70%",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 15,
        color: "#2196F3",
    },
    modalCard: {
        width: "100%",
        backgroundColor: "#F4F8FF",
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#E0E7FF",
    },
    modalEventTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
    },
    modalEventBy: {
        fontSize: 13,
        color: "#555",
        marginTop: 3,
    },
    emptyText: {
        color: "#888",
        fontStyle: "italic",
        marginBottom: 10
    },
    closeBtn: {
        marginTop: 15,
        backgroundColor: "#FF5722",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    closeBtnText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 15
    },

});
