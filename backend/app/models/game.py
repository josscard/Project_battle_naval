class Game:
    """Representa una partida de Batalla Naval."""
    
    def __init__(self, player1, player2, shipTypes, boardSize):
        self.player1 = player1
        self.player2 = player2
        self.shipTypes = shipTypes
        self.boardSize = boardSize
        self.status = "esperando_inicio"
        self.currentPlayerId = None
        self.winnerId = None
    
    def startGame(self):
        """Inicia la partida."""
        self.status = "in_progress"
        self.currentPlayerId = self.player1.playerId
    
    def switchTurn(self):
        """Cambia el turno al otro jugador."""
        if self.currentPlayerId == self.player1.playerId:
            self.currentPlayerId = self.player2.playerId
        else:
            self.currentPlayerId = self.player1.playerId
    
    def endGame(self, winnerId):
        """Finaliza la partida."""
        self.status = "finished"
        self.winnerId = winnerId
    
    def getOpponent(self, playerId):
        """Obtiene el oponente de un jugador."""
        if playerId == self.player1.playerId:
            return self.player2
        else:
            return self.player1
