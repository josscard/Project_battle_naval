class NaryNode:
    """Nodo del Árbol N-ario para representar partes de barcos."""
    
    def __init__(self, nodeId, coordinateId):
        self.nodeId = nodeId
        self.coordinateId = coordinateId
        self.hit = False
        self.children = []
    
    def addChild(self, child):
        """Agrega un nodo hijo a este nodo."""
        self.children.append(child)
