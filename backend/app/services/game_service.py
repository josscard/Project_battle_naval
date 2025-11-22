import random
from app.models.player import Player
from app.models.game import Game
from app.models.positioned_ship import PositionedShip
from app.trees.binary_search_tree import BinarySearchTree
from app.trees.nary_tree import NaryTree


class GameService:
    """Servicio para gestionar la lógica del juego."""
    
    def __init__(self, adminService):
        self.adminService = adminService
        self.games = {}
        self.players = {}
        self.gameCounter = 0
        self.playerCounter = 0
        self.shipCounter = 0
    
    def createPlayer(self, name):
        """Crea un nuevo jugador."""
        self.playerCounter += 1
        player = Player(self.playerCounter, name)
        self.players[player.playerId] = player
        return player
    
    def startGame(self, player1Id, player2Id):
        """Inicia una nueva partida."""
        try:
            if player1Id not in self.players or player2Id not in self.players:
                return None, "Jugadores no encontrados"
            
            self.gameCounter += 1
            player1 = self.players[player1Id]
            player2 = self.players[player2Id]
            
            game = Game(
                player1,
                player2,
                self.adminService.shipTypes,
                self.adminService.boardSize
            )
            
            # Generar tableros ABB
            self._generateBoards(game)
            
            # Distribuir barcos
            self._distributeShips(game, player1)
            self._distributeShips(game, player2)
            
            # Iniciar partida
            game.startGame()
            
            self.games[self.gameCounter] = game
            
            return game, "Partida iniciada"
        except Exception as e:
            return None, f"Error iniciando partida: {str(e)}"
    
    def _generateBoards(self, game):
        """Genera los tableros ABB para ambos jugadores."""
        # game.boardSize es el total de celdas (ej: 100 para un tablero 10x10)
        totalCells = game.boardSize
        sideSize = int(totalCells ** 0.5)
        
        for player in [game.player1, game.player2]:
            tree = BinarySearchTree()
            
            # Crear lista de IDs basados en las coordenadas (x * sideSize + y)
            # Esto asegura que cada coordenada tenga un ID único y predecible
            ids = list(range(totalCells))
            random.shuffle(ids)
            
            index = 0
            for x in range(sideSize):
                for y in range(sideSize):
                    # Usar ID basado en coordenadas para facilitar búsqueda
                    nodeId = x * sideSize + y
                    tree.insert(nodeId, x, y)
                    index += 1
            
            player.boardABB = tree
    
    def _distributeShips(self, game, player):
        """Distribuye los barcos aleatoriamente en el tablero del jugador."""
        for shipType in game.shipTypes:
            for _ in range(shipType.quantity):
                self._positionShip(game, player, shipType)
    
    def _positionShip(self, game, player, shipType):
        """Posiciona un barco en el tablero."""
        # Calcular el tamaño del lado del tablero
        sideSize = int(game.boardSize ** 0.5)
        
        # Validar que el barco cabe en el tablero
        if shipType.size > sideSize:
            return
        
        validPosition = False
        attempts = 0
        
        while not validPosition and attempts < 100:
            # Decidir orientación (horizontal o vertical)
            horizontal = random.choice([True, False])
            
            if horizontal:
                x = random.randint(0, max(0, sideSize - shipType.size))
                y = random.randint(0, sideSize - 1)
                coordinates = [(x + i, y) for i in range(shipType.size)]
            else:
                x = random.randint(0, sideSize - 1)
                y = random.randint(0, max(0, sideSize - shipType.size))
                coordinates = [(x, y + i) for i in range(shipType.size)]
            
            # Verificar que las coordenadas estén disponibles
            validPosition = self._verifyCoordinates(player, coordinates)
            attempts += 1
        
        if validPosition:
            # Crear árbol N-ario para el barco
            self.shipCounter += 1
            rootId = self.shipCounter
            
            nodeCoordinates = self._getCoordinateNodes(player, coordinates)
            
            if nodeCoordinates:
                naryRoot = NaryTree(rootId, nodeCoordinates[0].nodeId)
                
                ship = PositionedShip(self.shipCounter, shipType, naryRoot)
                ship.addCoordinate(nodeCoordinates[0].nodeId)
                
                # Marcar primera coordenada como ocupada
                nodeCoordinates[0].occupied = True
                
                # Agregar resto de coordenadas como hijos
                for i in range(1, len(nodeCoordinates)):
                    self.shipCounter += 1
                    node = nodeCoordinates[i]
                    node.occupied = True
                    
                    naryNode = naryRoot.addNode(
                        self.shipCounter,
                        node.nodeId,
                        rootId
                    )
                    ship.addCoordinate(node.nodeId)
                
                player.addShip(ship)
    
    def _verifyCoordinates(self, player, coordinates):
        """Verifica que las coordenadas estén disponibles."""
        for x, y in coordinates:
            nodes = player.boardABB.getAll()
            node = next((n for n in nodes if n.x == x and n.y == y), None)
            if node is None or node.occupied:
                return False
        return True
    
    def _getCoordinateNodes(self, player, coordinates):
        """Obtiene los nodos correspondientes a las coordenadas."""
        nodes = []
        allNodes = player.boardABB.getAll()
        
        for x, y in coordinates:
            node = next((n for n in allNodes if n.x == x and n.y == y), None)
            if node:
                nodes.append(node)
        
        return nodes
    
    def getGameStatus(self, gameId):
        """Obtiene el estado actual del juego."""
        if gameId not in self.games:
            return None
        
        game = self.games[gameId]
        return {
            "gameId": gameId,
            "status": game.status,
            "currentPlayerId": game.currentPlayerId,
            "winnerId": game.winnerId,
            "player1": {
                "playerId": game.player1.playerId,
                "name": game.player1.name,
                "sunkenShips": sum(1 for s in game.player1.ships if s.sunk),
                "totalShips": len(game.player1.ships)
            },
            "player2": {
                "playerId": game.player2.playerId,
                "name": game.player2.name,
                "sunkenShips": sum(1 for s in game.player2.ships if s.sunk),
                "totalShips": len(game.player2.ships)
            }
        }
