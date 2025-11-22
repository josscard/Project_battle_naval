'use client';

import { useState } from 'react';
import MainMenu from './components/MainMenu';
import CreateTwoPlayers from './components/CreateTwoPlayers';
import MultiplayerBoard from './components/MultiplayerBoard';
import GameOver from './components/GameOver';
import AdminPanel from './components/AdminPanel';

type Screen = 'menu' | 'two-players' | 'game' | 'end' | 'admin';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [player1Id, setPlayer1Id] = useState<number | null>(null);
  const [player1Name, setPlayer1Name] = useState('');
  const [player2Id, setPlayer2Id] = useState<number | null>(null);
  const [player2Name, setPlayer2Name] = useState('');
  const [gameId, setGameId] = useState<number | null>(null);
  const [winnerId, setWinnerId] = useState<number | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<number | null>(null);

  const handleGameStarted = (
    p1Id: number,
    p1Name: string,
    p2Id: number,
    p2Name: string,
    gId: number
  ) => {
    setPlayer1Id(p1Id);
    setPlayer1Name(p1Name);
    setPlayer2Id(p2Id);
    setPlayer2Name(p2Name);
    setGameId(gId);
    setCurrentPlayer(p1Id);
    setScreen('game');
  };

  const handleGameEnded = (wId: number) => {
    setWinnerId(wId);
    setScreen('end');
  };

  const handleGoBack = () => {
    setPlayer1Id(null);
    setPlayer1Name('');
    setPlayer2Id(null);
    setPlayer2Name('');
    setGameId(null);
    setWinnerId(null);
    setCurrentPlayer(null);
    setScreen('menu');
  };

  return (
    <main>
      {screen === 'menu' && (
        <MainMenu
          onPlay={() => setScreen('two-players')}
          onAdmin={() => setScreen('admin')}
        />
      )}

      {screen === 'two-players' && (
        <CreateTwoPlayers
          onGameStarted={handleGameStarted}
          onGoBack={handleGoBack}
        />
      )}

      {screen === 'game' && player1Id && player2Id && gameId && (
        <MultiplayerBoard
          gameId={gameId}
          player1Id={player1Id}
          player1Name={player1Name}
          player2Id={player2Id}
          player2Name={player2Name}
          onGameEnded={handleGameEnded}
          onExit={handleGoBack}
        />
      )}

      {screen === 'end' && player1Id && winnerId !== null && (
        <GameOver
          winnerId={winnerId}
          player1Id={player1Id}
          player1Name={player1Name}
          player2Id={player2Id}
          player2Name={player2Name}
          onGoBack={handleGoBack}
        />
      )}

      {screen === 'admin' && <AdminPanel onGoBack={handleGoBack} />}
    </main>
  );
}
