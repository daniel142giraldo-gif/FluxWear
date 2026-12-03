import Ionicons from '@expo/vector-icons/build/Ionicons';

import { 
  Text, 
  View,
  Image,
  StyleSheet,
  Pressable
} from 'react-native';

import Titulo from "@/assets/images/Titulo.png";

import { SeccionChats } from '@/components/Chats/SeccionChats';

export default function Chat() {
  return (
    <View style={styles.Fondo}>
      <View style={styles.Header}>
        <View style={styles.Izquierda}>
          <Image source={Titulo} style={styles.Titulo} />
          <Text style={styles.ContadorMensajes}>3 nuevos</Text>
        </View>
        <View style={styles.Derecha}>
          <Pressable style={styles.ContenedorLogo}>
            <Ionicons name="search" size={26} color="#4987cf" />
          </Pressable>
          <Pressable style={styles.ContenedorLogo}>
            <Ionicons name="create-outline" size={28} color="#4987cf" />
          </Pressable>
        </View>
      </View>

      <View style={styles.SeccionHistorias}>
        <View style={styles.ContenedorHistoria}>
          <View style={styles.ContenedorImagen}>
            <Text>Imagen</Text>
            <Text></Text>
          </View>
          <View style={styles.ContenedorNombre}>
            <Text style={styles.TextoNombre}>Nombre</Text>
          </View>
        </View>

        <View style={styles.ContenedorHistoria}>
          <View style={styles.ContenedorImagen}>
            <Text>Imagen</Text>
            <Text></Text>
          </View>
          <View style={styles.ContenedorNombre}>
            <Text style={styles.TextoNombre}>Nombre</Text>
          </View>
        </View>

        <View style={styles.ContenedorHistoria}>
          <View style={styles.ContenedorImagen}>
            <Text>Imagen</Text>
            <Text></Text>
          </View>
          <View style={styles.ContenedorNombre}>
            <Text style={styles.TextoNombre}>Nombre</Text>
          </View>
        </View>

        <View style={styles.ContenedorHistoria}>
          <View style={styles.ContenedorImagen}>
            <Text>Imagen</Text>
            <Text></Text>
          </View>
          <View style={styles.ContenedorNombre}>
            <Text style={styles.TextoNombre}>Nombre</Text>
          </View>
        </View>

        <View style={styles.ContenedorHistoria}>
          <View style={styles.ContenedorImagen}>
            <Text>Imagen</Text>
            <Text></Text>
          </View>
          <View style={styles.ContenedorNombre}>
            <Text style={styles.TextoNombre}>Nombre</Text>
          </View>
        </View>
      </View>

      <SeccionChats />
    </View>
  );
}

const styles = StyleSheet.create({
  Fondo: {
    flex: 1,
    backgroundColor: "#040609fa",
    paddingBottom: 100,
  },
  Header: { 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    paddingHorizontal: 20,
    height: 80,
    paddingTop: 80,
    paddingBottom: 30,
  },
  Izquierda: {
    flexDirection: 'row',
    gap: 8,
    alignItems: "center",
  },
  Titulo: {
    width: 110,
    height: 70,
  },
  ContadorMensajes: {
    fontSize: 11,
    color: "#32a2be",
    backgroundColor: "#20519bb4",
    height: 20,
    textAlign: "center",
    textAlignVertical: "center",
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  Derecha: {
    flexDirection: 'row',
    gap: 12,
  },
  ContenedorLogo: {
    justifyContent: "center",
    alignItems: "center",
    width: 32,
    height: 32,
  },
  SeccionHistorias: { 
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: "center",
    paddingVertical: 15,
  },
  ContenedorHistoria: { 
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: "center",
    gap: 6,
  },
  ContenedorImagen: { 
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#1a1a1a",
  },
  ContenedorNombre: { 
    width: 60,
    height: 20,
    marginLeft: 8,
  },
  TextoNombre: {
    fontSize: 15,
    fontWeight: "500",
    color: "#f3f3f3",
  },
});
