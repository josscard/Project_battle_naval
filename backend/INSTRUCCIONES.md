# Instrucciones de Uso - Batalla Naval

## Requisitos Previos

- Python 3.8 o superior
- pip (gestor de paquetes de Python)

## Instalación

1. **Abrir terminal en la carpeta del proyecto**

2. **Instalar dependencias**
   ```bash
   pip install -r requirements.txt
   ```

## Ejecución

### Opción 1: Servidor API + Interfaz Gráfica

#### Terminal 1 - Iniciar servidor FastAPI
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Verás un mensaje como:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

#### Terminal 2 - Iniciar interfaz PyQt6
```bash
python gui/main_window.py
```

Se abrirá la ventana de la aplicación.

### Opción 2: Demostración Automática

En una terminal (con el servidor corriendo):
```bash
python demo.py
```

Esto simulará una partida completa con disparos automáticos.

### Opción 3: Pruebas de API

En una terminal (con el servidor corriendo):
```bash
python tests/test_api.py
```

Ejecutará todas las pruebas de los endpoints.

## Uso de la Interfaz Gráfica

### Paso 1: Crear Jugador
1. Ingresa tu nombre en el campo "Nombre del jugador"
2. Haz clic en "Crear Jugador"
3. Verás un mensaje de confirmación con tu ID

### Paso 2: Seleccionar Oponente
1. Haz clic en "Actualizar Oponentes" para ver la lista
2. Selecciona un oponente del combo

### Paso 3: Iniciar Partida
1. Haz clic en "Iniciar Partida"
2. Se abrirá la vista del juego

### Paso 4: Jugar
1. Verás un tablero 10x10 del oponente
2. Haz clic en una casilla para disparar
3. El resultado aparecerá en un mensaje
4. El turno cambiará automáticamente

### Paso 5: Salir
1. Haz clic en "Salir" para terminar la partida

## Uso de la API REST

### Documentación Interactiva

Abre en tu navegador:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Ejemplos de Requests

#### 1. Crear un jugador
```bash
curl -X POST http://localhost:8000/jugador/crear \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Juan"}'
```

#### 2. Obtener configuración
```bash
curl http://localhost:8000/admin/config
```

#### 3. Iniciar partida
```bash
curl -X POST http://localhost:8000/juego/iniciar \
  -H "Content-Type: application/json" \
  -d '{"jugador1Id": 1, "jugador2Id": 2}'
```

#### 4. Obtener estado del juego
```bash
curl http://localhost:8000/juego/1/estado
```

#### 5. Obtener coordenadas disponibles
```bash
curl http://localhost:8000/juego/1/tablero-disponible/1
```

#### 6. Realizar disparo
```bash
curl -X POST http://localhost:8000/juego/1/disparar \
  -H "Content-Type: application/json" \
  -d '{"jugadorId": 1, "coordenadaId": 5}'
```

## Configuración Personalizada

### Cambiar tamaño del tablero o tipos de barcos

Usa el endpoint de administrador:

```bash
curl -X POST http://localhost:8000/admin/config \
  -H "Content-Type: application/json" \
  -d '{
    "tamañoTablero": 10,
    "tiposBarcos": [
      {"tipoId": 1, "nombre": "Portaaviones", "tamaño": 5, "cantidad": 2},
      {"tipoId": 2, "nombre": "Velero", "tamaño": 3, "cantidad": 2},
      {"tipoId": 3, "nombre": "Chalupa", "tamaño": 2, "cantidad": 1}
    ]
  }'
```

**Nota**: La suma de casillas no debe superar el 70% del tablero.

## Reglas del Juego

1. **Tablero**: 10×10 casillas (configurable)
2. **Flota por defecto**:
   - 2 Portaaviones (5 casillas cada uno)
   - 2 Veleros (3 casillas cada uno)
   - 1 Chalupa (2 casillas)

3. **Mecánica**:
   - Los jugadores se turnan para disparar
   - Al acertar, el jugador mantiene el turno
   - Al fallar, el turno pasa al oponente
   - Una casilla tocada no puede ser disparada nuevamente
   - El juego termina cuando todos los barcos de un jugador están hundidos

## Solución de Problemas

### El servidor no inicia
- Verifica que el puerto 8000 esté disponible
- Intenta con otro puerto: `uvicorn main:app --port 8001`

### La interfaz gráfica no abre
- Verifica que PyQt6 esté instalado: `pip install pyqt6`
- En Linux, puede necesitar dependencias adicionales

### No puedo conectarme a la API
- Asegúrate de que el servidor esté corriendo
- Verifica la URL: http://localhost:8000
- Comprueba el firewall

### Los barcos no aparecen en el tablero
- Esto es normal, los barcos están ocultos
- Solo verás las casillas que has disparado

## Archivos Principales

- `main.py`: Aplicación FastAPI principal
- `gui/main_window.py`: Interfaz PyQt6
- `app/models/`: Modelos de datos
- `app/trees/`: Implementación de árboles
- `app/services/`: Lógica de negocio
- `app/routes/`: Endpoints API
- `tests/test_api.py`: Pruebas de API
- `demo.py`: Demostración automática

## Documentación Adicional

- `README.md`: Descripción general del proyecto
- `PROGRESO.md`: Detalles de implementación
- Este archivo: Instrucciones de uso

## Soporte

Para más información sobre la implementación, consulta:
- Documentación en `/docs` (Swagger UI)
- Código fuente comentado en las carpetas `app/`
- Archivo `README.md` para detalles técnicos
