from app.models.nary_node import NaryNode


class NaryTree:
    """Árbol N-ario para representar barcos."""
    
    def __init__(self, rootId, coordinateId):
        self.root = NaryNode(rootId, coordinateId)
    
    def addNode(self, nodeId, coordinateId, parentNodeId):
        """Agrega un nodo al árbol N-ario."""
        parentNode = self._searchNode(self.root, parentNodeId)
        if parentNode is not None:
            newNode = NaryNode(nodeId, coordinateId)
            parentNode.addChild(newNode)
            return newNode
        return None
    
    def _searchNode(self, node, nodeId):
        """Busca un nodo por su ID."""
        if node.nodeId == nodeId:
            return node
        
        for child in node.children:
            result = self._searchNode(child, nodeId)
            if result is not None:
                return result
        
        return None
    
    def getAll(self):
        """Obtiene todos los nodos del árbol."""
        result = []
        self._preorderTraversal(self.root, result)
        return result
    
    def _preorderTraversal(self, node, result):
        """Recorrido preorden del árbol."""
        result.append(node)
        for child in node.children:
            self._preorderTraversal(child, result)
