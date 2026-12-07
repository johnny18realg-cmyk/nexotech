import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function NosotrosScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Sobre NexoTech</Text>
        <Text style={styles.text}>
          NexoTech nace con el objetivo de acercar productos tecnológicos
          útiles, modernos y confiables a las personas y proyectos que buscan
          rendir mejor. Cuidamos cada detalle de la experiencia para que
          encontrar lo que necesitas sea rápido, claro y seguro.
        </Text>
        <Image
          source={require("../../../assets/images/nosotros.png")}
          style={{
            width: 360,
            height: 230,
            alignSelf: "center",
          }}
          resizeMode="contain"
        />

        <View style={styles.cuadro}>
          <Text style={styles.subtitulo}>Misión</Text>
          <Text style={styles.text}>
            Ofrecer soluciones y productos tecnológicos de calidad, accesibles y
            funcionales, respaldados por una atención cercana y un enfoque
            práctico en la experiencia del usuario.
          </Text>

          <Image
            source={require("../../../assets/images/equipos.jpg")}
            style={{
              width: 320,
              height: 250,
              alignSelf: "center",
              borderRadius: 150,
            }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.cuadro}>
          <Text style={styles.subtitulo}>Visión</Text>
          <Text style={styles.text}>
            Consolidar a NexoTech como una marca reconocida por su
            confiabilidad, innovación y compromiso con la mejora continua en el
            entorno digital y tecnológico.
          </Text>

          <Image
            source={require("../../../assets/images/mision.jpg")}
            style={{
              width: 320,
              height: 250,
              alignSelf: "center",
              borderRadius: 150,
            }}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.sub}>Acerca de los creadores</Text>

        {/* Creador 1: Johnny */}
        <View style={styles.cuadro}>
          <Text style={styles.creador}>Johnny Ruffasto</Text>
          <View style={styles.seccionFila}>
            <View style={styles.columnaMedia}>
              <Image
                source={require("../../../assets/images/foto.jpg")}
                style={styles.foto}
                resizeMode="cover"
              />
              <View style={styles.redes}>
                <FontAwesome
                  name="facebook"
                  color="#1877F2"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.facebook.com/")}
                />
                <FontAwesome
                  name="linkedin"
                  color="#0A66C2"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.linkedin.com/")}
                />
                <FontAwesome
                  name="twitter"
                  color="#1DA1F2"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.twitter.com/")}
                />
                <FontAwesome
                  name="whatsapp"
                  color="#25D366"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.whatsapp.com/")}
                />
              </View>
            </View>

            <Text style={styles.textoCreador}>
              Impulsa la construcción técnica y funcional del proyecto, cuidando
              la estructura de la aplicación, la integración de servicios y la
              experiencia visual para que todo funcione de manera fluida y
              ordenada.
            </Text>
          </View>
        </View>

        <View style={styles.cuadro}>
          <Text style={styles.creador}>Job Valdez</Text>
          <View style={styles.seccionFila}>
            <View style={styles.columnaMedia}>
              <Image
                source={require("../../../assets/images/job.jpg")}
                style={styles.foto}
                resizeMode="cover"
              />
              <View style={styles.redes}>
                <FontAwesome
                  name="facebook"
                  color="#1877F2"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.facebook.com/")}
                />
                <FontAwesome
                  name="linkedin"
                  color="#0A66C2"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.linkedin.com/")}
                />
                <FontAwesome
                  name="twitter"
                  color="#1DA1F2"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.twitter.com/")}
                />
                <FontAwesome
                  name="whatsapp"
                  color="#25D366"
                  style={styles.red}
                  onPress={() => Linking.openURL("https://www.whatsapp.com/")}
                />
              </View>
            </View>

            <Text style={styles.textoCreador}>
              Aporta organización, criterio práctico y seguimiento constante
              para que las ideas avancen con claridad, manteniendo una visión
              sólida del producto y del trabajo en equipo.
            </Text>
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
    paddingBottom: 24,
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
    marginBottom: 12,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    color: "#CBD5E1",
    lineHeight: 24,
  },
  cuadro: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
    marginBottom: 14,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#38BDF8",
    marginBottom: 8,
  },
  sub: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  creador: {
    fontSize: 18,
    fontWeight: "700",
    color: "#38BDF8",
    marginBottom: 12,
  },
  seccionFila: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
  },
  columnaMedia: {
    alignItems: "center",
  },
  foto: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 10,
  },
  textoCreador: {
    flex: 1,
    fontSize: 15,
    color: "#CBD5E1",
    lineHeight: 22,
  },
  redes: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  red: {
    fontSize: 18,
    backgroundColor: "#1E293B",
    padding: 8,
    margin: 4,
    borderRadius: 8,
  },
});
