
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.armario import Temporada
from app.schemas.temporada import TemporadaRespuesta


router = APIRouter(
    prefix="/temporadas",
    tags=["Temporadas"]
)


@router.get(
    "/",
    response_model=list[TemporadaRespuesta]
)
def listar_temporadas(
    db: Session = Depends(get_db)
):
    temporadas = db.query(Temporada).order_by(
        Temporada.id_temporada
    ).all()

    return temporadas
