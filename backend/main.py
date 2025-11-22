from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.services.admin_service import AdminService
from app.services.game_service import GameService
from app.services.shots_service import ShotsService
from app.routes import admin, player, game

# Inicializar FastAPI
app = FastAPI(
    title="Batalla Naval API",
    description="API REST para el juego de Batalla Naval con ABB y Árbol N-ario",
    version="1.0.0"
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:8000",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:8000",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Inicializar servicios
adminService = AdminService()
gameService = GameService(adminService)
shotsService = ShotsService(gameService)

# Registrar rutas
app.include_router(admin.createAdminRoutes(adminService))
app.include_router(player.createPlayerRoutes(gameService))
app.include_router(game.createGameRoutes(gameService, shotsService))


@app.get("/")
def root():
    """Endpoint raíz."""
    return {
        "message": "Bienvenido a Batalla Naval API",
        "documentation": "/docs",
        "alternative_documentation": "/redoc"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
