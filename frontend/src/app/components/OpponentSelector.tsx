'use client';

import { useState } from 'react';

interface OponenteSelectorProps {
  jugadorId: number;
  nombreJugador: string;
  onPartidaIniciada: (juegoId: number, oponenteId: number) => void;
  onVolver: () => void;
}

export default function OponenteSelector({
  jugadorId,
  nombreJugador,
  onPartidaIniciada,
  onVolver,
}: OponenteSelectorProps) {
  const [oponenteId, setOponenteId] = useState<number | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const handleIniciarPartida = async () => {
    if (oponenteId === null) {
      setError('Por favor selecciona un oponente');
      return;
    }

    setCargando(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/juego/iniciar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jugador1Id: jugadorId, jugador2Id: oponenteId }),
      });

      if (!response.ok) throw new Error('Error iniciando partida');

      const data = await response.json();
      onPartidaIniciada(data.juegoId, oponenteId);
    } catch (err) {
      setError('Error iniciando partida');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-900 mb-2">Bienvenido, {nombreJugador}</h2>
          <p className="text-gray-600">ID: {jugadorId}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Selecciona un Oponente
            </label>
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((id) => (
                <button
                  key={id}
                  onClick={() => setOponenteId(id)}
                  disabled={id === jugadorId}
                  className={`w-full p-3 rounded-lg border-2 transition ${
                    oponenteId === id
                      ? 'border-blue-600 bg-blue-50'
                      : id === jugadorId
                      ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-50'
                      : 'border-gray-200 hover:border-blue-400'
                  }`}
                >
                  <span className="font-semibold">Jugador {id}</span>
                  {id === jugadorId && <span className="text-sm text-gray-500"> (Tú)</span>}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={onVolver}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Volver
            </button>
            <button
              onClick={handleIniciarPartida}
              disabled={cargando || oponenteId === null}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              {cargando ? 'Iniciando...' : 'Iniciar Partida'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
