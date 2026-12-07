import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "../config/firebase";

const aviso = (mensaje: string) => {
  if (typeof alert === "function") {
    alert(mensaje);
  } else {
    Alert.alert("NexoTech", mensaje);
  }
};

export default function SignupScreen() {
  const router = useRouter();
  const [nombres, setNombres] = useState<string>("");
  const [celular, setCelular] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignup = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password) {
      aviso("Completa todos los campos.");
      return;
    }

    setLoading(true);

    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      try {
        await setDoc(doc(db, "usuarios", user.uid), {
          nombres: nombres.trim(),
          celular: celular.trim(),
          email: email.trim(),
        });
      } catch {
        aviso("Tu cuenta se creó, pero no se pudo guardar el perfil.");
        return;
      }

      aviso("Cuenta creada correctamente.");
      router.replace("/(drawer)/inicio");
    } catch (error) {
      aviso(
        error instanceof Error ? error.message : "No se pudo crear la cuenta.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/nexo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.titulo}>REGÍSTRATE AHORA</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.campoContainer}>
            <Text style={styles.label}>Nombres:</Text>
            <TextInput
              placeholder="Escribe tus nombres"
              placeholderTextColor="#64748B"
              style={styles.input}
              keyboardType="default"
              onChangeText={setNombres}
              value={nombres}
            />
          </View>

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Celular:</Text>
            <TextInput
              placeholder="Coloca tu número de celular"
              placeholderTextColor="#64748B"
              style={styles.input}
              keyboardType="phone-pad"
              onChangeText={setCelular}
              value={celular}
            />
          </View>

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Email:</Text>
            <TextInput
              placeholder="Coloca tu correo electrónico"
              placeholderTextColor="#64748B"
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              onChangeText={(text) => setEmail(text)}
              value={email}
            />
          </View>

          <View style={styles.campoContainer}>
            <Text style={styles.label}>Contraseña:</Text>
            <TextInput
              placeholder="Coloca tu contraseña"
              placeholderTextColor="#64748B"
              style={styles.input}
              secureTextEntry={true}
              onChangeText={(text) => setPassword(text)}
              value={password}
            />
          </View>

          <TouchableOpacity
            style={[styles.botonCrear, loading && styles.botonDeshabilitado]}
            onPress={handleSignup}
            disabled={loading}
          >
            <Text style={styles.textoBoton}>
              {loading ? "Creando cuenta..." : "Crear cuenta"}
            </Text>
          </TouchableOpacity>

          <View style={styles.loginGroup}>
            <Text style={styles.textoSecundario}>¿Ya tienes cuenta? </Text>
            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Text style={styles.linkLogin}>INICIAR SESIÓN</Text>
            </TouchableOpacity>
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
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 24,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#090D16",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  logo: {
    width: 190,
    height: 120,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#0F172A",
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  campoContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#38BDF8",
    marginBottom: 8,
  },
  input: {
    width: "100%",
    minHeight: 48,
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 14,
    fontSize: 15,
  },
  botonCrear: {
    marginTop: 8,
    width: "100%",
    height: 48,
    backgroundColor: "#113cfd",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  botonDeshabilitado: {
    opacity: 0.7,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
  loginGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  textoSecundario: {
    color: "#94A3B8",
    fontSize: 14,
  },
  linkLogin: {
    color: "#38BDF8",
    fontWeight: "700",
    fontSize: 14,
  },
});
