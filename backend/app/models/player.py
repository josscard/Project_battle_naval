class Player:
    """Representa un jugador en la partida."""
    
    def __init__(self, playerId, name):
        self.playerId = playerId
        self.name = name
        self.boardABB = None
        self.ships = []
        self.shotsFired = []
        self.hitCells = []
    
    def addShip(self, ship):
        """Agrega un barco a la flota del jugador."""
        self.ships.append(ship)
    
    def registerShot(self, coordinateId):
        """Registra un disparo realizado."""
        self.shotsFired.append(coordinateId)
    
    def registerHitCell(self, coordinateId):
        """Registra una casilla tocada por el oponente."""
        self.hitCells.append(coordinateId)
    
    def checkDefeat(self):
        """Verifica si todos los barcos del jugador están hundidos."""
        return all(ship.sunk for ship in self.ships)
