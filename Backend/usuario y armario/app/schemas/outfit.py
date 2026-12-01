
from pydantic import BaseModel, Field, ConfigDict


class OutfitCrear(BaseModel):
    id_estilos: int | None = None
    nombre: str = Field(min_length=1, max_length=80)
    ocasion: str | None = Field(default=None, max_length=50)
    descripcion: str | None = Field(default=None, max_length=255)


class OutfitActualizar(BaseModel):
    id_estilos: int | None = None
    nombre: str | None = Field(default=None, min_length=1, max_length=80)
    ocasion: str | None = Field(default=None, max_length=50)
    descripcion: str | None = Field(default=None, max_length=255)


class OutfitRespuesta(BaseModel):
    id_outfit: int
    id_usuario: int
    id_estilos: int | None = None
    nombre: str
    ocasion: str | None = None
    descripcion: str | None = None

    model_config = ConfigDict(from_attributes=True)


class OutfitPrendas(BaseModel):
    ids_prendas: list[int] = Field(min_length=1)
