class BSTNode:
    """Nodo del Árbol Binario de Búsqueda para coordenadas del tablero."""
    
    def __init__(self, nodeId, x, y):
        self.nodeId = nodeId
        self.x = x
        self.y = y
        self.occupied = False
        self.hit = False
        self.left = None
        self.right = None
