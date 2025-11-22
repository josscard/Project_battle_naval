from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/game", tags=["game"])


class StartGameRequest(BaseModel):
    player1Id: int
    player2Id: int


class FireShotRequest(BaseModel):
    playerId: int
    coordinateId: int


def createGameRoutes(gameService, shotsService):
    """Crea las rutas del juego."""
    
    @router.post("/start")
    def startGame(request: StartGameRequest):
        """Inicia una nueva partida."""
        game, message = gameService.startGame(
            request.player1Id,
            request.player2Id
        )
        
        if game is None:
            raise HTTPException(status_code=400, detail=message)
        
        # Encontrar el ID del juego que se acaba de crear
        gameId = max(gameService.games.keys()) if gameService.games else 1
        
        return {
            "gameId": gameId,
            "currentPlayerId": game.currentPlayerId,
            "message": message
        }
    
    @router.get("/{gameId}/status")
    def getStatus(gameId: int):
        """Obtiene el estado actual del juego."""
        status = gameService.getGameStatus(gameId)
        
        if status is None:
            raise HTTPException(status_code=404, detail="Juego no encontrado")
        
        return status
    
    @router.get("/{gameId}/board/{playerId}")
    def getOwnBoard(gameId: int, playerId: int):
        """Obtiene el tablero propio del jugador (para ver dónde lo atacaron)."""
        if gameId not in gameService.games:
            raise HTTPException(status_code=404, detail="Juego no encontrado")
        
        game = gameService.games[gameId]
        player = game.player1 if playerId == game.player1.playerId else game.player2
        
        # Obtener todas las coordenadas del tablero propio
        allNodes = player.boardABB.getAll()
        
        # Ordenar por x, y para que el tablero se muestre correctamente
        allNodes.sort(key=lambda n: (n.y, n.x))
        
        board = []
        for node in allNodes:
            board.append({
                "coordinateId": node.nodeId,
                "x": node.x,
                "y": node.y,
                "hit": node.hit,  # Si fue golpeado por el oponente
                "occupied": node.occupied  # Si hay un barco aquí
            })
        
        return {"board": board}
    
    @router.get("/{gameId}/available-board/{playerId}")
    def getAvailableBoard(gameId: int, playerId: int):
        """Obtiene lista de coordenadas disponibles para disparar."""
        if gameId not in gameService.games:
            raise HTTPException(status_code=404, detail="Juego no encontrado")
        
        game = gameService.games[gameId]
        opponent = game.getOpponent(playerId)
        
        # Obtener todas las coordenadas del oponente
        allNodes = opponent.boardABB.getAll()
        
        # Ordenar por x, y para que el tablero se muestre correctamente
        allNodes.sort(key=lambda n: (n.y, n.x))
        
        coordinates = []
        for node in allNodes:
            coordinates.append({
                "coordinateId": node.nodeId,
                "x": node.x,
                "y": node.y,
                "alreadyShot": node.hit
            })
        
        return {"coordinates": coordinates}
    
    @router.post("/{gameId}/fire")
    def fireShot(gameId: int, request: FireShotRequest):
        """Realiza un disparo."""
        result, message = shotsService.fireShot(
            gameId,
            request.playerId,
            request.coordinateId
        )
        
        if result is None:
            raise HTTPException(status_code=400, detail=message)
        
        return result
    
    return router
