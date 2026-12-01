
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.schemas.temporada import TemporadasPrenda
from app.database import get_db
from app.models.usuarios import Usuario
from app.schemas.prenda import (
    PrendaCrear,
    PrendaActualizar,
    PrendaRespuesta
)
from app.models.armario import (
    Prenda,
    CategoriaPrenda,
    Temporada,
    PrendaTemporada
)


router = APIRouter(
    prefix="/usuarios/{id_usuario}/prendas",
    tags=["Prendas"]
)


# 1. REGISTRAR UNA PRENDA
@router.post(
    "/",
    response_model=PrendaRespuesta,
    status_code=status.HTTP_201_CREATED
)
def registrar_prenda(
    id_usuario: int,
    datos: PrendaCrear,
    db: Session = Depends(get_db)
):
    usuario = db.query(Usuario).filter(
        Usuario.id_usuario == id_usuario
    ).first()

    if not usuario:
        raise HTTPException(
            status_code=404,
            detail="El usuario no existe"
        )

    categoria = db.query(CategoriaPrenda).filter(
        CategoriaPrenda.id_categoria == datos.id_categoria
    ).first()

    if not categoria:
        raise HTTPException(
            status_code=404,
            detail="La categoría no existe"
        )

    nueva_prenda = Prenda(
        id_usuario=id_usuario,
        id_categoria=datos.id_categoria,
        nombre=datos.nombre,
        color=datos.color,
        marca=datos.marca,
        talla=datos.talla,
        imagen=datos.imagen
    )

    db.add(nueva_prenda)
    db.commit()
    db.refresh(nueva_prenda)

    return nueva_prenda


# 2. LISTAR LAS PRENDAS DE UN USUARIO
@router.get(
    "/",
    response_model=list[PrendaRespuesta]
)
def listar_prendas(
    id_usuario: int,
    db: Session = Depends(get_db)
):
    usuario = db.query(Usuario).filter(
        Usuario.id_usuario == id_usuario
    ).first()

    if not usuario:
        raise HTTPException(
            status_code=404,
            detail="El usuario no existe"
        )

    prendas = db.query(Prenda).filter(
        Prenda.id_usuario == id_usuario
    ).all()

    return prendas


# 3. CONSULTAR UNA PRENDA INDIVIDUAL
@router.get(
    "/{id_prenda}",
    response_model=PrendaRespuesta
)
def consultar_prenda(
    id_usuario: int,
    id_prenda: int,
    db: Session = Depends(get_db)
):
    prenda = db.query(Prenda).filter(
        Prenda.id_prenda == id_prenda,
        Prenda.id_usuario == id_usuario
    ).first()

    if not prenda:
        raise HTTPException(
            status_code=404,
            detail="Prenda no encontrada"
        )

    return prenda


# 4. ACTUALIZAR UNA PRENDA
@router.put(
    "/{id_prenda}",
    response_model=PrendaRespuesta
)
def actualizar_prenda(
    id_usuario: int,
    id_prenda: int,
    datos: PrendaActualizar,
    db: Session = Depends(get_db)
):
    prenda = db.query(Prenda).filter(
        Prenda.id_prenda == id_prenda,
        Prenda.id_usuario == id_usuario
    ).first()

    if not prenda:
        raise HTTPException(
            status_code=404,
            detail="Prenda no encontrada"
        )

    cambios = datos.model_dump(exclude_unset=True)

    if not cambios:
        raise HTTPException(
            status_code=400,
            detail="No se enviaron datos para actualizar"
        )

    if "nombre" in cambios and (
        cambios["nombre"] is None or not cambios["nombre"].strip()
    ):
        raise HTTPException(
            status_code=422,
            detail="El nombre no puede estar vacío"
        )

    if "id_categoria" in cambios:
        if cambios["id_categoria"] is None:
            raise HTTPException(
                status_code=422,
                detail="La categoría no puede ser nula"
            )

        categoria = db.query(CategoriaPrenda).filter(
            CategoriaPrenda.id_categoria == cambios["id_categoria"]
        ).first()

        if not categoria:
            raise HTTPException(
                status_code=404,
                detail="La categoría no existe"
            )

    for campo, valor in cambios.items():
        setattr(prenda, campo, valor)

    db.commit()
    db.refresh(prenda)

    return prenda


