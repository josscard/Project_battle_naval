'use client';

interface WinnerModalProps {
  winnerName: string;
  isWinner: boolean;
  onClose: () => void;
}

export default function WinnerModal({ winnerName, isWinner, onClose }: WinnerModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-gradient-to-br from-yellow-50 to-amber-100 rounded-2xl p-8 max-w-md w-full text-center border-4 border-yellow-400 shadow-2xl">
        <div className="transform transition-all duration-500 animate-bounce">
          <div className="text-8xl mb-6">🏆</div>
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-600 to-yellow-800 mb-4">
            {isWinner ? '¡Felicidades!' : '¡Juego Terminado!'}
          </h2>
          
          <div className="mb-8">
            <p className="text-xl text-gray-800 mb-2">
              {isWinner 
                ? '¡Has ganado la partida!'
                : 'El ganador es'}
            </p>
            <div className="inline-block px-6 py-3 bg-yellow-100 rounded-full border-2 border-yellow-300">
              <p className="text-2xl font-bold text-yellow-800">{winnerName}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-full 
                     transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-500/30"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
