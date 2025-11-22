from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/admin", tags=["admin"])


class ShipTypeRequest(BaseModel):
    typeId: int
    name: str
    size: int
    quantity: int


class ConfigurationRequest(BaseModel):
    boardSize: int
    shipTypes: List[ShipTypeRequest]


def createAdminRoutes(adminService):
    """Crea las rutas de administrador."""
    
    @router.post("/config")
    def updateConfiguration(config: ConfigurationRequest):
        """Actualiza la configuración del juego."""
        from app.models.ship_type import ShipType
        
        shipTypes = [
            ShipType(t.typeId, t.name, t.size, t.quantity)
            for t in config.shipTypes
        ]
        
        success, message = adminService.updateConfiguration(
            config.boardSize,
            shipTypes
        )
        
        if not success:
            raise HTTPException(status_code=400, detail=message)
        
        return {"message": message}
    
    @router.get("/config")
    def getConfiguration():
        """Obtiene la configuración actual."""
        return adminService.getConfiguration()
    
    return router
