import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

type RecomendacionesProps = {
  visible: boolean;
  onClose: () => void;
};

export const Recomendaciones = ({ visible, onClose }: RecomendacionesProps) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <ScrollView style={styles.Fondo} contentContainerStyle={{ paddingBottom: 20 }} showsVerticalScrollIndicator={false}>
  
        <View style={styles.Header}>
          <View style={styles.ContenedorIz}>
            <Pressable onPress={onClose}>
              <Ionicons name="chevron-back" size={30} color="#00d2ff" />
            </Pressable>
          </View>
          <Text style={styles.Titulo}>Recomendado por IA</Text>
        </View>
  
        <View style={styles.Seccion1}>
          <View style={styles.HeaderSeccion1}>
            <Text style={styles.TituloHeader}>Outfit Completos</Text>
            <Ionicons name="chevron-forward" size={22} color="#00d2ff" />
          </View> 
          <View style={styles.ContenedorCards}>
            <View style={styles.Card1}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
            <View style={styles.Card1}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
            <View style={styles.Card1}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
          </View>
        </View>
  
        <View style={styles.Seccion2}>
          <View style={styles.HeaderSeccion2}>
            <Text style={styles.TituloHeader}>Prendas Individuales</Text>
            <Ionicons name="chevron-forward" size={22} color="#00d2ff" />
          </View> 

          <View style={styles.ContenedorCards2}>
            <View style={styles.Card2}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
            <View style={styles.Card2}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
            <View style={styles.Card2}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
            <View style={styles.Card2}>
              <View style={styles.ContenedorCompatibilidad}>
                <Text style={styles.TextoCompatibilidad}>IA 96%</Text>
              </View>
              <View style={styles.ContenedorTextos}>
                <Text style={styles.TextoDescripcion}>Noctis Utility</Text>
                <Text style={styles.TextoPrecio}>$249 - Street Tech</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.ContenedorBotones}>
          <Pressable style={styles.Boton}>
            <Ionicons name="aperture-outline" size={28} color="#aca9a9" />
            <Text style={styles.TextoBoton}>Colores</Text>
          </Pressable>

          <Pressable style={styles.Boton1}>
            <Text style={styles.TextoBoton}>Generar Look</Text>
          </Pressable>

          <Pressable style={styles.Boton}>
            <Ionicons name="layers-outline" size={28} color="#aca9a9" />
            <Text style={styles.TextoBoton}>Estilos</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  Fondo: { 
    backgroundColor: "#05080cfa",
    paddingHorizontal: 12,
    paddingVertical: 20,
  },
  Header: { 
    flexDirection: 'row', 
    gap: 12, 
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  ContenedorIz: { 
    width: 30,
  },
  Titulo: { 
    fontSize: 24,
    color: "#e9e7e7",
    flex: 1,
    textAlign: "center",
    flexDirection: 'row',
  },
  Seccion1: { 
    flexDirection: "column",
    paddingHorizontal: 6,
  },
  HeaderSeccion1: { 
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  TituloHeader: { 
    fontSize: 15,
    color: "#fff",
  },
  ContenedorCards: { 
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  Card1: { 
    flexDirection: "column",
    justifyContent: "space-between",
    height: 250,
    width: "32%",
    backgroundColor: '#1b1c1d',
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  ContenedorCompatibilidad: {
    backgroundColor: '#2c8bdd',
    borderRadius: 12,
    paddingVertical: 8,
    width: "45%",
    alignSelf: "flex-end",
  },
  TextoCompatibilidad: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
  },
  ContenedorTextos: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  TextoDescripcion: {
    color: "#ffffff",
    fontSize: 14,
  },
  TextoPrecio: {
    color: "#759aeb",
    fontSize: 10,
  },
  Seccion2: { 
    flexDirection: "column",
    paddingVertical: 20,
    paddingHorizontal: 6,
  },
  HeaderSeccion2: { 
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingVertical: 10,
  },
  ContenedorCards2: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  Card2: {
    flexDirection: "column",
    justifyContent: "space-between",
    height: 200,
    width: "48%",
    backgroundColor: '#1b1c1d',
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  ContenedorBotones: {
    backgroundColor: "#050505ef",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 45,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#242323c2",
    borderRadius: 20,
  },
  Boton: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  Boton1: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: '#2c8bdd',
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 6,
  },
  TextoBoton: {
    fontSize: 11,
    color: "#aca9a9"
  },
});