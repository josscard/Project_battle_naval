from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/player", tags=["player"])


class CreatePlayerRequest(BaseModel):
    name: str


def createPlayerRoutes(gameService):
    """Crea las rutas de jugador."""
    
    @router.post("/create")
    def createPlayer(request: CreatePlayerRequest):
        """Crea un nuevo jugador."""
        player = gameService.createPlayer(request.name)
        
        return {
            "playerId": player.playerId,
            "name": player.name
        }
    
    @router.get("/{playerId}")
    def getPlayer(playerId: int):
        """Obtiene información del jugador."""
        if playerId not in gameService.players:
            raise HTTPException(status_code=404, detail="Jugador no encontrado")
        
        player = gameService.players[playerId]
        
        return {
            "playerId": player.playerId,
            "name": player.name,
            "totalShips": len(player.ships),
            "sunkenShips": sum(1 for s in player.ships if s.sunk)
        }
    
    return router
