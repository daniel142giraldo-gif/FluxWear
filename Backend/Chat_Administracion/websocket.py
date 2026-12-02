from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from datetime import datetime

from Chat_Administracion.conexiones import manager
from Chat_Administracion.modelos import Mensaje
from database.connection import SessionLocal

router = APIRouter(tags=[WebSocket])

@router.websocket("/ws/{id_usuario}")
async def websocket_usuario(
    websocket: WebSocket,
    id_usuario: int
):

    try:
        await manager.connect(websocket, id_usuario)

        while True:

            datos = await websocket.receive_json()

            if not isinstance(datos, dict):
                continue

            tipo = datos.get("tipo")
        
            if tipo == "confirmar_entrega":
        
                id_mensaje = datos.get("id_mensaje")
        
                if type(id_mensaje) is not int:
                    continue
        
                db = SessionLocal()
        
                try:
                    mensaje = db.query(Mensaje).filter(
                        Mensaje.id_mensaje == id_mensaje
                    ).first()
    
                    if not mensaje or mensaje.id_receptor != id_usuario:
                        continue
            
                    if mensaje.fecha_entregado is None:
            
                        mensaje.fecha_entregado = datetime.now()
            
                        db.commit()
                        db.refresh(mensaje)
                        
                        notificacion = {
                            "tipo": "mensaje_entregado",
                            "id_mensaje": mensaje.id_mensaje,
                            "id_emisor": mensaje.id_emisor,
                            "id_receptor": mensaje.id_receptor,
                            "fecha_entregado": mensaje.fecha_entregado.isoformat()
                        }
            
                        await manager.send_personal_message(
                            notificacion,
                            mensaje.id_emisor
                        )
                        
                        if mensaje.id_receptor != mensaje.id_emisor:
                            await manager.send_personal_message(
                                notificacion,
                                mensaje.id_receptor
                            )
                finally:
                    db.close()

    except WebSocketDisconnect:
        print(
            f"[WEBSOCKET] Usuario {id_usuario} cerró la conexión."
            )

    except Exception as error:
        print(
            f"[WEBSOCKET] Error en la conexion del usuario"
            f"{id_usuario}: {error}"
        )

    finally:
        manager.disconnect(websocket, id_usuario)