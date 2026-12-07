import { router, Stack } from "expo-router";
import { useEffect } from "react";
import { Image, StatusBar, StyleSheet, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    const tiempo = setTimeout(() => {
      router.replace("/login");
    }, 5000);

    return () => clearTimeout(tiempo);
  }, []);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar hidden />
      <Image
        source={require("../../assets/images/nexo.png")}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.texto}>Cargando aplicación...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#092349",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  logo: {
    width: 220,
    height: 220,
  },
  texto: {
    fontSize: 18,
    color: "white",
    marginTop: 20,
    textAlign: "center",
  },
});