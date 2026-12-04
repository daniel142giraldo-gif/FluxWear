import { useSocialStore } from "@/features/social/store/useSocialStore";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  Keyboard,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const ImagenPerfil: ImageSourcePropType = require("../../../assets/images/ImagenPerfil1.png");

type ComentariosProps = {
  visible: boolean;
  onClose: () => void;
  // Total que se muestra junto al título (el de la publicación + los nuevos)
  total?: number;
  // Se llama cada vez que el usuario publica un comentario
  onNuevoComentario?: () => void;
};

type Comentario = {
  id: string;
  nombre_usuario: string;
  foto_perfil: ImageSourcePropType;
  tiempo: string;
  texto: string;
  likes: number;
  liked: boolean;
};

// Qué parte de la pantalla ocupa la hoja (0.5 = la mitad). Cámbialo si la quieres más alta o más baja.
const ALTURA_SHEET = 0.5;
const DURACION_ABRIR = 280;
const DURACION_CERRAR = 220;

// Comentarios de ejemplo (todavía no vienen de ninguna base de datos)
const COMENTARIOS_INICIALES: Comentario[] = [
  {
    id: "c1",
    nombre_usuario: "Valentina R.",
    foto_perfil: ImagenPerfil,
    tiempo: "2 h",
    texto: "Ese outfit está brutal, ¿dónde conseguiste la chaqueta?",
    likes: 5,
    liked: false,
  },
  {
    id: "c2",
    nombre_usuario: "Camilo_Fits",
    foto_perfil: ImagenPerfil,
    tiempo: "1 h",
    texto: "Me encanta la combinación de colores 🔥",
    likes: 2,
    liked: false,
  },
  {
    id: "c3",
    nombre_usuario: "Sofi Moda",
    foto_perfil: ImagenPerfil,
    tiempo: "45 min",
    texto: "Quiero este look para la semana 😍",
    likes: 0,
    liked: false,
  },
  {
    id: "c4",
    nombre_usuario: "Daniel Urrea",
    foto_perfil: ImagenPerfil,
    tiempo: "20 min",
    texto: "Elegancia total.",
    likes: 1,
    liked: false,
  },
];

const FilaComentario = ({
  comentario,
  onLike,
  onResponder,
}: {
  comentario: Comentario;
  onLike: (id: string) => void;
  onResponder: (nombre: string) => void;
}) => (
  <View style={styles.Contenedor}>
    <Image source={comentario.foto_perfil} style={styles.CajaImagen} />

    <View style={styles.Cuerpo}>
      <View style={styles.Informacion}>
        <Text style={styles.Nombre} numberOfLines={1}>
          {comentario.nombre_usuario}
        </Text>
        <View style={styles.Separacion} />
        <Text style={styles.TextoTiempo}>{comentario.tiempo}</Text>
      </View>
      <Text style={styles.Comentario}>{comentario.texto}</Text>
      <Pressable
        style={styles.BotonResponder}
        onPress={() => onResponder(comentario.nombre_usuario)}
        hitSlop={8}
      >
        <Text style={styles.TextoResponder}>Responder</Text>
      </Pressable>
    </View>

    <View style={styles.ContenedorLike}>
      <Pressable
        style={styles.Like}
        onPress={() => onLike(comentario.id)}
        hitSlop={8}
      >
        <Ionicons
          name={comentario.liked ? "heart" : "heart-outline"}
          size={22}
          color={comentario.liked ? "#ff0000" : "#838282"}
        />
      </Pressable>
      <Text style={styles.Conteo}>{comentario.likes}</Text>
    </View>
  </View>
);

