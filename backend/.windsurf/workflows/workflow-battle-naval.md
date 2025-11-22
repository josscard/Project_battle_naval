---
description: 
auto_execution_mode: 1
---

# Prompt para Windsurf - Implementación Batalla Naval con Árboles Binarios y N-arios

## Objetivo General
Implementar un sistema completo de Batalla Naval en Python con FastAPI que utilice:
- **Árbol Binario de Búsqueda (ABB)** para representar las coordenadas del tablero
- **Árbol N-ario** para distribuir los barcos del jugador
- **Gestión de turnos** sincronizada entre jugadores
- **API REST** con endpoints para todas las operaciones

---

## 1. Requisitos Funcionales del Juego

### 1.1 Reglas del Juego
- Tablero estándar 10×10 (configurable por administrador)
- Cada jugador recibe una flota específica definida por el administrador (ej: 2 portaaviones de 5 casillas, 2 veleros de 3 casillas, 1 chalupa de 2 casillas)
- Los jugadores se turnan para disparar
- Un jugador solo puede disparar cuando es su turno
- Al acertar, el jugador mantiene el turno y puede disparar nuevamente
- Al fallar, el turno pasa al oponente
- El juego termina cuando todos los barcos de un jugador están hundidos
- Una casilla tocada no puede ser disparada nuevamente

### 1.2 Restricciones
- **Tamaño de barcos**: La suma total de casillas ocupadas por todos los barcos NO debe superar el 70% del tablero
- **Validación**: Si la suma excede el 70%, rechazar la configuración y pedir ajuste

### 1.3 Distribución de Barcos
- El administrador define tipos de barco con cantidad (ej: tipo "Portaaviones" cantidad 2, tamaño 5)
- Cada jugador recibe exactamente la cantidad y tipos definidos
- Los barcos se distribuyen aleatoriamente en posiciones válidas

---

## 2. Estructuras de Datos

### 2.1 Nodo ABB (Coordenada)
```
- id: int (aleatorio, define posición en ABB)
- x: int (coordenada X del tablero)
- y: int (coordenada Y del tablero)
- ocupado: bool (¿hay barco aquí?)
- tocado: bool (¿ya fue disparado aquí?)
- left: Nodo ABB (subárbol izquierdo)
- right: Nodo ABB (subárbol derecho)
```

### 2.2 Nodo Árbol N-ario (Parte de Barco)
```
- id: int (identificador de la parte del barco)
- coordenada_id: int (ID de la coordenada en el ABB)
- tocado: bool (¿esta parte fue impactada?)
- hijos: List[NodoEnario] (partes del barco conectadas)
```

### 2.3 TipoBarco
```
- id: int (identificador único)
- nombre: str (ej: "Portaaviones")
- tamaño: int (casillas que ocupa)
- cantidad: int (cuántos barcos de este tipo)
```

### 2.4 BarcoPosicionado
```
- id: int (identificador único del barco en la partida)
- tipo_barco: TipoBarco (referencia al tipo)
- raiz_enaria: NodoEnario (raíz del árbol N-ario que representa el barco)
- coordenadas_ids: List[int] (IDs de las coordenadas ocupadas en el ABB)
- hundido: bool (¿está destruido?)
```

### 2.5 Jugador
```
- id: int (identificador único)
- nombre: str
- tablero_abb: ABB (árbol binario de búsqueda del tablero)
- barcos: List[BarcoPosicionado] (flota del jugador)
- disparos_realizados: List[int] (IDs de casillas donde disparó)
- casillas_tocadas: List[int] (IDs de casillas tocadas por el oponente)
```

### 2.6 Juego
```
- id: int (identificador de la partida)
- jugador1: Jugador
- jugador2: Jugador
- tipos_barcos: List[TipoBarco] (configuración de flota)
- tamaño_tablero: int (NxN)
- turno_jugador_id: int (ID del jugador que debe jugar)
- estado: str (enum: "esperando_inicio", "en_progreso", "finalizado")
- ganador_id: int (ID del ganador, null si en progreso)
```

---

## 3. Arquitectura y Componentes

### 3.1 Estructura de Carpetas
```
proyecto/
├── app/
│   ├── __init__.py
│   ├── main.py (FastAPI app)
│   ├── models/
│   │   ├── __init__.py
│   │   ├── nodo_abb.py (clase para nodos ABB)
│   │   ├── nodo_enario.py (clase para nodos N-arios)
│   │   ├── tipo_barco.py
│   │   ├── barco_posicionado.py
│   │   ├── jugador.py
│   │   └── juego.py
│   ├── trees/
│   │   ├── __init__.py
│   │   ├── arbol_binario.py (ABB con búsqueda, inserción)
│   │   └── arbol_enario.py (N-ario para barcos)
│   ├── services/
│   │   ├── __init__.py
│   │   ├── juego_service.py (lógica del juego)
│   │   ├── admin_service.py (gestión de administrador)
│   │   └── disparos_service.py (lógica de disparos)
│   └── routes/
│       ├── __init__.py
│       ├── admin.py
│       ├── juego.py
│       └── jugador.py
└── requirements.txt
```

