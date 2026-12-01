
from pydantic import BaseModel, Field, ConfigDict


class TemporadaRespuesta(BaseModel):
    id_temporada: int
    nombre: str

    model_config = ConfigDict(from_attributes=True)


class TemporadasPrenda(BaseModel):
    ids_temporadas: list[int] = Field(min_length=1)
