'use client';

interface MainMenuProps {
  onPlay: () => void;
  onAdmin: () => void;
}

export default function MainMenu({ onPlay, onAdmin }: MainMenuProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-900 mb-2">⚓</h1>
          <h2 className="text-4xl font-bold text-blue-900 mb-2">Batalla Naval</h2>
          <p className="text-gray-600">Juego de estrategia clásico</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={onPlay}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-4 rounded-lg transition duration-200 text-lg"
          >
            🎮 Jugar
          </button>

          <button
            onClick={onAdmin}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-bold py-3 px-4 rounded-lg transition duration-200 text-lg"
          >
            ⚙️ Administrador
          </button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-2">¿Cómo jugar?</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>✓ Dos jugadores ingresan sus nombres</li>
            <li>✓ Se turnan para disparar</li>
            <li>✓ Hunde todos los barcos del oponente</li>
            <li>✓ ¡Gana la partida!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
