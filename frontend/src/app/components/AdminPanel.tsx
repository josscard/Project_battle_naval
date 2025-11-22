'use client';

import { useState, useEffect } from 'react';
import { getConfiguration } from '@/lib/api';

interface AdminPanelProps {
  onGoBack: () => void;
}

interface ShipType {
  typeId: number;
  name: string;
  size: number;
  quantity: number;
}

export default function AdminPanel({ onGoBack }: AdminPanelProps) {
  const [config, setConfig] = useState<any>(null);
  const [boardSize, setBoardSize] = useState(10);
  const [shipTypes, setShipTypes] = useState<ShipType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadConfiguration();
  }, []);

  const loadConfiguration = async () => {
    try {
      setLoading(true);
      const data = await getConfiguration();
      setConfig(data);
      setBoardSize(data.boardSize);
      setShipTypes(data.shipTypes);
    } catch (err) {
      setError('Error cargando configuración');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateConfiguration = async () => {
    try {
      setError('');
      setSuccess('');

      // Validar que sea un cuadrado perfecto
      const squareRoot = Math.sqrt(boardSize);
      if (!Number.isInteger(squareRoot)) {
        setError(`El tamaño del tablero debe ser un cuadrado perfecto (4, 9, 16, 25, etc.). ${boardSize} no es válido.`);
        return;
      }

      const response = await fetch('http://localhost:8000/admin/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          boardSize,
          shipTypes,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Error actualizando configuración');
      }

      const data = await response.json();
      setSuccess(data.message || 'Configuración actualizada correctamente');
      loadConfiguration();
      setSuccess(''); // Recargar configuración después de actualizar
      setTimeout(() => {
        loadConfiguration();
        setSuccess('');
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Error actualizando configuración');
    }
  };

  const handleChangeShipType = (index: number, field: string, value: any) => {
    const newShips = [...shipTypes];
    newShips[index] = {
      ...newShips[index],
      [field]: value,
    };
    setShipTypes(newShips);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 flex items-center justify-center">
        <div className="text-white text-xl">Cargando configuración...</div>
      </div>
    );
  }

  const totalBoard = boardSize;
  const maxLimit = Math.floor(totalBoard * 0.7);
  const totalSquares = shipTypes.reduce((sum: number, type: ShipType) => sum + type.size * type.quantity, 0);
  const percentageUsed = ((totalSquares / totalBoard) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-purple-900">⚙️ Panel de Administrador</h1>
            <button
              onClick={onGoBack}
              className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg"
            >
              Volver
            </button>
          </div>
        </div>

        {/* Mensajes */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
            {success}
          </div>
        )}

        {/* Configuración del Tablero */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">Tamaño del Tablero</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lado del Tablero (N)
              </label>
              <input
                type="number"
                value={Math.sqrt(boardSize)}
                onChange={(e) => {
                  const n = parseInt(e.target.value) || 2;
                  setBoardSize(n * n);
                }}
                min="2"
                max="10"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-xs text-gray-500 mt-1">Ingresa un número (2-10)</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dimensión (NxN)
              </label>
              <input
                type="text"
                value={`${Math.sqrt(boardSize)}x${Math.sqrt(boardSize)}`}
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Total de Casillas
              </label>
              <input
                type="text"
                value={totalBoard}
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* Tipos de Barcos */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">Tipos de Barcos</h2>
          <div className="space-y-4">
            {shipTypes.map((ship: ShipType, index: number) => (
              <div key={ship.typeId} className="border border-gray-200 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre
                    </label>
                    <input
                      type="text"
                      value={ship.name}
                      onChange={(e) => handleChangeShipType(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tamaño (casillas)
                    </label>
                    <input
                      type="number"
                      value={ship.size}
                      onChange={(e) => handleChangeShipType(index, 'size', parseInt(e.target.value) || 1)}
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cantidad
                    </label>
                    <input
                      type="number"
                      value={ship.quantity}
                      onChange={(e) => handleChangeShipType(index, 'quantity', parseInt(e.target.value) || 1)}
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Total
                    </label>
                    <input
                      type="text"
                      value={ship.size * ship.quantity}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resumen */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">Resumen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Total de Casillas Usadas</p>
              <p className="text-2xl font-bold text-blue-900">{totalSquares}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Límite Máximo (70%)</p>
              <p className="text-2xl font-bold text-purple-900">{maxLimit}</p>
            </div>
            <div className={`p-4 rounded-lg ${totalSquares <= maxLimit ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="text-sm text-gray-600">Porcentaje Usado</p>
              <p className={`text-2xl font-bold ${totalSquares <= maxLimit ? 'text-green-900' : 'text-red-900'}`}>
                {percentageUsed}%
              </p>
            </div>
          </div>

          {totalSquares > maxLimit && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              ⚠️ La configuración excede el límite permitido. Reduce el tamaño o cantidad de barcos.
            </div>
          )}
        </div>

        {/* Botón de Guardar */}
        <div className="flex gap-2">
          <button
            onClick={handleUpdateConfiguration}
            disabled={totalSquares > maxLimit}
            className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 px-4 rounded-lg transition"
          >
            💾 Guardar Configuración
          </button>
          <button
            onClick={loadConfiguration}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition"
          >
            🔄 Recargar
          </button>
        </div>
      </div>
    </div>
  );
}
