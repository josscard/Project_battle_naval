'use client';

import { useState, useEffect } from 'react';
import { getGameStatus } from '@/lib/api';
import Board from './Board';

interface MultiplayerBoardProps {
  gameId: number;
  player1Id: number;
  player1Name: string;
  player2Id: number;
  player2Name: string;
  onGameEnded: (winnerId: number) => void;
  onExit: () => void;
}

export default function MultiplayerBoard({
  gameId,
  player1Id,
  player1Name,
  player2Id,
  player2Name,
  onGameEnded,
  onExit,
}: MultiplayerBoardProps) {
  const [activePlayer, setActivePlayer] = useState<1 | 2>(1);
  const [showTurnChangeScreen, setShowTurnChangeScreen] = useState(false);
  const [previousTurn, setPreviousTurn] = useState<number | null>(null);
  const [status, setStatus] = useState<any>(null);

  const currentPlayerId = activePlayer === 1 ? player1Id : player2Id;
  const currentPlayerName = activePlayer === 1 ? player1Name : player2Name;
  const opponentId = activePlayer === 1 ? player2Id : player1Id;
  const opponentName = activePlayer === 1 ? player2Name : player1Name;

  // Monitorear cambios de turno
  useEffect(() => {
    const monitorTurn = async () => {
      try {
        const statusData = await getGameStatus(gameId);
        setStatus(statusData);

        // Si el turno cambió y es diferente del jugador actual
        if (
          previousTurn !== null &&
          previousTurn !== statusData.currentPlayerId &&
          (currentPlayerId === previousTurn)
        ) {
          // El turno cambió, mostrar pantalla de cambio
          setShowTurnChangeScreen(true);
          setTimeout(() => {
            setActivePlayer(activePlayer === 1 ? 2 : 1);
            setTimeout(() => {
              setShowTurnChangeScreen(false);
            }, 500);
          }, 2000);
        }

        setPreviousTurn(statusData.currentPlayerId);
      } catch (err) {
        console.error('Error monitoreando turno:', err);
      }
    };

    const interval = setInterval(monitorTurn, 1000);
    return () => clearInterval(interval);
  }, [gameId, currentPlayerId, previousTurn, activePlayer]);

  if (showTurnChangeScreen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-2xl p-12 max-w-md w-full text-center animate-bounce">
          <div className="text-6xl mb-4">🎮</div>
          <h2 className="text-3xl font-bold text-blue-600 mb-4">
            {activePlayer === 1 ? player2Name : player1Name}
          </h2>
          <p className="text-gray-600 text-lg">Tu turno de jugar</p>
          <p className="text-sm text-gray-500 mt-4">Cambiando automáticamente...</p>
        </div>
      </div>
    );
  }

  return (
    <Board
      gameId={gameId}
      playerId={currentPlayerId}
      playerName={currentPlayerName}
      opponentName={opponentName}
      opponentId={opponentId}
      onGameEnded={onGameEnded}
      onExit={onExit}
    />
  );
}
