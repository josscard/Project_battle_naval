'use client';

import { useEffect, useState } from 'react';

interface TurnChangeModalProps {
  currentPlayerName: string;
  opponentName?: string;
  playerId: number;
  currentTurnPlayerId: number;
  visible: boolean;
}

export default function TurnChangeModal({
  currentPlayerName,
  opponentName,
  playerId,
  currentTurnPlayerId,
  visible,
}: TurnChangeModalProps) {
  const [show, setShow] = useState(false);
  const isYourTurn = currentTurnPlayerId === playerId;

  useEffect(() => {
    if (visible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
      }, 3000); // Mostrar por 3 segundos
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [visible, currentTurnPlayerId]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className={`bg-gradient-to-br rounded-2xl p-8 max-w-md w-full text-center animate-pulse ${isYourTurn ? 'from-green-50 to-green-100 border-4 border-green-300' : 'from-blue-50 to-blue-100 border-4 border-blue-300'}`}>
        <div className="transform transition-transform duration-500 hover:scale-105">
          {isYourTurn ? (
            <div className="space-y-4">
              <div className="text-7xl mb-4 animate-bounce">🎯</div>
              <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-800 mb-2">
                ¡Es Tu Turno!
              </h2>
              <div className="inline-block px-4 py-2 bg-green-100 rounded-full">
                <p className="text-lg font-bold text-green-800">{currentPlayerName}</p>
              </div>
              <div className="mt-6 p-4 bg-white/50 rounded-xl border border-green-200">
                <p className="text-green-700 font-medium">
                  ¡Haz clic en una casilla para disparar!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-7xl mb-4 animate-pulse">⏳</div>
              <h2 className="text-3xl font-bold text-blue-700 mb-2">
                Turno de
              </h2>
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full">
                <p className="text-lg font-bold text-blue-800">{opponentName || 'Oponente'}</p>
              </div>
              <div className="mt-6 p-4 bg-white/50 rounded-xl border border-blue-200">
                <p className="text-blue-700">Preparando tu próximo turno...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
