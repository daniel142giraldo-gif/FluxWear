from fastapi import WebSocket

class ConnectionManager:

    def __init__(self):

        self.conexiones: dict[int, list[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, id_usuario: int):

        await websocket.accept()

        if id_usuario not in self.conexiones:
            self.conexiones[id_usuario] = []

        self.conexiones[id_usuario].append(websocket)

        print(
            f"[WEBSOCKET] Usuario {id_usuario} conectado."
            f"Conexiones activas: {len(self.conexiones[id_usuario])}"
        )

    def disconnect(self, websocket: WebSocket, id_usuario: int):

        if id_usuario in self.conexiones:

            if websocket in self.conexiones[id_usuario]:
                self.conexiones[id_usuario].remove(websocket)

            if not self.conexiones[id_usuario]:
                del self.conexiones[id_usuario]

            print(
                f"[WEBSOCKET] Usuario {id_usuario} desconectado."
            )

    async def send_personal_message(self, mensaje: dict, id_usuario: int):

        conexiones_usuario = self.conexiones.get(id_usuario, []).copy()

        for websocket in conexiones_usuario:

            try:
                await websocket.send_json(mensaje)

            except Exception as error:
                print(
                    f"[WEBSOCKET] Error enviando mensaje"
                    f"al usuario {id_usuario}: {error}"
                )

                self.disconnect(websocket, id_usuario)

manager = ConnectionManager()