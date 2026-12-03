import { Ionicons } from "@expo/vector-icons";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  TextInput
} from 'react-native';

import { useState } from 'react';

type ChatsProps = {
  visible: boolean;
  onClose: () => void;
};

export const SeccionChat = ({ visible, onClose }: ChatsProps) => {

  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState<string[]>([]);

  const enviarMensaje = () => {
    if (mensaje.trim() === "") return;

    setMensajes(
      [
        ...mensajes,
        mensaje.trim()
      ]
    );
    setMensaje("");
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.Fondo}>
  
        <View style={styles.Header}>
          <View style={styles.SeccionIzquierda}>
            <Pressable onPress={onClose}>
                <Ionicons name="chevron-back" size={29} color="#00d2ff" />
            </Pressable>
            <View style={styles.ContenedorImg}>
              <Text>Imagen Perfil</Text>
            </View>
            <View>
              <View>
                <Text style={styles.TextoNombre}>Nombre</Text>
              </View>
              <View style={styles.ContenedorTexto}>
                <View style={styles.Indicador} />
                <Text style={styles.TextoEnLinea}>En linea</Text>
              </View>
            </View>
          </View>
          <View style={styles.SeccionDerecha}>
            <Pressable style={styles.BotonSuperior}>
              <Ionicons name="videocam-outline" size={26} color="#a1a6ad" />
            </Pressable>
            <Pressable style={styles.BotonSuperior}>
              <Ionicons name="call-outline" size={24} color="#a1a6ad" />
            </Pressable>
            <Pressable style={styles.BotonSuperior}>
              <Ionicons name="ellipsis-horizontal" size={24} color="#a1a6ad" />
            </Pressable>
          </View>
        </View>

        <View style={styles.Chat}>
          {mensajes.map(
            (item, index) => (
              <View
                key={index} style={styles.ContenedorMensaje}
              >
                <Text style={styles.TextoMensaje}>
                  {item}
                </Text>
              </View>
            )
          )}
        </View>

        <View style={styles.Footer}>
          <View style={styles.BotonInferior}>
            <Ionicons name="add" size={26} color="#a1a6ad" />
          </View>
          <View style={styles.ContenedorInput}>
            <TextInput
              style={styles.Input}
              value={mensaje}
              onChangeText={setMensaje}
              placeholder="Escribe un mensaje..."
              placeholderTextColor="#a1a6ad"
              selectionColor="#2560a2"
              cursorColor="#2560a2"
              underlineColorAndroid="transparent"
            />
            <View style={styles.Botones}>
              <Pressable style={styles.BotonInput}>
                <Ionicons name="happy-outline" size={24} color="#a1a6ad" />
              </Pressable>
              <Pressable style={styles.BotonInput}>
                <Ionicons name="mic-outline" size={24} color="#a1a6ad" />
              </Pressable>
            </View>
          </View>
          <Pressable
           style={styles.BotonEnviar}
           onPress={enviarMensaje}
          >
            <Ionicons name="paper-plane" size={24} color="#ecf2fa" />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  Fondo: {
    flex: 1,
    backgroundColor: "#040609fa",
  },
  Header: { 
    flexDirection: 'row', 
    gap: 12, 
    alignItems: "center",
    paddingHorizontal: 10,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: "#121315fa"
  },
  SeccionIzquierda: { 
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 15,
  },
  SeccionDerecha: { 
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "30%",
  },
  ContenedorImg: { 
    borderWidth: 3,
    borderColor: "#4987cf",
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  ContenedorTexto: { 
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  TextoNombre: { 
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  TextoEnLinea: { 
    fontSize: 12,
    color: "#6ac558ea",
  },
  Indicador: { 
    backgroundColor: "#6ac558ea",
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  BotonSuperior: { 
    width: "38%"
  },
  Chat: { 
    flex: 1,
    paddingHorizontal: 20,
  },
  Footer: { 
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: "#121315fa",
  },
  ContenedorInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#474a4d",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 40,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 8,
  },
  BotonInferior: { 
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#484b4d",
    alignItems: "center",
    justifyContent: "center",
  },
  Input: {
    flex: 1,
    minWidth: 0,
    fontSize: 15,
    fontWeight: "400",
    color: "#fff",
    padding: 0,
  },
  Botones: {
    flexDirection: "row",
    width: "30%",
  },
  BotonInput: { 
    width: "50%"
  },
  BotonEnviar: { 
    width: 42,
    height: 42,
    borderRadius:21,
    backgroundColor: '#2560a2',
    justifyContent: "center",
    alignItems: "center",
  },
  ContenedorMensaje: {
    backgroundColor: "#2560a2",
    padding: 10,
    borderRadius: 15,
    marginVertical: 5,
    alignSelf: "flex-end",
    maxWidth: "80%",
  },
  
  TextoMensaje: {
    color: "#ffffff",
    fontSize: 15,
  },
});