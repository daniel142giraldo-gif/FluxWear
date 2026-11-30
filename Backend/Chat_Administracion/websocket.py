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

    await manager.connect(websocket, id_usuario)

    try:
        while True:

            datos = await websocket.receive_json()

            tipo = datos.get("tipo")
        
            if tipo == "confirmar_entrega":
        
                id_mensaje = datos.get("id_mensaje")
        
                if not isinstance(id_mensaje, int):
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
            
                        await manager.send_personal_message(
                            {
                                "tipo": "mensaje_entregado",
                                "id_mensaje": mensaje.id_mensaje,
                                "fecha_entregado": mensaje.fecha_entregado.isoformat()
                            },
                            mensaje.id_emisor
                        )
                finally:
                    db.close()

    except WebSocketDisconnect:
        manager.disconnect(websocket, id_usuario)