### 3.2 Componentes Clave
- **ABB**: Búsqueda O(log n), inserción O(log n), balanceo mediante IDs aleatorios
- **Árbol N-ario**: Cada barco es un árbol donde la raíz conecta a sus partes (nodos)
- **Servicios**: Lógica de turnos, disparos, validaciones, inicialización
- **Rutas API**: Endpoints para admin, jugadores y acciones del juego

---

## 4. Endpoints API (FastAPI)

### 4.1 Administrador
- `POST /admin/config` - Crear/actualizar configuración (tamaño tablero, tipos de barcos)
  - Body: `{ "tamaño_tablero": 10, "tipos_barcos": [...] }`
  - Validar que suma de casillas ≤ 70% del tablero
  
- `GET /admin/config` - Obtener configuración actual

### 4.2 Jugadores
- `POST /jugador/crear` - Registrar un jugador
  - Body: `{ "nombre": "string" }`
  - Response: `{ "id": int, "nombre": string }`

- `GET /jugador/{id}` - Obtener info del jugador (no exponer tablero completo)

### 4.3 Partida
- `POST /juego/iniciar` - Iniciar partida (recibe jugador1_id, jugador2_id)
  - Generar tablero ABB para ambos
  - Distribuir barcos aleatoriamente en árboles N-arios
  - Establecer jugador1 como turno inicial
  - Response: `{ "juego_id": int, "turno_jugador_id": int }`

- `GET /juego/{juego_id}/estado` - Obtener estado actual
  - Response: estado del juego, quién tiene turno, barcos hundidos

- `GET /juego/{juego_id}/tablero/{jugador_id}` - Ver el tablero revelado (casillas tocadas del oponente)
  - Solo devuelve: casillas dispuestas, resultado de disparos

### 4.4 Disparos y Turnos
- `POST /juego/{juego_id}/disparar` - Realizar disparo
  - Body: `{ "jugador_id": int, "coordenada_id": int }`
  - Validar: es el turno del jugador
  - Buscar en ABB del oponente
  - Devolver: "golpe", "fallo", "ya tocada"
  - Si golpe: mantener turno, marcar tocada, verificar barco hundido
  - Si fallo: pasar turno
  - Response: `{ "resultado": "golpe|fallo|error", "mensaje": string, "nuevo_turno_id": int }`

- `GET /juego/{juego_id}/tablero-disponible/{jugador_id}` - Obtener lista de coordenadas para disparar
  - Devolver todas las coordenadas del ABB con posición (x, y) pero sin revelar ocupación
  - Marcar cuáles ya fueron disparadas

---

## 5. Lógica Específica

### 5.1 Generación del Tablero (ABB)
1. Para cada coordenada (x, y) del tablero:
   - Generar ID aleatorio (0 a 1,000,000) para balanceo
   - Crear nodo con datos (x, y, ocupado=False, tocado=False)
   - Insertar en ABB según ID

### 5.2 Distribución de Barcos (Árbol N-ario)
1. Para cada tipo de barco con su cantidad:
   - Crear árbol N-ario con raíz = barco principal
   - Buscar posiciones válidas (consecutivas horizontales o verticales)
   - Crear nodos N-arios para cada casilla del barco
   - Conectar nodos hijos a la raíz
   - Marcar casillas como ocupadas en ABB
   - Guardar coordenada_ids en BarcoPosicionado

### 5.3 Lógica de Disparos
```
SI jugador != turno_actual:
  RETORNAR error "No es tu turno"

coordenada = BUSCAR en ABB del oponente por ID
SI coordenada no existe:
  RETORNAR error "Coordenada no válida"

SI coordenada.tocado == True:
  RETORNAR error "Ya disparaste aquí"

MARCAR coordenada.tocado = True
REGISTRAR disparo en disparos_realizados del atacante
REGISTRAR en casillas_tocadas del defensor

SI coordenada.ocupado == True:
  RETORNAR "golpe"
  MARCAR nodo en árbol N-ario como tocado
  BUSCAR barco que contiene esta coordenada
  SI todas las partes del árbol N-ario están tocadas:
    MARCAR barco como hundido
  SI todos los barcos están hundidos:
    RETORNAR fin de juego, atacante gana
  MANTENER turno = jugador actual
SINO:
  RETORNAR "fallo"
  CAMBIAR turno al otro jugador
```

### 5.4 Validación de Configuración
```
tamaño_tablero = N
porcentaje_máximo = 70%
casillas_máximas = (N * N) * 0.70

suma_barcos = SUMAR (tipo.tamaño * tipo.cantidad) para cada tipo

SI suma_barcos > casillas_máximas:
  RETORNAR error "Configuración inválida: barcos superan el 70%"
```

