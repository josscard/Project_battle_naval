const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface PlayerResponse {
  playerId: number;
  name: string;
}

export interface ConfigResponse {
  boardSize: number;
  shipTypes: Array<{
    typeId: number;
    name: string;
    size: number;
    quantity: number;
  }>;
}

export interface GameResponse {
  gameId: number;
  currentPlayerId: number;
  message: string;
}

export interface GameStatusResponse {
  gameId: number;
  status: string;
  currentPlayerId: number;
  winnerId: number | null;
  player1: {
    playerId: number;
    name: string;
    sunkenShips: number;
    totalShips: number;
  };
  player2: {
    playerId: number;
    name: string;
    sunkenShips: number;
    totalShips: number;
  };
}

export interface CoordinateResponse {
  coordinateId: number;
  x: number;
  y: number;
  alreadyShot: boolean;
}

export interface ShotResponse {
  result: string;
  newTurnId: number;
  message: string;
  winnerId?: number; // Optional since it's only present when game is won
}

// Funciones de API
export async function createPlayer(name: string): Promise<PlayerResponse> {
  const response = await fetch(`${API_URL}/player/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error('Error creando jugador');
  return response.json();
}

export async function getConfiguration(): Promise<ConfigResponse> {
  const response = await fetch(`${API_URL}/admin/config`);
  if (!response.ok) throw new Error('Error obteniendo configuración');
  return response.json();
}

export async function startGame(
  player1Id: number,
  player2Id: number
): Promise<GameResponse> {
  const response = await fetch(`${API_URL}/game/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ player1Id, player2Id }),
  });
  if (!response.ok) throw new Error('Error iniciando partida');
  return response.json();
}

export async function getGameStatus(gameId: number): Promise<GameStatusResponse> {
  const response = await fetch(`${API_URL}/game/${gameId}/status`);
  if (!response.ok) throw new Error('Error obteniendo estado');
  return response.json();
}

export async function getCoordinates(
  gameId: number,
  playerId: number
): Promise<CoordinateResponse[]> {
  const response = await fetch(
    `${API_URL}/game/${gameId}/available-board/${playerId}`
  );
  if (!response.ok) throw new Error('Error obteniendo coordenadas');
  const data = await response.json();
  return data.coordinates;
}

export async function fireShot(
  gameId: number,
  playerId: number,
  coordinateId: number
): Promise<ShotResponse> {
  const url = `${API_URL}/game/${gameId}/fire`;
  console.log('Realizando disparo a:', url);
  console.log('Datos:', { playerId, coordinateId });
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerId, coordinateId }),
    });
    
    console.log('Respuesta status:', response.status);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMsg = errorData.detail || `Error ${response.status}: ${response.statusText}`;
      console.error('Error en disparo:', errorMsg);
      throw new Error(errorMsg);
    }
    
    const data = await response.json();
    console.log('Resultado del disparo:', data);
    return data;
  } catch (error: any) {
    console.error('Error en fireShot:', error);
    console.error('API_URL:', API_URL);
    throw error;
  }
}

export async function getOwnBoard(
  gameId: number,
  playerId: number
): Promise<any> {
  const response = await fetch(`${API_URL}/game/${gameId}/board/${playerId}`);
  if (!response.ok) throw new Error('Error obteniendo tablero propio');
  return response.json();
}
