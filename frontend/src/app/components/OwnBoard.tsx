'use client';

import { useState, useEffect } from 'react';
import { getOwnBoard } from '@/lib/api';

interface OwnBoardProps {
  gameId: number;
  playerId: number;
  playerName: string;
}

interface Square {
  coordinateId: number;
  x: number;
  y: number;
  hit: boolean;
  occupied: boolean | null;
}

export default function OwnBoard({
  gameId,
  playerId,
  playerName,
}: OwnBoardProps) {
  const [board, setBoard] = useState<Square[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBoard = async () => {
      try {
        setLoading(true);
        const data = await getOwnBoard(gameId, playerId);
        setBoard(data.board || []);
      } catch (err) {
        setError('Error cargando tablero propio');
      } finally {
        setLoading(false);
      }
    };

    loadBoard();
    const interval = setInterval(loadBoard, 2000);
    return () => clearInterval(interval);
  }, [gameId, playerId]);

  if (loading) {
    return (
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-gray-600">Cargando tablero...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-4 rounded-lg">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  // Calcular el tamaño del tablero dinámicamente
  const boardSize = board.length > 0 ? Math.sqrt(board.length) : 10;
  const squaresMap = new Map(board.map(c => [`${c.x}-${c.y}`, c]));

  return (
    <div className="bg-blue-50 p-4 rounded-lg">
      <h3 className="text-lg font-bold text-blue-900 mb-3">Tu Flota: {playerName}</h3>
      
      <div className="inline-block border-2 border-blue-900 bg-white">
        {Array.from({ length: boardSize }).map((_, y) => (
          <div key={y} className="flex">
            {Array.from({ length: boardSize }).map((_, x) => {
              const square = squaresMap.get(`${x}-${y}`);
              const hasShip = square?.occupied === true;
              const wasHit = square?.hit === true;

              let bgColor = 'bg-blue-200';
              if (hasShip && wasHit) {
                bgColor = 'bg-red-500'; // Barco hundido
              } else if (hasShip) {
                bgColor = 'bg-green-400'; // Barco intacto
              } else if (wasHit) {
                bgColor = 'bg-yellow-300'; // Agua golpeada
              }

              return (
                <button
                  key={`${x}-${y}`}
                  disabled
                  className={`w-6 h-6 border border-gray-400 ${bgColor} text-xs font-bold flex items-center justify-center cursor-default`}
                  title={`(${x}, ${y}) ${hasShip ? 'Barco' : 'Agua'}${wasHit ? ' - Golpeado' : ''}`}
                  style={{ padding: '0', fontSize: '10px' }}
                >
                  {wasHit && hasShip ? '✕' : ''}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-3 text-sm text-gray-600">
        <p>🟢 Verde: Tu barco intacto</p>
        <p>🔴 Rojo: Tu barco hundido</p>
        <p>🟡 Amarillo: Agua golpeada</p>
        <p>🔵 Azul: Agua intacta</p>
      </div>
    </div>
  );
}
