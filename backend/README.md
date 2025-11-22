# Batalla Naval - Implementación con Árboles Binarios y N-arios

## Descripción

Implementación completa del juego de Batalla Naval en Python con:
- **Árbol Binario de Búsqueda (ABB)** para representar las coordenadas del tablero
- **Árbol N-ario** para distribuir los barcos del jugador
- **API REST** con FastAPI
- **Interfaz gráfica** con PyQt6

## Requisitos

- Python 3.8+
- Dependencias en `requirements.txt`

## Instalación

```bash
pip install -r requirements.txt
```

## Estructura del Proyecto

```
proyecto/
├── app/
│   ├── models/              # Modelos de datos
│   │   ├── nodo_abb.py
│   │   ├── nodo_enario.py
│   │   ├── tipo_barco.py
│   │   ├── barco_posicionado.py
│   │   ├── jugador.py
│   │   └── juego.py
│   ├── trees/               # Implementación de árboles
│   │   ├── arbol_binario.py
│   │   └── arbol_enario.py
│   ├── services/            # Lógica de negocio
│   │   ├── admin_service.py
│   │   ├── juego_service.py
│   │   └── disparos_service.py
│   └── routes/              # Endpoints API
│       ├── admin.py
│       ├── jugador.py
│       └── juego.py
├── gui/                     # Interfaz PyQt6
│   └── main_window.py
├── main.py                  # Punto de entrada FastAPI
└── requirements.txt         # Dependencias
```

## Uso

### 1. Iniciar el servidor FastAPI

```bash
python main.py
```

O alternativamente:

```bash
uvicorn main:app --reload
```

El servidor estará disponible en `http://localhost:8000`

### 2. Iniciar la interfaz gráfica

En otra terminal:

```bash
python gui/main_window.py
```

### 3. Usar la API directamente

Documentación interactiva disponible en:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Endpoints API

### Administrador
- `POST /admin/config` - Actualizar configuración
- `GET /admin/config` - Obtener configuración

### Jugadores
- `POST /jugador/crear` - Crear nuevo jugador
- `GET /jugador/{id}` - Obtener información del jugador

### Partida
- `POST /juego/iniciar` - Iniciar partida
- `GET /juego/{id}/estado` - Obtener estado del juego
- `GET /juego/{id}/tablero/{jugadorId}` - Ver tablero revelado
- `GET /juego/{id}/tablero-disponible/{jugadorId}` - Obtener coordenadas disponibles
- `POST /juego/{id}/disparar` - Realizar disparo

## Reglas del Juego

1. Tablero estándar 10×10 (configurable)
2. Cada jugador recibe una flota específica
3. Los jugadores se turnan para disparar
4. Al acertar, el jugador mantiene el turno
5. Al fallar, el turno pasa al oponente
6. El juego termina cuando todos los barcos de un jugador están hundidos
7. Una casilla tocada no puede ser disparada nuevamente

## Configuración por Defecto

- Tablero: 10×10
- Flota:
  - 2 Portaaviones (5 casillas cada uno)
  - 2 Veleros (3 casillas cada uno)
  - 1 Chalupa (2 casillas)

## Estructuras de Datos

### Árbol Binario de Búsqueda (ABB)
- Cada nodo representa una coordenada del tablero
- ID aleatorio para balanceo
- Propiedades: x, y, ocupado, tocado

### Árbol N-ario
- Cada barco es un árbol N-ario
- Raíz representa el barco principal
- Hijos representan las partes del barco

## Ejemplo de Uso

```python
# Crear jugadores
jugador1 = juegoService.crearJugador("Juan")
jugador2 = juegoService.crearJugador("María")

# Iniciar partida
juego, mensaje = juegoService.iniciarPartida(jugador1.jugadorId, jugador2.jugadorId)

# Realizar disparo
resultado, mensaje = disparosService.realizarDisparo(
    juego.juegoId,
    jugador1.jugadorId,
    coordenadaId
)
```

## Notas Técnicas

- El ABB utiliza IDs aleatorios para mantener balanceo
- Los barcos se distribuyen aleatoriamente en posiciones válidas
- La validación de configuración asegura que la suma de casillas no supere el 70% del tablero
- La lógica de turnos se sincroniza entre jugadores
