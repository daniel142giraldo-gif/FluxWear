from fastapi import FastAPI
from app.routes import usuarios, prendas, outfits, temporadas


app = FastAPI(
    title="Flux Wear API",
    description="Backend de la aplicación Flux Wear",
    version="1.0.0"
)

app.include_router(usuarios.router)
app.include_router(prendas.router)
app.include_router(outfits.router)
app.include_router(temporadas.router)


@app.get("/")
def inicio():
    return {
        "mensaje": "Bienvenido al backend de Flux Wear",
        "estado": "funcionando"
    }
