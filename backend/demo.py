"""
Script de demostración del juego de Batalla Naval.
Simula una partida completa entre dos jugadores.
"""

import requests
import json
import time

BASE_URL = "http://localhost:8000"


def imprimir_titulo(titulo):
    """Imprime un título formateado."""
    print("\n" + "=" * 60)
    print(f"  {titulo}")
    print("=" * 60)


def obtener_config():
    """Obtiene la configuración actual."""
    respuesta = requests.get(f"{BASE_URL}/admin/config")
    return respuesta.json()


def crear_jugador(nombre):
    """Crea un nuevo jugador."""
    respuesta = requests.post(
        f"{BASE_URL}/jugador/crear",
        json={"nombre": nombre}
    )
    return respuesta.json()


def iniciar_partida(jugador1Id, jugador2Id):
    """Inicia una nueva partida."""
    respuesta = requests.post(
        f"{BASE_URL}/juego/iniciar",
        json={"jugador1Id": jugador1Id, "jugador2Id": jugador2Id}
    )
    return respuesta.json()


def obtener_estado(juegoId):
    """Obtiene el estado del juego."""
    respuesta = requests.get(f"{BASE_URL}/juego/{juegoId}/estado")
    return respuesta.json()


def obtener_coordenadas(juegoId, jugadorId):
    """Obtiene las coordenadas disponibles para disparar."""
    respuesta = requests.get(
        f"{BASE_URL}/juego/{juegoId}/tablero-disponible/{jugadorId}"
    )
    return respuesta.json()["coordenadas"]


def realizar_disparo(juegoId, jugadorId, coordenadaId):
    """Realiza un disparo."""
    respuesta = requests.post(
        f"{BASE_URL}/juego/{juegoId}/disparar",
        json={
            "jugadorId": jugadorId,
            "coordenadaId": coordenadaId
        }
    )
    return respuesta.json()


def demo_completa():
    """Ejecuta una demostración completa del juego."""
    
    imprimir_titulo("DEMOSTRACIÓN - BATALLA NAVAL")
    
    # 1. Obtener configuración
    print("\n1. Obteniendo configuración...")
    config = obtener_config()
    print(f"   Tamaño del tablero: {config['tamañoTablero']}x{config['tamañoTablero']}")
    print(f"   Tipos de barcos: {len(config['tiposBarcos'])}")
    for tipo in config['tiposBarcos']:
        print(f"     - {tipo['nombre']}: {tipo['cantidad']} x {tipo['tamaño']} casillas")
    
    # 2. Crear jugadores
    print("\n2. Creando jugadores...")
    jugador1 = crear_jugador("Capitán Juan")
    jugador2 = crear_jugador("Capitán María")
    print(f"   Jugador 1: {jugador1['nombre']} (ID: {jugador1['jugadorId']})")
    print(f"   Jugador 2: {jugador2['nombre']} (ID: {jugador2['jugadorId']})")
    
    # 3. Iniciar partida
    print("\n3. Iniciando partida...")
    partida = iniciar_partida(jugador1['jugadorId'], jugador2['jugadorId'])
    juegoId = partida['juegoId']
    print(f"   Partida iniciada (ID: {juegoId})")
    print(f"   Turno inicial: Jugador {partida['turnoJugadorId']}")
    
    # 4. Obtener estado inicial
    print("\n4. Estado inicial del juego:")
    estado = obtener_estado(juegoId)
    print(f"   Estado: {estado['estado']}")
    print(f"   Jugador 1: {estado['jugador1']['nombre']}")
    print(f"     - Total barcos: {estado['jugador1']['totalBarcos']}")
    print(f"     - Barcos hundidos: {estado['jugador1']['barcosHundidos']}")
    print(f"   Jugador 2: {estado['jugador2']['nombre']}")
    print(f"     - Total barcos: {estado['jugador2']['totalBarcos']}")
    print(f"     - Barcos hundidos: {estado['jugador2']['barcosHundidos']}")
    
    # 5. Simular disparos
    print("\n5. Simulando disparos...")
    
    disparos_realizados = 0
    turno_actual = jugador1['jugadorId']
    
    for i in range(10):
        # Obtener coordenadas disponibles
        coordenadas = obtener_coordenadas(juegoId, turno_actual)
        
        # Filtrar coordenadas no disparadas
        coordenadas_disponibles = [c for c in coordenadas if not c['yaDisparada']]
        
        if not coordenadas_disponibles:
            print(f"   No hay más coordenadas disponibles para el jugador {turno_actual}")
            break
        
        # Seleccionar una coordenada aleatoria
        import random
        coordenada = random.choice(coordenadas_disponibles)
        
        # Realizar disparo
        resultado = realizar_disparo(juegoId, turno_actual, coordenada['coordenadaId'])
        
        disparos_realizados += 1
        
        # Mostrar resultado
        nombre_jugador = "Juan" if turno_actual == jugador1['jugadorId'] else "María"
        print(f"   Disparo {disparos_realizados}: {nombre_jugador} dispara en ({coordenada['x']}, {coordenada['y']})")
        print(f"     → Resultado: {resultado['mensaje']}")
        
        # Actualizar turno
        turno_actual = resultado['nuevoTurnoId']
        
        # Verificar si el juego terminó
        estado = obtener_estado(juegoId)
        if estado['estado'] == 'finalizado':
            print(f"\n   ¡JUEGO TERMINADO!")
            print(f"   Ganador: Jugador {estado['ganadorId']}")
            break
        
        time.sleep(0.5)
    
    # 6. Estado final
    print("\n6. Estado final del juego:")
    estado = obtener_estado(juegoId)
    print(f"   Estado: {estado['estado']}")
    print(f"   Jugador 1: {estado['jugador1']['nombre']}")
    print(f"     - Barcos hundidos: {estado['jugador1']['barcosHundidos']}/{estado['jugador1']['totalBarcos']}")
    print(f"   Jugador 2: {estado['jugador2']['nombre']}")
    print(f"     - Barcos hundidos: {estado['jugador2']['barcosHundidos']}/{estado['jugador2']['totalBarcos']}")
    
    if estado['ganadorId']:
        nombre_ganador = estado['jugador1']['nombre'] if estado['ganadorId'] == jugador1['jugadorId'] else estado['jugador2']['nombre']
        print(f"\n   🎉 ¡{nombre_ganador} ha ganado la partida!")
    
    print("\n" + "=" * 60)
    print("  Demostración completada")
    print("=" * 60 + "\n")


if __name__ == "__main__":
    try:
        demo_completa()
    except Exception as e:
        print(f"\n❌ Error: {str(e)}")
        print("Asegúrate de que el servidor FastAPI esté corriendo en http://localhost:8000")
