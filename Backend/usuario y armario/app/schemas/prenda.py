
from pydantic import BaseModel, Field
from typing import Optional


class PrendaCrear(BaseModel):
    id_categoria: int
    nombre: str = Field(min_length=1, max_length=80)
    color: Optional[str] = Field(default=None, max_length=30)
    marca: Optional[str] = Field(default=None, max_length=50)
    talla: Optional[str] = Field(default=None, max_length=10)
    imagen: Optional[str] = Field(default=None, max_length=255)


class PrendaActualizar(BaseModel):
    id_categoria: Optional[int] = None
    nombre: Optional[str] = Field(default=None, min_length=1, max_length=80)
    color: Optional[str] = Field(default=None, max_length=30)
    marca: Optional[str] = Field(default=None, max_length=50)
    talla: Optional[str] = Field(default=None, max_length=10)
    imagen: Optional[str] = Field(default=None, max_length=255)


class PrendaRespuesta(BaseModel):
    id_prenda: int
    id_usuario: int
    id_categoria: int
    nombre: str
    color: Optional[str] = None
    marca: Optional[str] = None
    talla: Optional[str] = None
    imagen: Optional[str] = None

    class Config:
        from_attributes = True
