import { Ionicons } from "@expo/vector-icons";

import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

type SeguidoresProps = {
  visible: boolean;
  onClose: () => void;
  onCambiar: () => void;
};

export const Seguidores = ({
  visible,
  onClose,
  onCambiar
}: SeguidoresProps) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <ScrollView
        style={styles.Fondo}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.Header}>
          <View style={styles.ContenedorIz}>
            <Pressable onPress={onClose}>
              <Ionicons name="chevron-back" size={35} color="#00d2ff" />
            </Pressable>

            <Text style={styles.Titulo}>Seguidores</Text>
          </View>

          <Pressable style={styles.Filtros}>
          </Pressable>
        </View>

        <View style={styles.ContenedorBotones}>
          <View style={styles.BotonesSecciones}>

            <Pressable
              style={[
                styles.Boton,
                { backgroundColor: "#03b4dc" }
              ]}
            >
              <Text style={styles.TextoBotones}>Seguidores</Text>
            </Pressable>

            <Pressable
              style={[
                styles.Boton,
                { backgroundColor: "#222224da" }
              ]}
              onPress={onCambiar}
            >
              <Text style={styles.TextoBotones}>Seguidos</Text>
            </Pressable>

          </View>
        </View>

      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  Fondo: {
    backgroundColor: "#040609fa",
  },
  Header: {
    flexDirection: 'row',
    gap: 12,
    alignItems: "center",
  },
  ContenedorIz: {
    flexDirection: 'row',
    gap: 12,
  },
  Titulo: {
    fontSize: 22,
    color: "#fff",
  },
  Filtros: {
    width: "70%",
    height: "70%",
    borderRadius: 4,
    backgroundColor: "#03b4dc",
  },
  ContenedorBotones: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  BotonesSecciones: {
    width: "70%",
    height: 60,
    backgroundColor: "#222224da",
    flexDirection: "row",
  },
  Boton: {
    width: "50%",
    borderRadius: 20,
    backgroundColor: "#03b4dc",
  },
  TextoBotones: {
    fontSize: 18,
    color: "#fff",
  },
});