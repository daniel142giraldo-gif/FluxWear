# Herramientas para trabajar con carpetas y archivos
import os
import uuid

# Importar SQLAlchemy
from sqlalchemy import text

# Importar la sesion de la base de datos
from app.database import SessionLocal


# CONSULTAR MULTIMEDIA DE UNA PUBLICACION
def listar_multimedia(id_publicacion):

    # Crear una sesion con la base de datos
    conexion = SessionLocal()

    try:

        # Consulta para obtener las fotografias y videos
        consulta = text("""
            SELECT
                id_multimedia,
                id_publicacion,
                tipo,
                ruta,
                orden
            FROM multimedia
            WHERE id_publicacion = :id_publicacion
            ORDER BY orden ASC
        """)

        # Ejecutar la consulta
        resultado = conexion.execute(
            consulta,
            {"id_publicacion": id_publicacion}
        )

        # Obtener los archivos encontrados
        archivos = resultado.mappings().all()

        # Convertir los resultados en diccionarios
        archivos = [dict(archivo) for archivo in archivos]

        # Devolver los archivos
        return archivos

    finally:
        # Cerrar la sesion
        conexion.close()


# GUARDAR MULTIMEDIA DE UNA PUBLICACION
def guardar_multimedia(id_publicacion, archivos, tipo):

    # Comprobar que todos los archivos tengan un formato permitido
    for archivo in archivos:

        if not validar_archivo(archivo, tipo):
            return {
                "mensaje": "Uno o varios archivos tienen un formato no permitido"
            }

    # Crear una sesion con la base de datos
    conexion = SessionLocal()

    # Crear la carpeta donde se guardaran los archivos
    carpeta = "uploads/publicaciones"
    os.makedirs(carpeta, exist_ok=True)

    # Lista para guardar las rutas de los archivos
    archivos_guardados = []

    try:

        # Consultar el ultimo orden utilizado en la publicacion
        consulta_orden = text("""
            SELECT COALESCE(MAX(orden), 0) + 1
            FROM multimedia
            WHERE id_publicacion = :id_publicacion
        """)

        resultado = conexion.execute(
            consulta_orden,
            {"id_publicacion": id_publicacion}
        )

        # Obtener el siguiente orden disponible
        orden = resultado.scalar()

        # Recorrer todos los archivos recibidos
        for archivo in archivos:

            # Obtener la extension del archivo
            extension = os.path.splitext(archivo.filename)[1].lower()

            # Crear un nombre unico
            nombre_archivo = str(uuid.uuid4()) + extension

            # Construir la ruta del archivo
            ruta = os.path.join(carpeta, nombre_archivo)

            # Guardar el archivo en la carpeta
            with open(ruta, "wb") as archivo_guardado:
                archivo_guardado.write(archivo.file.read())
                
                archivos_guardados.append(ruta)

            # Registrar el archivo en MySQL
            consulta = text("""
                INSERT INTO multimedia (
                    id_publicacion,
                    tipo,
                    ruta,
                    orden
                )
                VALUES (
                    :id_publicacion,
                    :tipo,
                    :ruta,
                    :orden
                )
            """)

            conexion.execute(
                consulta,
                {
                    "id_publicacion": id_publicacion,
                    "tipo": tipo,
                    "ruta": ruta,
                    "orden": orden
                }
            )

            # Guardar la ruta en la lista
            archivos_guardados.append(ruta)

            # Aumentar el orden para el siguiente archivo
            orden += 1

        # Confirmar los registros en MySQL
        conexion.commit()

        return {
            "mensaje": "Archivos guardados correctamente",
            "archivos": archivos_guardados
        }

    except Exception:

        # Deshacer los cambios en la base de datos
        conexion.rollback()

        # Eliminar los archivos guardados si ocurre un error
        for ruta in archivos_guardados:

            if os.path.isfile(ruta):
                os.remove(ruta)

        raise

    finally:
        # Cerrar la sesion
        conexion.close()


# VALIDAR EL FORMATO DE UN ARCHIVO
def validar_archivo(archivo, tipo):

    # Obtener la extension del archivo
    extension = os.path.splitext(archivo.filename)[1].lower()

    # Leer los primeros 12 bytes del archivo
    contenido = archivo.file.read(12)

    # Volver al inicio del archivo
    archivo.file.seek(0)

    # Validar fotografias
    if tipo == "foto":

        if extension in [".jpg", ".jpeg"]:
            return contenido.startswith(b"\xff\xd8\xff")

        elif extension == ".png":
            return contenido.startswith(b"\x89PNG\r\n\x1a\n")

        elif extension == ".webp":
            return (
                contenido.startswith(b"RIFF")
                and contenido[8:12] == b"WEBP"
            )

    # Validar videos
    elif tipo == "video":

        if extension in [".mp4", ".mov"]:
            return contenido[4:8] == b"ftyp"

        elif extension == ".webm":
            return contenido.startswith(b"\x1a\x45\xdf\xa3")

    return False