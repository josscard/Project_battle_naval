class ShotsService:
    """Servicio para gestionar la lógica de disparos."""
    
    def __init__(self, gameService):
        self.gameService = gameService
    
    def fireShot(self, gameId, playerId, coordinateId):
        """Realiza un disparo en el juego."""
        try:
            if gameId not in self.gameService.games:
                return None, "Juego no encontrado"
            
            game = self.gameService.games[gameId]
            
            # Validar que es el turno del jugador
            if game.currentPlayerId != playerId:
                return None, "No es tu turno"
            
            # Obtener oponente
            opponent = game.getOpponent(playerId)
            
            # Buscar coordenada en el tablero del oponente
            node = opponent.boardABB.search(coordinateId)
            
            if node is None:
                return None, f"Coordenada no válida: {coordinateId}"
            
            if node.hit:
                return None, "Ya disparaste aquí"
            
            # Marcar como tocada
            node.hit = True
            player = game.player1 if playerId == game.player1.playerId else game.player2
            player.registerShot(coordinateId)
            opponent.registerHitCell(coordinateId)
            
            result = "miss"
            keepTurn = False
            
            if node.occupied:
                result = "hit"
                keepTurn = True
                
                # Marcar nodo en árbol N-ario como tocado
                affectedShip = self._findShip(opponent, coordinateId)
                if affectedShip:
                    try:
                        self._markNodeHit(affectedShip.naryRoot.root, coordinateId)
                        
                        # Verificar si el barco está hundido
                        if affectedShip.checkIfSunk():
                            affectedShip.sunk = True
                            result = "ship_sunk"
                            
                            # Verificar si el juego terminó
                            if opponent.checkDefeat():
                                game.endGame(playerId)
                                result = "game_won"
                    except Exception as e:
                        pass
            
            # Cambiar turno si no fue golpe
            if not keepTurn:
                game.switchTurn()
            
            return {
                "result": result,
                "newTurnId": game.currentPlayerId,
                "message": self._getMessage(result)
            }, "Disparo realizado"
        except Exception as e:
            return None, f"Error interno: {str(e)}"
    
    def _findShip(self, player, coordinateId):
        """Encuentra el barco que contiene la coordenada."""
        for ship in player.ships:
            if coordinateId in ship.coordinateIds:
                return ship
        return None
    
    def _markNodeHit(self, node, coordinateId):
        """Marca un nodo como tocado recursivamente."""
        if node.coordinateId == coordinateId:
            node.hit = True
            return True
        
        for child in node.children:
            if self._markNodeHit(child, coordinateId):
                return True
        
        return False
    
    def _getMessage(self, result):
        """Obtiene el mensaje correspondiente al resultado."""
        messages = {
            "hit": "¡Golpe! Mantiene el turno",
            "miss": "¡Fallo! Turno para el oponente",
            "ship_sunk": "¡Barco hundido!",
            "game_won": "¡Juego ganado!"
        }
        return messages.get(result, "Resultado desconocido")
