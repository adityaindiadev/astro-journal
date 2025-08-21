// App.js
import { createStackNavigator } from "@react-navigation/stack";
import React, { createContext, useState } from "react";
import EventScreen from "./src/screens/EventScreen";
import UsersScreen from "./src/screens/UsersScreen";

export const AppContext = createContext();

const Stack = createStackNavigator();

export default function EventApp() {
  const [users, setUsers] = useState([
    {
      id: "1",
      userName: "Aditya",
      subscribedEvents: [],
    },
  ]);

  const [events, setEvents] = useState([]);

  return (
    <AppContext.Provider value={{ users, setUsers, events, setEvents }}>
      {/* <NavigationContainer> */}
        <Stack.Navigator>
          <Stack.Screen name="Users" component={UsersScreen} />
          <Stack.Screen name="Events" component={EventScreen} />
        </Stack.Navigator>
      {/* </NavigationContainer> */}
    </AppContext.Provider>
  );
}
