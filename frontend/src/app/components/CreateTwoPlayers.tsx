'use client';

import { useState } from 'react';
import { createPlayer } from '@/lib/api';

interface CreateTwoPlayersProps {
  onGameStarted: (player1Id: number, player1Name: string, player2Id: number, player2Name: string, gameId: number) => void;
  onGoBack: () => void;
}

export default function CreateTwoPlayers({
  onGameStarted,
  onGoBack,
}: CreateTwoPlayersProps) {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1); // 1: crear jugadores, 2: confirmación

  const handleCreatePlayers = async () => {
    if (!name1.trim() || !name2.trim()) {
      setError('Por favor ingresa los nombres de ambos jugadores');
      return;
    }

    if (name1.trim() === name2.trim()) {
      setError('Los nombres deben ser diferentes');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Crear ambos jugadores
      const [player1, player2] = await Promise.all([
        createPlayer(name1),
        createPlayer(name2),
      ]);

      // Iniciar partida
      const response = await fetch('http://localhost:8000/game/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          player1Id: player1.playerId,
          player2Id: player2.playerId,
        }),
      });

      if (!response.ok) throw new Error('Error iniciando partida');

      const game = await response.json();

      onGameStarted(
        player1.playerId,
        player1.name,
        player2.playerId,
        player2.name,
        game.gameId
      );
    } catch (err) {
      setError('Error creando jugadores o iniciando partida');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">⚓ Batalla Naval</h1>
          <p className="text-gray-600">Ingresa los nombres de los dos jugadores</p>
        </div>

        <div className="space-y-4">
          {/* Jugador 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jugador 1
            </label>
            <input
              type="text"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder="Nombre del primer jugador"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={loading}
            />
          </div>

          {/* Jugador 2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jugador 2
            </label>
            <input
              type="text"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder="Nombre del segundo jugador"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Resumen */}
          {name1.trim() && name2.trim() && (
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Jugador 1:</strong> {name1}
              </p>
              <p className="text-sm text-gray-700">
                <strong>Jugador 2:</strong> {name2}
              </p>
            </div>
          )}

          {/* Botones */}
          <div className="flex gap-2 pt-4">
            <button
              onClick={onGoBack}
              disabled={loading}
              className="flex-1 bg-gray-400 hover:bg-gray-500 disabled:bg-gray-300 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Volver
            </button>
            <button
              onClick={handleCreatePlayers}
              disabled={loading || !name1.trim() || !name2.trim()}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              {loading ? 'Iniciando...' : 'Iniciar Partida'}
            </button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-xs text-yellow-800">
            💡 <strong>Nota:</strong> Ambos jugadores jugarán en la misma pantalla,
            turnándose para disparar. Asegúrate de que ambos estén presentes.
          </p>
        </div>
      </div>
    </div>
  );
}
