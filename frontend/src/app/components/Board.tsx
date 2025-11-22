'use client';

import { useState, useEffect } from 'react';
import { getCoordinates, fireShot, getGameStatus } from '@/lib/api';
import TurnChangeModal from './TurnChangeModal';
import OwnBoard from './OwnBoard';
import WinnerModal from './WinnerModal';

interface BoardProps {
  gameId: number;
  playerId: number;
  playerName: string;
  opponentName?: string;
  opponentId: number;
  onGameEnded: (winnerId: number) => void;
  onExit: () => void;
}

interface Coordinate {
  coordinateId: number;
  x: number;
  y: number;
  alreadyShot: boolean;
}

export default function Board({
  gameId,
  playerId,
  playerName,
  opponentName,
  opponentId,
  onGameEnded,
  onExit,
}: BoardProps) {
  const [coordinates, setCoordinates] = useState<Coordinate[]>([]);
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastResult, setLastResult] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [winnerName, setWinnerName] = useState('');
  const [isWinner, setIsWinner] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [currentPlayerLocal, setCurrentPlayerLocal] = useState(playerId);
  const [previousTurn, setPreviousTurn] = useState<number | null>(null);
  const [showTurnModal, setShowTurnModal] = useState(false);
  const [showOwnBoard, setShowOwnBoard] = useState(false);

  const loadData = async () => {
    if (status?.status === 'finalizado') {
      setGameOver(true);
      setShowWinnerModal(true);
      return;
    }
    try {
      setUpdating(true);
      const [coordsData, statusData] = await Promise.all([
        getCoordinates(gameId, playerId),
        getGameStatus(gameId),
      ]);
      setCoordinates(coordsData);
      setStatus(statusData);

      if (statusData.status === 'finalizado' && statusData.winnerId !== null) {
        onGameEnded(statusData.winnerId);
      }
    } catch (err) {
      setError('Error cargando datos');
    } finally {
      setUpdating(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, [gameId, playerId]);

  // Actualizar el jugador actual cuando cambia el turno
  useEffect(() => {
    if (status?.currentPlayerId) {
      // Si el turno cambió, mostrar el modal
      if (previousTurn !== null && previousTurn !== status.currentPlayerId) {
        setShowTurnModal(false); // Reiniciar el modal
        setTimeout(() => {
          setShowTurnModal(true); // Mostrar el modal
        }, 100);
      }
      setCurrentPlayerLocal(status.currentPlayerId);
      setPreviousTurn(status.currentPlayerId);
    }
  }, [status?.currentPlayerId, previousTurn]);

  const handleShot = async (coordinateId: number) => {
    if (gameOver) {
      setError('El juego ha terminado');
      return;
    }
    
    if (status?.currentPlayerId !== currentPlayerLocal) {
      setError('No es tu turno');
      return;
    }

    setLoading(true);
    setError('');
    setLastResult('');

    try {
      const result = await fireShot(gameId, currentPlayerLocal, coordinateId);
      
      // Mostrar mensaje personalizado según el resultado
      const resultType = result.result?.toLowerCase() || '';
      let duracion = 1000; // 1 segundo por defecto
      
      if (resultType === 'hit') {
        setLastResult('🎯 ¡GOLPE! ¡Le diste a un barco! 🎯');
        duracion = 1000;
      } else if (resultType === 'ship_sunk') {
        setLastResult('💥 ¡BARCO HUNDIDO! 💥 ¡Excelente disparo!');
        duracion = 1000;
      } else if (resultType === 'game_won') {
        const winner = result.winnerId === playerId ? playerName : opponentName || 'Oponente';
        setLastResult(`🏆 ¡${winner} ha ganado la partida! 🏆`);
        setGameOver(true);
        setWinnerName(winner);
        setIsWinner(result.winnerId === playerId);
        setShowWinnerModal(true);
        duracion = 1000;
      } else if (resultType === 'miss') {
        setLastResult('💧 ¡AGUA! 💧 No le diste a ningún barco.');
        duracion = 4000; // 4 segundos cuando fallas
      } else {
        setLastResult(result.message || `Resultado: ${resultType}`);
        duracion = 1000;
      }

      // Esperar según el resultado
      await new Promise(resolve => setTimeout(resolve, duracion));
      
      // Recargar datos si el juego no ha terminado
      if (!gameOver) {
        await loadData();
      }
    } catch (err: any) {
      const errorMsg = err?.message || 'Error realizando disparo';
      console.error('Error en handleShot:', err);
      console.error('Mensaje de error:', errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!status) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center">
        <div className="text-white text-xl">Cargando...</div>
      </div>
    );
  }

  const isYourTurn = status.currentPlayerId === currentPlayerLocal;
  // Calcular el tamaño del tablero basado en la cantidad de coordenadas
  const boardSize = Math.sqrt(coordinates.length) || 10;

  // Verificar si el juego ha terminado basado en el estado del juego
  const isGameOver = status?.status === 'finalizado' || gameOver;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-blue-900">⚓ Batalla Naval</h1>
            <button
              onClick={onExit}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg"
            >
              Salir
            </button>
          </div>

          {/* Estado del Juego */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">Tu Nombre</p>
              <p className="font-bold text-blue-900">{playerName}</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">Estado</p>
              <p className="font-bold text-blue-900 capitalize">{status.status}</p>
            </div>
            <div className={`p-3 rounded-lg ${isYourTurn ? 'bg-green-100' : 'bg-gray-100'}`}>
              <p className="text-sm text-gray-600">Turno</p>
              <p className={`font-bold ${isYourTurn ? 'text-green-700' : 'text-gray-700'}`}>
                {isYourTurn ? playerName : opponentName}
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-600">Disparos</p>
              <p className="font-bold text-blue-900">
                {coordinates.filter((c: Coordinate) => c.alreadyShot).length}/{coordinates.length}
              </p>
            </div>
          </div>
        </div>

        {/* Información de Barcos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Tu Información */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Tu Flota</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Barcos Totales:</span>
                <span className="font-bold">
                  {playerId === status.player1.playerId ? status.player1.totalShips : status.player2.totalShips}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Barcos Hundidos:</span>
                <span className="font-bold text-red-600">
                  {playerId === status.player1.playerId ? status.player1.sunkenShips : status.player2.sunkenShips}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-red-600 h-2 rounded-full transition-all"
                  style={{
                    width: `${(
                      (playerId === status.player1.playerId ? status.player1.sunkenShips : status.player2.sunkenShips) /
                      (playerId === status.player1.playerId ? status.player1.totalShips : status.player2.totalShips)
                    ) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Información del Oponente */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Flota del Oponente</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Barcos Totales:</span>
                <span className="font-bold">
                  {opponentId === status.player1.playerId ? status.player1.totalShips : status.player2.totalShips}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Barcos Hundidos:</span>
                <span className="font-bold text-red-600">
                  {opponentId === status.player1.playerId ? status.player1.sunkenShips : status.player2.sunkenShips}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all"
                  style={{
                    width: `${(
                      (opponentId === status.player1.playerId ? status.player1.sunkenShips : status.player2.sunkenShips) /
                      (opponentId === status.player1.playerId ? status.player1.totalShips : status.player2.totalShips)
                    ) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tablero Propio */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Tu Tablero</h2>
            <button
              onClick={() => setShowOwnBoard(!showOwnBoard)}
              className={`px-4 py-2 rounded-lg font-bold transition ${
                showOwnBoard
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {showOwnBoard ? '👁️ Ocultar' : '👁️ Mostrar'}
            </button>
          </div>
          {showOwnBoard && (
            <OwnBoard
              gameId={gameId}
              playerId={playerId}
              playerName={playerName}
            />
          )}
        </div>

        {/* Tablero */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-blue-900 mb-4">Tablero del Oponente</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {lastResult && (
            <div className="bg-yellow-50 border-2 border-yellow-400 text-yellow-800 px-4 py-3 rounded-lg mb-4 font-bold text-lg animate-pulse">
              {lastResult}
            </div>
          )}

          {!isYourTurn && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg mb-4">
              Esperando el turno del oponente...
            </div>
          )}

          <div className="inline-block border-2 border-blue-900 overflow-auto" style={{ maxHeight: '400px', maxWidth: '100%' }}>
            <div className="grid" style={{ 
              gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
              width: 'fit-content',
              padding: '4px',
              gap: '2px'
            }}>
              {coordinates.map((coord) => {
                return (
                  <button
                    key={coord.coordinateId}
                    onClick={() => handleShot(coord.coordinateId)}
                    disabled={coord.alreadyShot || !isYourTurn || loading}
                    style={{
                      width: '20px',
                      height: '20px',
                      padding: '0',
                      fontSize: '10px',
                      lineHeight: '1'
                    }}
                    className={`border border-gray-300 font-bold transition flex items-center justify-center ${
                      coord.alreadyShot
                        ? 'bg-red-500 text-white cursor-not-allowed'
                        : isYourTurn && !loading
                        ? 'bg-blue-100 hover:bg-blue-300 cursor-pointer'
                        : 'bg-gray-100 cursor-not-allowed'
                    }`}
                    title={`(${coord.x}, ${coord.y})`}
                  >
                    {coord.alreadyShot ? '✕' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            <p>Azul: Casilla disponible</p>
            <p>Rojo: Casilla disparada</p>
          </div>
        </div>

        {/* Botón de Actualizar */}
        <div className="flex justify-center">
          <button
            onClick={loadData}
            disabled={updating}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            {updating ? 'Actualizando...' : 'Actualizar Estado'}
          </button>
        </div>
      </div>

      {/* Modal de Cambio de Turno */}
      <TurnChangeModal
        currentPlayerName={playerName}
        opponentName={opponentName}
        playerId={playerId}
        currentTurnPlayerId={status?.currentPlayerId || playerId}
        visible={showTurnModal && !gameOver}
      />
      
      {showWinnerModal && (
        <WinnerModal
          winnerName={winnerName || (status?.winnerId === playerId ? playerName : opponentName || 'Oponente')}
          isWinner={status?.winnerId === playerId}
          onClose={() => {
            setShowWinnerModal(false);
            onExit();
          }}
        />
      )}
    </div>
  );
}
