import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

interface SplashScreenProps {
  onFinish: () => void;
  durationMs?: number;
}

export default function SplashScreen({
  onFinish,
  durationMs = 5000,
}: SplashScreenProps) {
  useEffect(() => {
    const tiempo = setTimeout(() => {
      onFinish();
    }, durationMs);

    return () => clearTimeout(tiempo);
  }, [durationMs, onFinish]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>NexoTech</Text>
      <Text style={styles.texto}>Cargando aplicación...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#063da3",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },
  texto: {
    fontSize: 18,
    color: "white",
    marginTop: 20,
    textAlign: "center",
  },
});