
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.outfit import Outfit
from app.models.usuarios import Usuario
from app.models.armario import Estilo
from app.schemas.outfit import (
    OutfitCrear,
    OutfitActualizar,
    OutfitRespuesta
)

from app.models.armario import Prenda
from app.models.outfit import OutfitPrenda
from app.schemas.outfit import OutfitPrendas


router = APIRouter(
    prefix="/usuarios/{id_usuario}/outfits",
    tags=["Outfits"]
)


# 1. CREAR UN OUTFIT
@router.post(
    "/",
    response_model=OutfitRespuesta,
    status_code=status.HTTP_201_CREATED
)
def crear_outfit(
    id_usuario: int,
    datos: OutfitCrear,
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

    if datos.id_estilos is not None:
        estilo = db.query(Estilo).filter(
            Estilo.id_estilos == datos.id_estilos
        ).first()

        if not estilo:
            raise HTTPException(
                status_code=404,
                detail="El estilo no existe"
            )

    nuevo_outfit = Outfit(
        id_usuario=id_usuario,
        id_estilos=datos.id_estilos,
        nombre=datos.nombre,
        ocasion=datos.ocasion,
        descripcion=datos.descripcion
    )

    db.add(nuevo_outfit)
    db.commit()
    db.refresh(nuevo_outfit)

    return nuevo_outfit


# 2. LISTAR OUTFITS DE UN USUARIO
@router.get(
    "/",
    response_model=list[OutfitRespuesta]
)
def listar_outfits(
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

    outfits = db.query(Outfit).filter(
        Outfit.id_usuario == id_usuario
    ).all()

    return outfits


# 3. CONSULTAR UN OUTFIT
@router.get(
    "/{id_outfit}",
    response_model=OutfitRespuesta
)
def consultar_outfit(
    id_usuario: int,
    id_outfit: int,
    db: Session = Depends(get_db)
):
    outfit = db.query(Outfit).filter(
        Outfit.id_outfit == id_outfit,
        Outfit.id_usuario == id_usuario
    ).first()

    if not outfit:
        raise HTTPException(
            status_code=404,
            detail="Outfit no encontrado"
        )

    return outfit


# 4. ACTUALIZAR UN OUTFIT
@router.put(
    "/{id_outfit}",
    response_model=OutfitRespuesta
)
def actualizar_outfit(
    id_usuario: int,
    id_outfit: int,
    datos: OutfitActualizar,
    db: Session = Depends(get_db)
):
    outfit = db.query(Outfit).filter(
        Outfit.id_outfit == id_outfit,
        Outfit.id_usuario == id_usuario
    ).first()

    if not outfit:
        raise HTTPException(
            status_code=404,
            detail="Outfit no encontrado"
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

    if "id_estilos" in cambios and cambios["id_estilos"] is not None:
        estilo = db.query(Estilo).filter(
            Estilo.id_estilos == cambios["id_estilos"]
        ).first()

        if not estilo:
            raise HTTPException(
                status_code=404,
                detail="El estilo no existe"
            )

    for campo, valor in cambios.items():
        setattr(outfit, campo, valor)

    db.commit()
    db.refresh(outfit)

    return outfit


# 5. ELIMINAR UN OUTFIT
@router.delete(
    "/{id_outfit}"
)
def eliminar_outfit(
    id_usuario: int,
    id_outfit: int,
    db: Session = Depends(get_db)
):
    outfit = db.query(Outfit).filter(
        Outfit.id_outfit == id_outfit,
        Outfit.id_usuario == id_usuario
    ).first()

    if not outfit:
        raise HTTPException(
            status_code=404,
            detail="Outfit no encontrado"
        )

    db.delete(outfit)
    db.commit()

    return {
        "mensaje": "Outfit eliminado correctamente"
    }


# 6. AGREGAR PRENDAS A UN OUTFIT
@router.post("/{id_outfit}/prendas")
def agregar_prendas_outfit(
    id_usuario: int,
    id_outfit: int,
    datos: OutfitPrendas,
    db: Session = Depends(get_db)
):
    outfit = db.query(Outfit).filter(
        Outfit.id_outfit == id_outfit,
        Outfit.id_usuario == id_usuario
    ).first()

    if not outfit:
        raise HTTPException(
            status_code=404,
            detail="Outfit no encontrado"
        )

    # Evitar IDs repetidos en la solicitud
    ids_prendas = list(dict.fromkeys(datos.ids_prendas))

    # Buscar prendas que pertenezcan al usuario
    prendas = db.query(Prenda).filter(
        Prenda.id_usuario == id_usuario,
        Prenda.id_prenda.in_(ids_prendas)
    ).all()

    ids_encontrados = {prenda.id_prenda for prenda in prendas}

    if ids_encontrados != set(ids_prendas):
        raise HTTPException(
            status_code=404,
            detail="Una o varias prendas no existen o no pertenecen al usuario"
        )

    agregadas = []

    for id_prenda in ids_prendas:
        relacion = db.query(OutfitPrenda).filter(
            OutfitPrenda.id_outfit == id_outfit,
            OutfitPrenda.id_prenda == id_prenda
        ).first()

        if not relacion:
            nueva_relacion = OutfitPrenda(
                id_outfit=id_outfit,
                id_prenda=id_prenda
            )

            db.add(nueva_relacion)
            agregadas.append(id_prenda)

    db.commit()

    return {
        "mensaje": "Prendas asociadas correctamente",
        "id_outfit": id_outfit,
        "prendas_agregadas": agregadas
    }


# 7. CONSULTAR PRENDAS DE UN OUTFIT
@router.get("/{id_outfit}/prendas")
def listar_prendas_outfit(
    id_usuario: int,
    id_outfit: int,
    db: Session = Depends(get_db)
):
    outfit = db.query(Outfit).filter(
        Outfit.id_outfit == id_outfit,
        Outfit.id_usuario == id_usuario
    ).first()

    if not outfit:
        raise HTTPException(
            status_code=404,
            detail="Outfit no encontrado"
        )

    relaciones = db.query(OutfitPrenda).filter(
        OutfitPrenda.id_outfit == id_outfit
    ).all()

    return {
        "id_outfit": id_outfit,
        "ids_prendas": [
            relacion.id_prenda for relacion in relaciones
        ]
    }


# 8. QUITAR UNA PRENDA DE UN OUTFIT
@router.delete("/{id_outfit}/prendas/{id_prenda}")
def quitar_prenda_outfit(
    id_usuario: int,
    id_outfit: int,
    id_prenda: int,
    db: Session = Depends(get_db)
):
    outfit = db.query(Outfit).filter(
        Outfit.id_outfit == id_outfit,
        Outfit.id_usuario == id_usuario
    ).first()

    if not outfit:
        raise HTTPException(
            status_code=404,
            detail="Outfit no encontrado"
        )

    relacion = db.query(OutfitPrenda).filter(
        OutfitPrenda.id_outfit == id_outfit,
        OutfitPrenda.id_prenda == id_prenda
    ).first()

    if not relacion:
        raise HTTPException(
            status_code=404,
            detail="La prenda no está asociada a este outfit"
        )

    db.delete(relacion)
    db.commit()

    return {
        "mensaje": "Prenda retirada del outfit correctamente"
    }
