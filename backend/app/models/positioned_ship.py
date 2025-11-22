class PositionedShip:
    """Representa un barco posicionado en el tablero."""
    
    def __init__(self, shipId, shipType, naryRoot):
        self.shipId = shipId
        self.shipType = shipType
        self.naryRoot = naryRoot
        self.coordinateIds = []
        self.sunk = False
    
    def addCoordinate(self, coordinateId):
        """Agrega una coordenada al barco."""
        self.coordinateIds.append(coordinateId)
    
    def checkIfSunk(self):
        """Verifica si todas las partes del barco fueron tocadas."""
        return self._checkIfHit(self.naryRoot.root)
    
    def _checkIfHit(self, node):
        """Recursivamente verifica si todos los nodos están tocados."""
        if not node.hit:
            return False
        for child in node.children:
            if not self._checkIfHit(child):
                return False
        return True
