import { Ionicons } from "@expo/vector-icons";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';

import { useState } from 'react';

import { SeccionChat } from "./ChatPersonas";

export const SeccionChats = () => {

  const [chatVisible, setChatVisible] = useState(false);

  return (
    <View>
      <Pressable
        style={styles.ContenedorChat}
        onPress={() => setChatVisible(true)}
      >
        <View style={styles.ContenedorIzquierdo}> 
          <View style={styles.ContenedorImagen}>
            <Text>Imagen</Text>
          </View>
          <View style={styles.ContenedorTexto}>
            <Text style={styles.TextoNombre}>Nombre</Text>
            <Text style={styles.UltimoMensaje}>Ultimo mensaje</Text>
          </View>
        </View> 
        <View style={styles.ContenedorTiempo}>
          <Text style={styles.TextoTiempo}>12m</Text>
          <View style={styles.Notificacion} />
        </View>
      </Pressable>
      <SeccionChat 
        visible={chatVisible}
        onClose={() => setChatVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  ContenedorChat: { 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },
  ContenedorIzquierdo: { 
    flexDirection: 'row',
    gap: 12,
  },
  ContenedorImagen: { 
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#1a1a1a",
  },
  ContenedorTexto: { 
    flexDirection: 'column',
    gap: 4,
    alignItems: "flex-start",
    marginTop: 6,
  },
  TextoNombre: {
    fontSize: 16,
    fontWeight: "500",
    color: "#f3f3f3",
  },
  UltimoMensaje: {
    fontSize: 14,
    color: "#aeadad",
  },
  ContenedorTiempo: { 
    flexDirection: 'row',
    alignItems: "center",
    gap: 8,
  },
  TextoTiempo: {
    fontSize: 16,
    color: "#aeadad",
  },
  Notificacion: { 
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#037adc",
    marginTop: 4,
  },
});