import { FontAwesome, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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

export default function ContactosScreen() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleEnviar = () => {
    if (!nombre.trim() || !correo.trim() || !mensaje.trim()) {
      aviso("Completa tu nombre, correo y mensaje.");
      return;
    }

    if (!correo.includes("@")) {
      aviso("Ingresa un correo electrónico válido.");
      return;
    }

    aviso(`Gracias, ${nombre.trim()}. Tu consulta fue enviada a NexoTech.`);
    setNombre("");
    setCorreo("");
    setMensaje("");
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Contáctanos</Text>

      <View style={styles.card}>
        <Text style={styles.seccionTitulo}>Envíanos un mensaje</Text>

        <Text style={styles.label}>Nombre:</Text>
        <TextInput
          placeholder="Escribe tu nombre"
          placeholderTextColor="#64748B"
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
        />

        <Text style={styles.label}>Correo electrónico:</Text>
        <TextInput
          placeholder="Escribe tu correo"
          placeholderTextColor="#64748B"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={correo}
          onChangeText={setCorreo}
        />

        <Text style={styles.label}>Mensaje:</Text>
        <TextInput
          placeholder="Escribe tu consulta"
          placeholderTextColor="#64748B"
          style={[styles.input, styles.inputArea]}
          multiline
          numberOfLines={3}
          value={mensaje}
          onChangeText={setMensaje}
        />

        <TouchableOpacity style={styles.botonEnviar} onPress={handleEnviar}>
          <Text style={styles.textoBoton}>Enviar mensaje</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.seccionTitulo}>Canales directos</Text>

        <View style={styles.fila}>
          <FontAwesome name="whatsapp" size={20} color="#25D366" />
          <Text style={styles.valor}>+51 999 888 777</Text>
        </View>

        <View style={styles.fila}>
          <Ionicons name="mail-outline" size={20} color="#38BDF8" />
          <Text style={styles.valor}>contacto@nexotech.com</Text>
        </View>

        <View style={styles.fila}>
          <Ionicons name="call-outline" size={20} color="#10B981" />
          <Text style={styles.valor}>(01) 555-0192</Text>
        </View>

        <View style={styles.fila}>
          <Ionicons name="time-outline" size={20} color="#F59E0B" />
          <Text style={styles.valor}>Lun - Sáb: 9:00 a.m. - 7:00 p.m.</Text>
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
  container: {
    padding: 20,
    paddingBottom: 28,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  seccionTitulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#38BDF8",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: "#38BDF8",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 12,
  },
  inputArea: {
    height: 80,
    textAlignVertical: "top",
    paddingTop: 10,
  },
  botonEnviar: {
    backgroundColor: "#113cfd",
    borderRadius: 10,
    height: 46,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
  },
  valor: {
    fontSize: 15,
    color: "#FFFFFF",
  },
});
