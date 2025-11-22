import requests
import json

BASE_URL = "http://localhost:8000"


def test_obtener_config():
    """Prueba obtener la configuración."""
    print("\n=== Prueba: Obtener Configuración ===")
    respuesta = requests.get(f"{BASE_URL}/admin/config")
    print(f"Status: {respuesta.status_code}")
    print(f"Respuesta: {json.dumps(respuesta.json(), indent=2)}")
    return respuesta.status_code == 200


def test_crear_jugadores():
    """Prueba crear jugadores."""
    print("\n=== Prueba: Crear Jugadores ===")
    
    respuesta1 = requests.post(
        f"{BASE_URL}/jugador/crear",
        json={"nombre": "Juan"}
    )
    print(f"Jugador 1 - Status: {respuesta1.status_code}")
    print(f"Respuesta: {json.dumps(respuesta1.json(), indent=2)}")
    
    respuesta2 = requests.post(
        f"{BASE_URL}/jugador/crear",
        json={"nombre": "María"}
    )
    print(f"Jugador 2 - Status: {respuesta2.status_code}")
    print(f"Respuesta: {json.dumps(respuesta2.json(), indent=2)}")
    
    return respuesta1.status_code == 200 and respuesta2.status_code == 200


def test_iniciar_partida():
    """Prueba iniciar una partida."""
    print("\n=== Prueba: Iniciar Partida ===")
    
    respuesta = requests.post(
        f"{BASE_URL}/juego/iniciar",
        json={"jugador1Id": 1, "jugador2Id": 2}
    )
    print(f"Status: {respuesta.status_code}")
    print(f"Respuesta: {json.dumps(respuesta.json(), indent=2)}")
    
    return respuesta.status_code == 200


def test_obtener_estado():
    """Prueba obtener el estado del juego."""
    print("\n=== Prueba: Obtener Estado del Juego ===")
    
    respuesta = requests.get(f"{BASE_URL}/juego/1/estado")
    print(f"Status: {respuesta.status_code}")
    print(f"Respuesta: {json.dumps(respuesta.json(), indent=2)}")
    
    return respuesta.status_code == 200


def test_obtener_tablero_disponible():
    """Prueba obtener el tablero disponible."""
    print("\n=== Prueba: Obtener Tablero Disponible ===")
    
    respuesta = requests.get(f"{BASE_URL}/juego/1/tablero-disponible/1")
    print(f"Status: {respuesta.status_code}")
    datos = respuesta.json()
    print(f"Total de coordenadas: {len(datos['coordenadas'])}")
    print(f"Primeras 3 coordenadas: {json.dumps(datos['coordenadas'][:3], indent=2)}")
    
    return respuesta.status_code == 200


def test_realizar_disparo():
    """Prueba realizar un disparo."""
    print("\n=== Prueba: Realizar Disparo ===")
    
    # Obtener una coordenada válida
    respuesta = requests.get(f"{BASE_URL}/juego/1/tablero-disponible/1")
    coordenadas = respuesta.json()["coordenadas"]
    coordenada = coordenadas[0]
    
    respuesta = requests.post(
        f"{BASE_URL}/juego/1/disparar",
        json={
            "jugadorId": 1,
            "coordenadaId": coordenada["coordenadaId"]
        }
    )
    print(f"Status: {respuesta.status_code}")
    print(f"Respuesta: {json.dumps(respuesta.json(), indent=2)}")
    
    return respuesta.status_code == 200


def main():
    """Ejecuta todas las pruebas."""
    print("=" * 50)
    print("PRUEBAS DE API - BATALLA NAVAL")
    print("=" * 50)
    
    pruebas = [
        ("Obtener Configuración", test_obtener_config),
        ("Crear Jugadores", test_crear_jugadores),
        ("Iniciar Partida", test_iniciar_partida),
        ("Obtener Estado", test_obtener_estado),
        ("Obtener Tablero Disponible", test_obtener_tablero_disponible),
        ("Realizar Disparo", test_realizar_disparo),
    ]
    
    resultados = []
    for nombre, prueba in pruebas:
        try:
            resultado = prueba()
            resultados.append((nombre, resultado))
        except Exception as e:
            print(f"ERROR: {str(e)}")
            resultados.append((nombre, False))
    
    print("\n" + "=" * 50)
    print("RESUMEN DE PRUEBAS")
    print("=" * 50)
    
    for nombre, resultado in resultados:
        estado = "✓ PASÓ" if resultado else "✗ FALLÓ"
        print(f"{nombre}: {estado}")
    
    total = len(resultados)
    pasadas = sum(1 for _, r in resultados if r)
    print(f"\nTotal: {pasadas}/{total} pruebas pasadas")


if __name__ == "__main__":
    main()
