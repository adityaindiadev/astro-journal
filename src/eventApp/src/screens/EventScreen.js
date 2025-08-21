import { useContext, useState } from "react";
import {
    FlatList,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { AppContext } from "../../EventApp";

export default function EventScreen({ route }) {
    const { userId } = route.params;
    const { users, setUsers, events, setEvents } = useContext(AppContext);
    const [eventName, setEventName] = useState("");
    const [showModal, setShowModal] = useState(false);

    const currentUser = users.find((u) => u.id === userId);

    function createEvent() {
        if (!eventName.trim()) return;
        const newEvent = {
            id: Date.now().toString(),
            eventName,
            eventCreatedBy: currentUser.userName,
        };
        setEvents((prev) => [...prev, newEvent]);
        setEventName("");
    }

    function subscribeEvent(eventId) {
        setUsers((prev) =>
            prev.map((u) =>
                u.id === userId
                    ? { ...u, subscribedEvents: [...u.subscribedEvents, eventId] }
                    : u
            )
        );
    }

    const subscribedEvents = events.filter((e) =>
        currentUser.subscribedEvents.includes(e.id)
    );

    return (
        <View style={styles.container}>
            {/* Event Creator */}
            <TextInput
                placeholder="Write Event..."
                value={eventName}
                onChangeText={setEventName}
                style={styles.input}
            />
            <Pressable onPress={createEvent} style={styles.primaryBtn}>
                <Text style={styles.btnText}>Create Event</Text>
            </Pressable>

            <Pressable onPress={() => setShowModal(true)} style={styles.secondaryBtn}>
                <Text style={styles.btnText}>Show Subscribed Events</Text>
            </Pressable>

            {/* Subscribed Events Modal */}
            <Modal visible={showModal} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>🎉 Subscribed Events</Text>

                        {subscribedEvents.length === 0 ? (
                            <Text style={styles.emptyText}>No subscribed events yet</Text>
                        ) : (
                            <FlatList
                                data={subscribedEvents}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <View style={styles.modalCard}>
                                        <Text style={styles.modalEventTitle}>{item.eventName}</Text>
                                        <Text style={styles.modalEventBy}>Created by {item.eventCreatedBy}</Text>
                                    </View>
                                )}
                            />
                        )}

                        <Pressable
                            onPress={() => setShowModal(false)}
                            style={styles.closeBtn}
                        >
                            <Text style={styles.closeBtnText}>Close</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>

            {/* All Events */}
            <Text style={styles.sectionTitle}>All Events</Text>
            <FlatList
                data={events}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const alreadySubscribed = currentUser.subscribedEvents.includes(
                        item.id
                    );

                    return (
                        <View style={styles.card}>
                            <View>
                                <Text style={styles.eventTitle}>{item.eventName}</Text>
                                <Text style={styles.eventBy}>by {item.eventCreatedBy}</Text>
                            </View>

                            {!alreadySubscribed && (
                                <Pressable
                                    style={styles.subscribeBtn}
                                    onPress={() => subscribeEvent(item.id)}
                                >
                                    <Text style={styles.subscribeText}>Subscribe</Text>
                                </Pressable>
                            )}
                        </View>
                    );
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#F8FAFF" },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        backgroundColor: "#fff",
    },
    primaryBtn: {
        backgroundColor: "#4CAF50",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
    },
    secondaryBtn: {
        backgroundColor: "#2196F3",
        padding: 12,
        borderRadius: 8,
        marginBottom: 20,
    },
    btnText: { color: "#fff", fontWeight: "600", textAlign: "center" },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 10,
        color: "#333",
    },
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
    eventTitle: { fontSize: 16, fontWeight: "600", color: "#222" },
    eventBy: { fontSize: 13, color: "#666" },

    subscribeBtn: {
        backgroundColor: "#FF5722",
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    subscribeText: { color: "#fff", fontWeight: "600" },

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
