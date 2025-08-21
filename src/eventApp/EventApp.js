import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

function createEventStructure(text) {
  return {
    id: Date.now(),
    eventText: text,
  };
}

function EventApp() {
  const [events, setEvents] = useState([]);
  const [eventText, setEventText] = useState("");
  console.log("render", events);
  function onCreateEvent() {
    console.log("hi");
    const eventObj = createEventStructure(eventText);
    // console.log([...events, eventObj]);
    setEvents((prev) => [...events, eventObj]);
  }
  return (
    <>
      <View style={styles.mainContainer}>
        <TextInput
          placeholder={"Write Event..."}
          value={eventText}
          style={styles.textInput}
          onChangeText={(text) => {
            // console.log(text);
            setEventText(text);
          }}
        />
        <Pressable
          onPress={() => {
            onCreateEvent();
          }}
          style={buttonStyles.button}
        >
          <Text style={buttonStyles.text}>Create Event</Text>
        </Pressable>

        {/* Event List */}
        <View style={styles.eventListContainer}>
          {events.map((eventItem, _) => {
            const { id, eventText } = eventItem;
            return (
              <View key={id}>
                <Text>{eventText}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    padding: 20,
  },
  textInput: {
    height: 50,
    borderRadius: 2,
    borderWidth: 1,
  },
  eventListContainer: {
    marginTop: 10,
    borderWidth: 1,
  },
});

const buttonStyles = StyleSheet.create({
  button: {
    backgroundColor: "#2196F3",
    borderRadius: 2,
    marginTop: 10,
  },
  text: {
    color: "#fff",
    fontWeight: "500",
    padding: 8,
    textAlign: "center",
    textTransform: "uppercase",
  },
});

export default EventApp;
