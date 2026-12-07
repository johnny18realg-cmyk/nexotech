import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        initialRouteName="inicio"
        screenOptions={{
          headerStyle: { backgroundColor: "#090D16" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "700" },
          drawerStyle: {
            backgroundColor: "#0F172A",
            width: 265,
          },
          drawerActiveTintColor: "#38BDF8",
          drawerInactiveTintColor: "#94A3B8",
          drawerActiveBackgroundColor: "rgba(56, 189, 248, 0.12)",
        }}
      >
        <Drawer.Screen
          name="inicio"
          options={{
            title: "Inicio",
            drawerLabel: "Inicio",
            drawerIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="nosotros"
          options={{
            title: "Nosotros",
            drawerLabel: "Nosotros",
            drawerIcon: ({ color, size, focused }) => (
              <Ionicons
                name={
                  focused ? "information-circle" : "information-circle-outline"
                }
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="contactos"
          options={{
            title: "Contactos",
            drawerLabel: "Contactos",
            drawerIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? "call" : "call-outline"}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="productos"
          options={{
            title: "Productos",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="cube-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
