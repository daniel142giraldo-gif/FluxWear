
# Importar las herramientas de SQLAlchemy
from sqlalchemy import text

# Importar la sesion de la base de datos
from app.database import SessionLocal

# Importar la funcion para consultar archivos multimedia
from app.red_social.multimedia import listar_multimedia

# Importar herramientas para trabajar con archivos
import os


# LISTAR LAS PUBLICACIONES CON INFORMACION DEL USUARIO Y ESTILO
def listar_publicaciones():

    # Crear una sesion con la base de datos
    conexion = SessionLocal()

    try:

        # Consulta para obtener las publicaciones
        consulta = text("""
            SELECT
                p.id_publicacion,
                p.id_usuario,
                u.nombre_usuario,
                u.foto_perfil,
                p.id_estilos,
                e.nombre AS estilo,
                p.texto,
                p.anclada,
                p.fecha,
                p.fecha_edicion

            FROM publicaciones p

            INNER JOIN usuarios u
                ON p.id_usuario = u.id_usuario

            LEFT JOIN estilos e
                ON p.id_estilos = e.id_estilos

            ORDER BY p.anclada DESC, p.fecha DESC
        """)

        # Ejecutar la consulta
        resultado = conexion.execute(consulta)

        # Obtener todas las publicaciones como diccionarios
        publicaciones = resultado.mappings().all()

        # Convertir los resultados en una lista de diccionarios
        publicaciones = [dict(publicacion) for publicacion in publicaciones]

    finally:
        # Cerrar la sesion
        conexion.close()

    # Agregar fotografias y videos a cada publicacion
    for publicacion in publicaciones:

        publicacion["multimedia"] = listar_multimedia(
            publicacion["id_publicacion"]
        )

    # Devolver las publicaciones
    return publicaciones


# CREAR UNA NUEVA PUBLICACION
def crear_publicacion(id_usuario, id_estilos, texto):

    # Crear una sesion con la base de datos
    conexion = SessionLocal()

    try:

        # Consulta para guardar la publicacion
        consulta = text("""
            INSERT INTO publicaciones (
                id_usuario,
                id_estilos,
                texto
            )
            VALUES (
                :id_usuario,
                :id_estilos,
                :texto
            )
        """)

        # Ejecutar la consulta
        resultado = conexion.execute(
            consulta,
            {
                "id_usuario": id_usuario,
                "id_estilos": id_estilos,
                "texto": texto
            }
        )

        # Obtener el ID de la publicacion creada
        id_publicacion = resultado.lastrowid

        # Guardar los cambios
        conexion.commit()

        return {
            "mensaje": "Publicacion creada correctamente",
            "id_publicacion": id_publicacion
        }

    except Exception:
        # Deshacer los cambios si ocurre un error
        conexion.rollback()
        raise

    finally:
        # Cerrar la sesion
        conexion.close()


# EDITAR UNA PUBLICACION
def actualizar_publicacion(id_publicacion, id_usuario, id_estilos, texto):

    # Comprobar que el texto no este vacio
    if texto is None or texto.strip() == "":
        return {
            "mensaje": "El texto de la publicacion no puede estar vacio"
        }

    # Crear una sesion con la base de datos
    conexion = SessionLocal()

    try:

        # Consultar quien es el propietario de la publicacion
        consulta = text("""
            SELECT id_usuario
            FROM publicaciones
            WHERE id_publicacion = :id_publicacion
        """)

        resultado = conexion.execute(
            consulta,
            {"id_publicacion": id_publicacion}
        )

        publicacion = resultado.mappings().first()

        # Comprobar que la publicacion exista
        if publicacion is None:
            return {
                "mensaje": "La publicacion no existe"
            }

        # Comprobar que el usuario sea el propietario
        if publicacion["id_usuario"] != id_usuario:
            return {
                "mensaje": "No tienes permiso para editar esta publicacion"
            }

        # Actualizar el texto y el estilo
        consulta = text("""
            UPDATE publicaciones
            SET id_estilos = :id_estilos,
                texto = :texto,
                fecha_edicion = NOW()
            WHERE id_publicacion = :id_publicacion
        """)

        conexion.execute(
            consulta,
            {
                "id_estilos": id_estilos,
                "texto": texto,
                "id_publicacion": id_publicacion
            }
        )

        # Guardar los cambios
        conexion.commit()

        return {
            "mensaje": "Publicacion actualizada correctamente",
            "id_publicacion": id_publicacion
        }

    except Exception:
        # Deshacer los cambios si ocurre un error
        conexion.rollback()
        raise

    finally:
        # Cerrar la sesion
        conexion.close()


# ELIMINAR UNA PUBLICACION
def eliminar_publicacion(id_publicacion, id_usuario):

    # Crear una sesion con la base de datos
    conexion = SessionLocal()

    try:

        # Consultar el propietario de la publicacion
        consulta = text("""
            SELECT id_usuario
            FROM publicaciones
            WHERE id_publicacion = :id_publicacion
        """)

        resultado = conexion.execute(
            consulta,
            {"id_publicacion": id_publicacion}
        )

        publicacion = resultado.mappings().first()

        # Comprobar que la publicacion exista
        if publicacion is None:
            return {
                "mensaje": "La publicacion no existe"
            }

        # Comprobar que el usuario sea el propietario
        if publicacion["id_usuario"] != id_usuario:
            return {
                "mensaje": "No tienes permiso para eliminar esta publicacion"
            }

        # Consultar las rutas de sus archivos multimedia
        consulta = text("""
            SELECT ruta
            FROM multimedia
            WHERE id_publicacion = :id_publicacion
        """)

        resultado = conexion.execute(
            consulta,
            {"id_publicacion": id_publicacion}
        )

        archivos = resultado.mappings().all()

        # Eliminar la publicacion de MySQL
        consulta = text("""
            DELETE FROM publicaciones
            WHERE id_publicacion = :id_publicacion
        """)

        conexion.execute(
            consulta,
            {"id_publicacion": id_publicacion}
        )

        # Confirmar la eliminacion
        conexion.commit()

    except Exception:
        # Deshacer los cambios si ocurre un error
        conexion.rollback()
        raise

    finally:
        # Cerrar la sesion
        conexion.close()

    # Eliminar los archivos multimedia del servidor
    carpeta_uploads = os.path.abspath("uploads")
    archivos_eliminados = 0

    for archivo in archivos:

        ruta_archivo = os.path.abspath(archivo["ruta"])

        # Comprobar que el archivo este dentro de uploads
        if os.path.commonpath([carpeta_uploads, ruta_archivo]) == carpeta_uploads:

            if os.path.isfile(ruta_archivo):
                os.remove(ruta_archivo)
                archivos_eliminados += 1

    return {
        "mensaje": "Publicacion eliminada correctamente",
        "id_publicacion": id_publicacion,
        "archivos_multimedia_eliminados": archivos_eliminados
    }
