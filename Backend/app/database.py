
# Importar las herramientas de SQLAlchemy
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Configuracion de la base de datos
DATABASE_URL = "mysql+pymysql://root:@localhost/Flux_Wear"

# Crear la conexion con MySQL
engine = create_engine(
    DATABASE_URL,
    echo=True
)

# Crear las sesiones para trabajar con la base de datos
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Crear la base para los modelos
Base = declarative_base()


# Funcion para obtener una sesion de la base de datos
def obtener_conexion():

    conexion = SessionLocal()

    try:
        yield conexion

    finally:
        conexion.close()
