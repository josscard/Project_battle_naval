from app.models.ship_type import ShipType


class AdminService:
    """Servicio para gestionar configuración de administrador."""
    
    def __init__(self):
        self.boardSize = 100  # 10x10 = 100 celdas (total de celdas, no el lado)
        self.shipTypes = []
        self._initializeDefaultConfiguration()
    
    def _initializeDefaultConfiguration(self):
        """Inicializa la configuración por defecto según el tamaño del tablero."""
        self.shipTypes = self._generateConfigurationBySize(self.boardSize)
    
    def _generateConfigurationBySize(self, boardSize):
        """Genera la configuración de barcos según el tamaño del tablero.
        
        Args:
            boardSize: Total de celdas del tablero (ej: 100 para un tablero 10x10)
        """
        totalCells = boardSize  # Ya es el total de celdas
        maxLimit = int(totalCells * 0.7)
        
        # Configuraciones predefinidas para cada tamaño
        # Cada configuración respeta el límite del 70%
        configurations = {
            4: [  # 2x2 = 4 casillas, máximo 2 casillas (70%)
                ShipType(1, "Portaaviones", 5, 0),
                ShipType(2, "Acorazado", 4, 0),
                ShipType(3, "Submarino", 2, 1)  # 2 casillas
                # Total: 2 casillas (50%)
            ],
            9: [  # 3x3 = 9 casillas, máximo 6 casillas (70%)
                ShipType(1, "Portaaviones", 5, 0),
                ShipType(2, "Acorazado", 4, 0),
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 3 casillas (33%)
            ],
            16: [  # 4x4 = 16 casillas, máximo 11 casillas (70%)
                ShipType(1, "Portaaviones", 5, 0),
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 7 casillas (44%)
            ],
            25: [  # 5x5 = 25 casillas, máximo 17 casillas (70%)
                ShipType(1, "Portaaviones", 5, 1),  # 5 casillas
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 12 casillas (48%)
            ],
            36: [  # 6x6 = 36 casillas, máximo 25 casillas (70%)
                ShipType(1, "Portaaviones", 5, 1),  # 5 casillas
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 12 casillas (33%)
            ],
            49: [  # 7x7 = 49 casillas, máximo 34 casillas (70%)
                ShipType(1, "Portaaviones", 5, 1),  # 5 casillas
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 12 casillas (24%)
            ],
            64: [  # 8x8 = 64 casillas, máximo 44 casillas (70%)
                ShipType(1, "Portaaviones", 5, 1),  # 5 casillas
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 12 casillas (19%)
            ],
            81: [  # 9x9 = 81 casillas, máximo 56 casillas (70%)
                ShipType(1, "Portaaviones", 5, 1),  # 5 casillas
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 12 casillas (15%)
            ],
            100: [  # 10x10 = 100 casillas, máximo 70 casillas (70%)
                ShipType(1, "Portaaviones", 5, 1),  # 5 casillas
                ShipType(2, "Acorazado", 4, 1),  # 4 casillas
                ShipType(3, "Submarino", 3, 1)  # 3 casillas
                # Total: 12 casillas (12%)
            ]
        }
        
        return configurations.get(totalCells, [
            ShipType(1, "Barco de patrulla", 6, 1)
        ])
    
    def updateConfiguration(self, boardSize, shipTypes):
        """Actualiza la configuración del juego.
        
        Args:
            boardSize: Total de celdas del tablero (ej: 100 para un tablero 10x10)
        """
        # Si el tamaño del tablero cambió, regenerar configuración de barcos
        if boardSize != self.boardSize:
            self.boardSize = boardSize
            self.shipTypes = self._generateConfigurationBySize(boardSize)
            side = int(boardSize**0.5)
            return True, f"Configuración actualizada. Tablero {side}x{side} con barcos ajustados automáticamente"
        
        # Si solo cambian los barcos, validar que no superen el 70%
        if not self._validateConfiguration(boardSize, shipTypes):
            return False, "La suma de casillas supera el 70% del tablero"
        
        self.shipTypes = shipTypes
        return True, "Configuración de barcos actualizada"
    
    def _validateConfiguration(self, boardSize, shipTypes):
        """Valida que la suma de casillas no supere el 70% del tablero.
        
        Args:
            boardSize: Total de celdas del tablero (ej: 100 para un tablero 10x10)
        """
        totalBoard = boardSize  # Ya es el total de celdas
        maxLimit = int(totalBoard * 0.7)
        
        totalCells = sum(shipType.size * shipType.quantity for shipType in shipTypes)
        
        return totalCells <= maxLimit
    
    def getConfiguration(self):
        """Obtiene la configuración actual."""
        return {
            "boardSize": self.boardSize,
            "shipTypes": [
                {
                    "typeId": shipType.typeId,
                    "name": shipType.name,
                    "size": shipType.size,
                    "quantity": shipType.quantity
                }
                for shipType in self.shipTypes
            ]
        }
