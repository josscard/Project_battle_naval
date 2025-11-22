'use client';

import { useState } from 'react';
import { crearJugador } from '@/lib/api';

interface LoginSectionProps {
  onJugadorCreado: (jugadorId: number, nombre: string) => void;
}

export default function LoginSection({ onJugadorCreado }: LoginSectionProps) {
  const [nombre, setNombre] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const handleCrearJugador = async () => {
    if (!nombre.trim()) {
      setError('Por favor ingresa un nombre');
      return;
    }

    setCargando(true);
    setError('');

    try {
      const jugador = await crearJugador(nombre);
      onJugadorCreado(jugador.jugadorId, jugador.nombre);
    } catch (err) {
      setError('Error creando jugador. Verifica que el servidor esté corriendo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">⚓ Batalla Naval</h1>
          <p className="text-gray-600">Juego de estrategia clásico</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre del Jugador
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleCrearJugador()}
              placeholder="Ingresa tu nombre"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={cargando}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleCrearJugador}
            disabled={cargando}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
          >
            {cargando ? 'Creando...' : 'Crear Jugador'}
          </button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">Instrucciones:</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>✓ Crea tu jugador con un nombre único</li>
            <li>✓ Selecciona un oponente</li>
            <li>✓ ¡Comienza la batalla!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