# 5. ELIMINAR UNA PRENDA
@router.delete(
    "/{id_prenda}",
    status_code=status.HTTP_200_OK
)
def eliminar_prenda(
    id_usuario: int,
    id_prenda: int,
    db: Session = Depends(get_db)
):
    prenda = db.query(Prenda).filter(
        Prenda.id_prenda == id_prenda,
        Prenda.id_usuario == id_usuario
    ).first()

    if not prenda:
        raise HTTPException(
            status_code=404,
            detail="Prenda no encontrada"
        )

    db.delete(prenda)
    db.commit()

    return {
        "mensaje": "Prenda eliminada correctamente"
    }



# 6. ASOCIAR TEMPORADAS A UNA PRENDA
@router.post("/{id_prenda}/temporadas")
def asociar_temporadas(
    id_usuario: int,
    id_prenda: int,
    datos: TemporadasPrenda,
    db: Session = Depends(get_db)
):
    prenda = db.query(Prenda).filter(
        Prenda.id_prenda == id_prenda,
        Prenda.id_usuario == id_usuario
    ).first()

    if not prenda:
        raise HTTPException(
            status_code=404,
            detail="Prenda no encontrada"
        )

    ids_temporadas = list(dict.fromkeys(datos.ids_temporadas))

    temporadas = db.query(Temporada).filter(
        Temporada.id_temporada.in_(ids_temporadas)
    ).all()

    ids_encontrados = {
        temporada.id_temporada for temporada in temporadas
    }

    if ids_encontrados != set(ids_temporadas):
        raise HTTPException(
            status_code=404,
            detail="Una o varias temporadas no existen"
        )

    agregadas = []

    for id_temporada in ids_temporadas:
        relacion = db.query(PrendaTemporada).filter(
            PrendaTemporada.id_prenda == id_prenda,
            PrendaTemporada.id_temporada == id_temporada
        ).first()

        if not relacion:
            db.add(
                PrendaTemporada(
                    id_prenda=id_prenda,
                    id_temporada=id_temporada
                )
            )
            agregadas.append(id_temporada)

    db.commit()

    return {
        "mensaje": "Temporadas asociadas correctamente",
        "id_prenda": id_prenda,
        "temporadas_agregadas": agregadas
    }


# 7. CONSULTAR TEMPORADAS DE UNA PRENDA
@router.get("/{id_prenda}/temporadas")
def consultar_temporadas_prenda(
    id_usuario: int,
    id_prenda: int,
    db: Session = Depends(get_db)
):
    prenda = db.query(Prenda).filter(
        Prenda.id_prenda == id_prenda,
        Prenda.id_usuario == id_usuario
    ).first()

    if not prenda:
        raise HTTPException(
            status_code=404,
            detail="Prenda no encontrada"
        )

    relaciones = db.query(PrendaTemporada).filter(
        PrendaTemporada.id_prenda == id_prenda
    ).all()

    return {
        "id_prenda": id_prenda,
        "temporadas": [
            {
                "id_temporada": relacion.id_temporada,
                "nombre": db.query(Temporada.nombre).filter(
                    Temporada.id_temporada == relacion.id_temporada
                ).scalar()
            }
            for relacion in relaciones
        ]
    }


# 8. QUITAR UNA TEMPORADA DE UNA PRENDA
@router.delete("/{id_prenda}/temporadas/{id_temporada}")
def quitar_temporada(
    id_usuario: int,
    id_prenda: int,
    id_temporada: int,
    db: Session = Depends(get_db)
):
    prenda = db.query(Prenda).filter(
        Prenda.id_prenda == id_prenda,
        Prenda.id_usuario == id_usuario
    ).first()

    if not prenda:
        raise HTTPException(
            status_code=404,
            detail="Prenda no encontrada"
        )

    relacion = db.query(PrendaTemporada).filter(
        PrendaTemporada.id_prenda == id_prenda,
        PrendaTemporada.id_temporada == id_temporada
    ).first()

    if not relacion:
        raise HTTPException(
            status_code=404,
            detail="La temporada no está asociada a esta prenda"
        )

    db.delete(relacion)
    db.commit()

    return {
        "mensaje": "Temporada retirada correctamente"
    }
