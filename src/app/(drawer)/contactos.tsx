import { FontAwesome, Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  Linking,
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
  const [nombre, setNombre] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  const [mensaje, setMensaje] = useState<string>("");

  const handleEnviar = () => {
    const nombreLimpio = nombre.trim();
    const correoLimpio = correo.trim();
    const mensajeLimpio = mensaje.trim();

    if (!nombreLimpio || !correoLimpio || !mensajeLimpio) {
      aviso("Completa tu nombre, correo y mensaje.");
      return;
    }

    if (!correoLimpio.includes("@")) {
      aviso("Ingresa un correo electrónico válido.");
      return;
    }

    aviso(
      `Gracias, ${nombreLimpio}. Tu consulta fue registrada para el equipo de NexoTech.`,
    );
    setNombre("");
    setCorreo("");
    setMensaje("");
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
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

          <TouchableOpacity style={styles.filaContacto}>
            <FontAwesome name="whatsapp" size={22} color="#25D366" />
            <View style={styles.textoContactoBox}>
              <Text style={styles.valorContacto}>+51 999 888 777</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filaContacto}>
            <Ionicons name="mail-outline" size={22} color="#38BDF8" />
            <View style={styles.textoContactoBox}>
              <Text style={styles.valorContacto}>contacto@nexotech.com</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.filaContacto}>
            <Ionicons name="call-outline" size={22} color="#10B981" />
            <View>
              <Text style={styles.valorContacto}>(01) 555-0192</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.filaHorario}>
            <Ionicons name="time-outline" size={22} color="#F59E0B" />
            <View style={styles.textoContactoBox}>
              <Text style={styles.valorContacto}>
                Lun - Sáb: 9:00 a.m. - 7:00 p.m.
              </Text>
            </View>
          </View>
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
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  seccionTitulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#38BDF8",
    marginBottom: 14,
  },
  filaContacto: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  filaHorario: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 12,
  },
  valorContacto: {
    fontSize: 15,
    color: "#FFFFFF",
    marginTop: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#38BDF8",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    paddingHorizontal: 14,
    minHeight: 46,
    fontSize: 15,
    marginBottom: 14,
  },
  inputArea: {
    minHeight: 84,
    paddingTop: 12,
  },
  botonEnviar: {
    backgroundColor: "#113cfd",
    borderRadius: 10,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});
