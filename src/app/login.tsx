import { router, Stack } from "expo-router";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import app from "../config/firebase";

const auth = getAuth(app);

const aviso = (mensaje: string) => {
  if (typeof alert === "function") {
    alert(mensaje);
  } else {
    Alert.alert("Aviso", mensaje);
  }
};

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [mostrarClave, setMostrarClave] = useState<boolean>(false);

  const handleSignin = async () => {
    if (!email.trim() || !password.trim()) {
      aviso("Por favor ingresa tu correo y contraseña.");
      return;
    }

    setLoading(true);

    await signInWithEmailAndPassword(auth, email.trim(), password)
      .then(() => {
        aviso("Bienvenido a NexoTech.");
        router.replace("/(drawer)/inicio");
      })
      .catch(() => {
        aviso("Los datos son incorrectos, inténtelo de nuevo");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <View style={styles.loginHeader}>
        <Image
          source={require("../../assets/images/nexo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.headerTitle}>Ingresa aquí</Text>
      </View>

      <View style={styles.loginContainer}>
        <View style={styles.emailContainer}>
          <Text style={styles.emailText}>Email:</Text>
          <TextInput
            placeholder="Coloca tu Correo Electrónico"
            placeholderTextColor="#64748B"
            style={styles.emailInput}
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={(text) => setEmail(text)}
            value={email}
          />
        </View>

        <View>
          <Text style={styles.passwordText}>Contraseña:</Text>
          <View style={styles.passwordRow}>
            <TextInput
              placeholder="Coloca tu Contraseña"
              placeholderTextColor="#64748B"
              style={styles.passwordInput}
              secureTextEntry={!mostrarClave}
              onChangeText={(text) => setPassword(text)}
              value={password}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setMostrarClave(!mostrarClave)}
            ></TouchableOpacity>
          </View>
        </View>

        {/* Olvidar Password */}
        <View style={styles.olvidarContainer}>
          <TouchableOpacity
            onPress={() => aviso("Solicita el restablecimiento de tu cuenta")}
          >
            <Text style={styles.olvidar}>¿Olvidaste tu Contraseña?</Text>
          </TouchableOpacity>
        </View>

        {/* Botón Login */}
        <TouchableOpacity
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleSignin}
          disabled={loading}
        >
          <Text style={styles.loginButtonText}>
            {loading ? "Cargando..." : "Login"}
          </Text>
        </TouchableOpacity>

        {/* SignUp */}
        {/* SignUp */}
        <View style={styles.signupGroup}>
          <Text style={styles.signupHint}>¿No tienes cuenta? </Text>
          <TouchableOpacity onPress={() => router.push("/signup")}>
            <Text style={styles.signup}>SignUp</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#090D16",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  loginHeader: {
    alignItems: "center",
    marginBottom: 22,
  },
  logo: {
    width: 250,
    height: 180,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  loginContainer: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#0F172A",
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  emailContainer: {
    marginBottom: 18,
  },
  emailInput: {
    width: "100%",
    minHeight: 50,
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 15,
    fontSize: 15,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E293B",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
    minHeight: 50,
    paddingRight: 10,
  },
  passwordInput: {
    flex: 1,
    color: "#FFFFFF",
    paddingHorizontal: 15,
    fontSize: 15,
  },
  eyeButton: {
    padding: 6,
  },
  emailText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#38BDF8",
    marginBottom: 8,
  },
  passwordText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#38BDF8",
    marginBottom: 8,
  },
  loginButton: {
    marginTop: 22,
    width: "100%",
    height: 50,
    backgroundColor: "#0284C7",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 17,
  },
  olvidarContainer: {
    marginTop: 14,
    alignItems: "flex-end",
  },
  olvidar: {
    color: "#38BDF8",
    fontWeight: "600",
    fontSize: 14,
  },
  signupGroup: {
    flexDirection: "row",
    marginTop: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  signupHint: {
    color: "#94A3B8",
    fontSize: 14,
  },
  signup: {
    color: "#10B981",
    fontWeight: "bold",
    fontSize: 15,
  },
});