---

## 6. Implementación Técnica

### 6.1 Lenguaje y Framework
- **Python 3.9+**
- **FastAPI** para API REST
- **Pydantic** para validación de datos
- **Uvicorn** para servidor

### 6.2 Consideraciones de Código
- Usar clases para cada estructura (no diccionarios)
- Validar entrada en todos los endpoints
- Manejar excepciones con mensajes claros
- Usar enums para estados ("en_progreso", "finalizado", etc.)
- Guardar estado en memoria (sin base de datos)

### 6.3 Pruebas Sugeridas
- Verificar balanceo del ABB con IDs aleatorios
- Validar que los disparos funcionan correctamente
- Probar cambio de turnos
- Verificar detección de barcos hundidos
- Validar restricción del 70%

---

## 7. Flujo Completo Ejemplo

1. Admin configura: tablero 10×10, 2 portaaviones (5), 2 veleros (3), 1 chalupa (2)
   - Total: 2×5 + 2×3 + 1×2 = 16 casillas (16% del tablero = válido)

2. Crear 2 jugadores: "Juan" y "María"

3. Iniciar juego: ambos reciben su tablero ABB + barcos en árboles N-arios distribuidos aleatoriamente

4. Turno Juan: dispara a coordenada (5, 3)
   - Busca en ABB de María
   - Si hay barco: golpe, mantiene turno
   - Si no hay: fallo, turno a María

5. Turno María: dispara a (7, 2)
   - Resultado...

6. Continúa hasta que todos los barcos de un jugador estén hundidos

---

## 8. Reglas de Desarrollo (MVC + FastAPI)

### 8.1 Scaffolding Inicial
Al iniciar el proyecto, generar estructura base:
```
proyecto/
├── app/
│   ├── __init__.py
│   ├── controllers/
│   │   ├── __init__.py
│   │   ├── admin_controller.py
│   │   ├── juego_controller.py
│   │   └── jugador_controller.py
│   ├── models/
│   │   ├── __init__.py
│   │   ├── nodo_abb.py
│   │   ├── nodo_enario.py
│   │   ├── tipo_barco.py
│   │   ├── barco_posicionado.py
│   │   ├── jugador.py
│   │   └── juego.py
│   ├── views/
│   │   ├── __init__.py
│   │   ├── admin_routes.py
│   │   ├── juego_routes.py
│   │   └── jugador_routes.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── juego_service.py
│   │   ├── admin_service.py
│   │   ├── disparos_service.py
│   │   ├── arbol_binario_service.py
│   │   └── arbol_enario_service.py
│   └── utils/
│       ├── __init__.py
│       └── validadores.py
├── tests/
│   ├── __init__.py
│   ├── test_abb.py
│   ├── test_arbol_enario.py
│   └── test_disparos.py
├── main.py
├── requirements.txt
└── README.md
```

### 8.2 Patrón MVC
La arquitectura debe cumplir estrictamente:

**Models (`app/models/`)**
- Definen clases y entidades con atributos privados (`_atributo`)
- Implementan encapsulación con getters/setters
- Usan herencia cuando hay jerarquía clara (ej: BaseNodo)
- Incluyen métodos de validación básica

**Controllers (`app/controllers/`)**
- Manejan la lógica de negocio
- Coordinan entre modelos y servicios
- Reciben solicitudes de las vistas
- Orquestan flujos complejos del juego

**Views (`app/views/` - API REST)**
- Endpoints FastAPI que responden a HTTP
- Delegan lógica a controllers
- Manejan serialización/deserialización con Pydantic
- Documentan cada endpoint

**Services (`app/services/`)**
- Lógica reutilizable (búsquedas en ABB, disparos, validaciones)
- Cálculos complejos de árboles
- Utilidades compartidas entre controllers
- Sin dependencias directas de FastAPI o PyQt

**GUI (`gui/` - PyQt6)**
- Ventanas modulares en `gui/ventanas/`
- Componentes reutilizables en `gui/componentes/`
- Comparten modelos y servicios con la API
- Se comunican con la API mediante peticiones HTTP

### 8.3 Convenciones de Lenguaje
- ✅ **Variables y métodos**: camelCase (ej: `obtenerCoordenada`, `buscarBarco`)
- ✅ **Clases**: PascalCase (ej: `NodoABB`, `BarcoPosicionado`, `JuegoController`)
- ✅ **Archivos**: lowercase con underscores (ej: `nodo_abb.py`, `juego_controller.py`)
- ✅ **Código en inglés** a menos que sea UI de usuario
- ✅ Evitar lambdas, usar funciones normales
- ✅ Nivel intermedio (4º semestre): código legible, comentado, sin técnicas avanzadas
- ❌ No usar: async co