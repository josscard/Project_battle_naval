'use client';

interface GameOverProps {
  winnerId: number;
  player1Id: number;
  player1Name: string;
  player2Id: number | null;
  player2Name: string;
  onGoBack: () => void;
}

export default function GameOver({
  winnerId,
  player1Id,
  player1Name,
  player2Id,
  player2Name,
  onGoBack,
}: GameOverProps) {
  const isWinner1 = winnerId === player1Id;
  const winnerName = isWinner1 ? player1Name : player2Name;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-blue-900 mb-2">¡Partida Finalizada!</h1>
          <p className="text-gray-600 text-lg">Ganador: <strong>{winnerName}</strong></p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className={`p-4 rounded-lg ${isWinner1 ? 'bg-green-50 border-2 border-green-500' : 'bg-gray-50'}`}>
            <p className="text-sm font-semibold text-gray-700">{player1Name}</p>
            <p className={`text-2xl font-bold ${isWinner1 ? 'text-green-600' : 'text-gray-600'}`}>
              {isWinner1 ? '✓' : '✗'}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${!isWinner1 ? 'bg-green-50 border-2 border-green-500' : 'bg-gray-50'}`}>
            <p className="text-sm font-semibold text-gray-700">{player2Name}</p>
            <p className={`text-2xl font-bold ${!isWinner1 ? 'text-green-600' : 'text-gray-600'}`}>
              {!isWinner1 ? '✓' : '✗'}
            </p>
          </div>
        </div>

        <button
          onClick={onGoBack}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition text-lg"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
}
