import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const aviso = (mensaje: string) => {
  if (typeof alert === "function") {
    alert(mensaje);
  } else {
    Alert.alert("NexoTech", mensaje);
  }
};

export default function InicioScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Bienvenido a NexoTech</Text>
        <Text style={styles.subtitulo}>
          En este módulo vas a poder encontrar atajos hacia otras opciones y
          además iformación adicional sobre el proyecto.
        </Text>

        <Image
          source={require("../../../assets/images/nexo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <TouchableOpacity
          style={styles.botonAtajo}
          onPress={() => router.push("/(drawer)/productos")}
        >
          <Text style={styles.textoBoton}>Productos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonAtajo}
          onPress={() => router.push("/(drawer)/nosotros")}
        >
          <Text style={styles.textoBoton}>Nosotros</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonAtajo}
          onPress={() => router.push("/(drawer)/contactos")}
        >
          <Text style={styles.textoBoton}>Contactos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonAviso}
          onPress={() => aviso("¡Gracias por usar NexoTech!")}
        >
          <Text style={styles.textoBoton}>Bienvenido</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <Image
            source={require("../../../assets/images/idat.png")}
            style={styles.logoIdat}
            resizeMode="contain"
          />
          <Text style={styles.subtitulo}>
            Creado por: Johnny Ruffasto Aguirre y Job Valdez Escobar.
          </Text>
          <Text style={styles.subtitulo}>Instituto: IDAT.</Text>
          <Text style={styles.subtitulo}>
            Curso: Desarrollo de aplicaciones móviles.
          </Text>
          <Text style={styles.año}>2026</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#090D16",
  },
  scrollContent: {
    paddingBottom: 28,
  },
  container: {
    flex: 1,
    backgroundColor: "#090D16",
    padding: 24,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: "#CBD5E1",
    lineHeight: 24,
    marginBottom: 16,
  },
  logo: {
    width: 190,
    height: 140,
    alignSelf: "center",
    marginBottom: 20,
  },
  logoIdat: {
    width: 280,
    height: 160,
    alignSelf: "center",
    marginBottom: 12,
  },
  botonAtajo: {
    backgroundColor: "#0F172A",
    borderWidth: 1,
    borderColor: "#1E293B",
    borderRadius: 10,
    height: 46,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  botonAviso: {
    backgroundColor: "#113cfd",
    borderRadius: 10,
    height: 46,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    marginTop: 20,
  },
  año: {
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
    color: "#CBD5E1",
    lineHeight: 24,
    marginBottom: 16,
  },
});
