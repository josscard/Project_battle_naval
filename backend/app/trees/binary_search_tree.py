from app.models.bst_node import BSTNode


class BinarySearchTree:
    """Árbol Binario de Búsqueda para coordenadas del tablero."""
    
    def __init__(self):
        self.root = None
    
    def insert(self, nodeId, x, y):
        """Inserta un nodo en el ABB."""
        if self.root is None:
            self.root = BSTNode(nodeId, x, y)
        else:
            self._insertRecursive(self.root, nodeId, x, y)
    
    def _insertRecursive(self, node, nodeId, x, y):
        """Inserta recursivamente en el ABB."""
        if nodeId < node.nodeId:
            if node.left is None:
                node.left = BSTNode(nodeId, x, y)
            else:
                self._insertRecursive(node.left, nodeId, x, y)
        else:
            if node.right is None:
                node.right = BSTNode(nodeId, x, y)
            else:
                self._insertRecursive(node.right, nodeId, x, y)
    
    def search(self, nodeId):
        """Busca un nodo por su ID."""
        return self._searchRecursive(self.root, nodeId)
    
    def _searchRecursive(self, node, nodeId):
        """Busca recursivamente en el ABB."""
        if node is None:
            return None
        
        if nodeId == node.nodeId:
            return node
        elif nodeId < node.nodeId:
            return self._searchRecursive(node.left, nodeId)
        else:
            return self._searchRecursive(node.right, nodeId)
    
    def getAll(self):
        """Obtiene todos los nodos en orden."""
        result = []
        self._inorderTraversal(self.root, result)
        return result
    
    def _inorderTraversal(self, node, result):
        """Recorrido inorden del árbol."""
        if node is not None:
            self._inorderTraversal(node.left, result)
            result.append(node)
            self._inorderTraversal(node.right, result)