export const SeccionComentarios = ({
  visible,
  onClose,
  total = 0,
  onNuevoComentario,
}: ComentariosProps) => {
  const { height: alturaPantalla } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const usuarioActual = useSocialStore((s) => s.usuarioActual);

  const alturaSheet = alturaPantalla * ALTURA_SHEET;

  // posicion = cuánto está bajada la hoja (0 = abierta, alturaSheet = escondida)
  const posicion = useSharedValue(alturaSheet);
  const inicioArrastre = useSharedValue(0);

  const [comentarios, setComentarios] =
    useState<Comentario[]>(COMENTARIOS_INICIALES);
  const [texto, setTexto] = useState("");
  const [tecladoAlto, setTecladoAlto] = useState(0);

  const inputRef = useRef<TextInput>(null);
  const listaRef = useRef<FlatList<Comentario>>(null);

  // Animación de entrada: la hoja sube desde abajo
  useEffect(() => {
    if (visible) {
      posicion.value = alturaSheet;
      posicion.value = withTiming(0, {
        duration: DURACION_ABRIR,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [visible]);

  // Sigue la altura del teclado para que la hoja y el campo de texto suban con él
  useEffect(() => {
    const evMostrar = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const evOcultar = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const mostrar = Keyboard.addListener(evMostrar, (e) =>
      setTecladoAlto(e.endCoordinates.height),
    );
    const ocultar = Keyboard.addListener(evOcultar, () => setTecladoAlto(0));

    return () => {
      mostrar.remove();
      ocultar.remove();
    };
  }, []);

  // Animación de salida: baja la hoja y, cuando termina, avisa al padre
  const cerrar = () => {
    Keyboard.dismiss();
    posicion.value = withTiming(alturaSheet, { duration: DURACION_CERRAR });
    setTimeout(onClose, DURACION_CERRAR);
  };

  // Arrastrar el encabezado hacia abajo para cerrar
  const arrastrar = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetY([-10, 10])
    .failOffsetX([-20, 20])
    .onStart(() => {
      inicioArrastre.value = posicion.value;
    })
    .onUpdate((e) => {
      posicion.value = Math.max(0, inicioArrastre.value + e.translationY);
    })
    .onEnd((e) => {
      if (e.translationY > alturaSheet * 0.3 || e.velocityY > 800) {
        cerrar();
      } else {
        posicion.value = withSpring(0, { damping: 25, stiffness: 200 });
      }
    });

  const estiloSheet = useAnimatedStyle(() => ({
    transform: [{ translateY: posicion.value }],
  }));

  // El fondo oscuro se desvanece a medida que la hoja baja
  const estiloFondo = useAnimatedStyle(() => ({
    opacity: interpolate(
      posicion.value,
      [0, alturaSheet],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const alternarLike = (id: string) => {
    setComentarios((lista) =>
      lista.map((c) =>
        c.id === id
          ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 }
          : c,
      ),
    );
  };

  const responder = (nombre: string) => {
    setTexto(`@${nombre} `);
    inputRef.current?.focus();
  };

  const enviar = () => {
    const limpio = texto.trim();
    if (limpio === "") return;

    const nuevo: Comentario = {
      id: Date.now().toString(),
      nombre_usuario: usuarioActual?.nombre_usuario ?? "Tú",
      foto_perfil: usuarioActual?.foto_perfil
        ? { uri: usuarioActual.foto_perfil }
        : ImagenPerfil,
      tiempo: "Ahora",
      texto: limpio,
      likes: 0,
      liked: false,
    };

    setComentarios((lista) => [nuevo, ...lista]);
    setTexto("");
    onNuevoComentario?.();
    listaRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const avatarUsuario: ImageSourcePropType = usuarioActual?.foto_perfil
    ? { uri: usuarioActual.foto_perfil }
    : ImagenPerfil;

  const puedeEnviar = texto.trim() !== "";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={cerrar}
      statusBarTranslucent
    >
      <GestureHandlerRootView style={styles.Raiz}>
        <Animated.View style={[StyleSheet.absoluteFill, estiloFondo]}>
          <Pressable style={styles.Fondo} onPress={cerrar} />
        </Animated.View>

        <Animated.View
          style={[
            styles.Sheet,
            { height: alturaSheet, bottom: tecladoAlto },
            estiloSheet,
          ]}
        >
          <GestureDetector gesture={arrastrar}>
            <View style={styles.Header}>
              <View style={styles.Manija} />
              <View style={styles.FilaTitulo}>
                <View style={styles.ContenedorTitulo}>
                  <Text style={styles.TextoComentarios}>Comentarios</Text>
                  <View style={styles.SeparacionTitulo} />
                  <Text style={styles.ContadorComentarios}>{total}</Text>
                </View>
                <Pressable onPress={cerrar} hitSlop={10}>
                  <Ionicons name="close" size={24} color="#9CA3AF" />
                </Pressable>
              </View>
            </View>
          </GestureDetector>

          <View style={styles.Divisor} />

          <FlatList
            ref={listaRef}
            data={comentarios}
            keyExtractor={(item) => item.id}
            style={styles.Lista}
            contentContainerStyle={styles.ContenidoLista}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <FilaComentario
                comentario={item}
                onLike={alternarLike}
                onResponder={responder}
              />
            )}
            ListEmptyComponent={
              <View style={styles.SinComentarios}>
                <Text style={styles.TextoSinComentarios}>
                  Aún no hay comentarios. ¡Sé el primero!
                </Text>
              </View>
            }
          />

          <View
            style={[
              styles.ContenedorInput,
              { paddingBottom: tecladoAlto > 0 ? 8 : insets.bottom + 8 },
            ]}
          >
            <Image source={avatarUsuario} style={styles.ImagenInput} />
            <View style={styles.SeccionInput}>
              <TextInput
                ref={inputRef}
                style={styles.Input}
                placeholder="Escribe un comentario..."
                placeholderTextColor="#6b7280"
                value={texto}
                onChangeText={setTexto}
                returnKeyType="send"
                onSubmitEditing={enviar}
              />
              <Pressable
                style={styles.SeccionDerecha}
                onPress={enviar}
                disabled={!puedeEnviar}
                hitSlop={8}
              >
                <Ionicons
                  name="arrow-up-circle"
                  size={32}
                  color={puedeEnviar ? "#00d2ff" : "#3a4658"}
                />
              </Pressable>
            </View>
          </View>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  Raiz: {
    flex: 1,
  },
  Fondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  Sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    backgroundColor: "#11131A",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1.2,
    borderBottomWidth: 0,
    borderColor: "#2EB3C3",
    overflow: "hidden",
  },
  Header: {
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  Manija: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3a4658",
    marginBottom: 12,
  },
  FilaTitulo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ContenedorTitulo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  TextoComentarios: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "700",
  },
  SeparacionTitulo: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#03b4dc",
  },
  ContadorComentarios: {
    fontSize: 18,
    color: "#aeadad",
  },
  Divisor: {
    height: 1,
    backgroundColor: "#1F2433",
    marginHorizontal: 20,
  },
  Lista: {
    flex: 1,
  },
  ContenidoLista: {
    paddingHorizontal: 0,
    paddingVertical: 12,
    gap: 16,
  },
  Contenedor: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    paddingHorizontal: 20,
  },
  CajaImagen: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1E222E",
    overflow: "hidden",
  },
  Cuerpo: {
    flex: 1,
    gap: 2,
  },
  Informacion: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  Nombre: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
    flexShrink: 1,
  },
  Separacion: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#c4c8c9",
  },
  TextoTiempo: {
    fontSize: 13,
    color: "#aeadad",
  },
  Comentario: {
    fontSize: 15,
    color: "#f7f7f7",
    lineHeight: 20,
  },
  BotonResponder: {
    alignSelf: "flex-start",
    marginTop: 2,
  },
  TextoResponder: {
    fontSize: 13,
    color: "#3862bc",
    fontWeight: "600",
  },
  ContenedorLike: {
    alignItems: "center",
    gap: 2,
    minWidth: 28,
    marginRight: 6,
  },
  Like: {},
  Conteo: {
    fontSize: 12,
    color: "#aeadad",
  },
  SinComentarios: {
    alignItems: "center",
    marginTop: 30,
  },
  TextoSinComentarios: {
    fontSize: 15,
    color: "#8A9BB5",
  },
  ContenedorInput: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingTop: 8,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#1F2433",
    backgroundColor: "#11131A",
  },
  ImagenInput: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  SeccionInput: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#191818",
    borderColor: "#2a2929",
    borderWidth: 0.8,
    borderRadius: 22,
    height: 44,
    paddingLeft: 16,
    paddingRight: 6,
  },
  SeccionDerecha: {
    alignItems: "center",
    justifyContent: "center",
  },
  Input: {
    flex: 1,
    fontSize: 15,
    color: "#fff",
  },
});