import { deleteDoc, doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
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
import { db } from "../../config/firebase";

const aviso = (mensaje: string) => {
  if (typeof alert === "function") {
    alert(mensaje);
  } else {
    Alert.alert("Aviso", mensaje);
  }
};

export default function CrudProductos() {
  const [codigo, setCodigo] = useState<string>("");
  const [nombre, setNombre] = useState<string>("");
  const [precio, setPrecio] = useState<string>("");
  const [categoria, setCategoria] = useState<string>("");
  const [productoInfo, setProductoInfo] = useState<any | undefined>(null);

  const Create = async () => {
    const id = codigo.trim();
    if (!id || !nombre.trim() || !precio.trim() || !categoria.trim()) {
      aviso("Completa el código, nombre, precio y categoría.");
      return;
    }

    try {
      await setDoc(doc(db, "productos", id), {
        Codigo: id,
        Nombre: nombre.trim(),
        Precio: precio.trim(),
        Categoria: categoria.trim(),
      });
      setCodigo("");
      setNombre("");
      setPrecio("");
      setCategoria("");
      aviso("Producto creado correctamente.");
    } catch (error: any) {
      console.log("Error al crear documento", error);
      aviso("Error al crear el producto.");
    }
  };

  const Read = async () => {
    const id = codigo.trim();
    if (!id) {
      aviso("Ingresa el código del producto para buscar.");
      return;
    }

    try {
      const docRef = doc(db, "productos", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setProductoInfo(data);
        setNombre(data.Nombre ?? "");
        setPrecio(data.Precio ?? "");
        setCategoria(data.Categoria ?? "");
      } else {
        setProductoInfo(null);
        aviso("Producto no encontrado.");
      }
    } catch (error: any) {
      console.log("Error al leer documento", error);
      aviso("Error al consultar el producto.");
    }
  };

  const Update = async () => {
    const id = codigo.trim();
    if (!id || !nombre.trim() || !precio.trim() || !categoria.trim()) {
      aviso("Completa el código, nombre, precio y categoría.");
      return;
    }

    const datosActualizados = {
      Nombre: nombre.trim(),
      Precio: precio.trim(),
      Categoria: categoria.trim(),
    };

    try {
      await updateDoc(doc(db, "productos", id), datosActualizados);
      setProductoInfo({ Codigo: id, ...datosActualizados });
      aviso("Producto actualizado.");
    } catch (error: any) {
      console.log("Error al actualizar", error);
      aviso("No se pudo actualizar, verifica el código.");
    }
  };

  const Delete = async () => {
    const id = codigo.trim();
    if (!id) {
      aviso("Ingresa el código del producto a eliminar.");
      return;
    }

    try {
      await deleteDoc(doc(db, "productos", id));
      setProductoInfo(null);
      setCodigo("");
      setNombre("");
      setPrecio("");
      setCategoria("");
      aviso("Producto eliminado.");
    } catch (error: any) {
      console.log("Error al eliminar", error);
      aviso("No se pudo eliminar el producto.");
    }
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Gestión de Productos</Text>
        <Text style={styles.text}>
          En este módulo, podemos administrar los productos. Podemos gestionar
          el registro, la actualización, la eliminación y busqueda de productos.
        </Text>

        <View style={styles.card}>
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Código"
              placeholderTextColor="#64748B"
              style={styles.input}
              autoCapitalize="characters"
              onChangeText={(text) => setCodigo(text)}
              value={codigo}
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Nombre del producto"
              placeholderTextColor="#64748B"
              style={styles.input}
              onChangeText={(text) => setNombre(text)}
              value={nombre}
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Precio"
              placeholderTextColor="#64748B"
              style={styles.input}
              keyboardType="numeric"
              onChangeText={(text) => setPrecio(text)}
              value={precio}
            />
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Categoría"
              placeholderTextColor="#64748B"
              style={styles.input}
              onChangeText={(text) => setCategoria(text)}
              value={categoria}
            />
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.buttonCreate} onPress={Create}>
              <Text style={styles.buttonText}>CREAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonRead} onPress={Read}>
              <Text style={styles.buttonText}>LEER</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonUpdate} onPress={Update}>
              <Text style={styles.buttonText}>ACTUALIZAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.buttonDelete} onPress={Delete}>
              <Text style={styles.buttonText}>ELIMINAR</Text>
            </TouchableOpacity>
          </View>
        </View>

        {productoInfo && (
          <View style={styles.datosContainer}>
            <Text style={styles.datoTitulo}>Detalle del producto</Text>
            <Text style={styles.datoTexto}>Código: {productoInfo?.Codigo}</Text>
            <Text style={styles.datoTexto}>Nombre: {productoInfo?.Nombre}</Text>
            <Text style={styles.datoTexto}>
              Precio: S/ {productoInfo?.Precio}
            </Text>
            <Text style={styles.datoTexto}>
              Categoría: {productoInfo?.Categoria}
            </Text>
          </View>
        )}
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
    textAlign: "center",
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  inputContainer: {
    marginTop: 14,
  },
  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
  },
  buttonContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 22,
  },
  buttonCreate: {
    backgroundColor: "#113cfd",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 1,
    minWidth: "45%",
    alignItems: "center",
  },
  buttonRead: {
    backgroundColor: "#113cfd",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 1,
    minWidth: "45%",
    alignItems: "center",
  },
  buttonUpdate: {
    backgroundColor: "#113cfd",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 1,
    minWidth: "45%",
    alignItems: "center",
  },
  buttonDelete: {
    backgroundColor: "#113cfd",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    flex: 1,
    minWidth: "45%",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  datosContainer: {
    marginTop: 18,
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  datoTitulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "white",
    marginBottom: 8,
  },
  datoTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    marginBottom: 6,
  },
  text: {
    fontSize: 16,
    color: "#CBD5E1",
    lineHeight: 24,
    marginBottom: 20,
  },
});
