# Batalla Naval - Frontend React + Next.js

## Descripción

Interfaz visual moderna para el juego de Batalla Naval, construida con:
- **React** - Librería de UI
- **Next.js** - Framework React con SSR
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos modernos
- **API REST** - Conexión con backend FastAPI

## Requisitos

- Node.js 18+ 
- npm o yarn
- Servidor FastAPI corriendo en `http://localhost:8000`

## Instalación

```bash
# Instalar dependencias
npm install
```

## Ejecución

### Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Modo Producción

```bash
# Compilar
npm run build

# Ejecutar
npm run start
```

## Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx                    # Página principal
│   ├── layout.tsx                  # Layout global
│   ├── globals.css                 # Estilos globales
│   └── components/
│       ├── LoginSection.tsx        # Sección de login
│       ├── OponenteSelector.tsx    # Selección de oponente
│       ├── Tablero.tsx             # Tablero de juego
│       └── FinPartida.tsx          # Pantalla de fin
└── lib/
    └── api.ts                      # Funciones de API
```

## Características

### 1. Login
- Crear nuevo jugador
- Validación de nombre
- Manejo de errores

### 2. Selección de Oponente
- Lista de jugadores disponibles
- Selección visual
- Inicio de partida

### 3. Tablero de Juego
- Tablero 10×10 visual
- Disparos interactivos
- Actualización en tiempo real
- Información de barcos
- Indicador de turno

### 4. Fin de Partida
- Pantalla de victoria/derrota
- Opción de volver al inicio

## Configuración

### Variables de Entorno

Crear archivo `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Conexión con Backend

La aplicación se conecta con la API FastAPI en `http://localhost:8000`.

### Endpoints Utilizados

- `POST /jugador/crear` - Crear jugador
- `POST /juego/iniciar` - Iniciar partida
- `GET /juego/{id}/estado` - Obtener estado
- `GET /juego/{id}/tablero-disponible/{jugadorId}` - Obtener coordenadas
- `POST /juego/{id}/disparar` - Realizar disparo

## Uso

### 1. Asegúrate que el servidor FastAPI esté corriendo

```bash
# En otra terminal
cd ../Batalla_naval
uvicorn main:app --reload
```

### 2. Inicia el servidor de desarrollo

```bash
npm run dev
```

### 3. Abre el navegador

```
http://localhost:3000
```

### 4. Juega

- Crea un jugador
- Selecciona un oponente
- ¡Comienza la batalla!

## Estilos

La aplicación usa **Tailwind CSS** para estilos modernos y responsivos:

- Gradientes azules
- Diseño responsive
- Animaciones suaves
- Colores intuitivos

## Componentes Principales

### LoginSection
- Input de nombre
- Botón de crear jugador
- Manejo de errores
- Instrucciones

### OponenteSelector
- Lista de oponentes
- Selección visual
- Botones de acción

### Tablero
- Tablero 10×10 interactivo
- Información de barcos
- Indicador de turno
- Actualización automática
- Mensajes de resultado

### FinPartida
- Pantalla de victoria/derrota
- Información del ganador
- Botón para volver

## Funciones de API

### crearJugador(nombre)
Crea un nuevo jugador

### iniciarPartida(jugador1Id, jugador2Id)
Inicia una nueva partida

### obtenerEstadoJuego(juegoId)
Obtiene el estado actual del juego

### obtenerCoordenadas(juegoId, jugadorId)
Obtiene las coordenadas disponibles

### realizarDisparo(juegoId, jugadorId, coordenadaId)
Realiza un disparo

## Solución de Problemas

### Error: "No se puede conectar a la API"
- Verifica que el servidor FastAPI esté corriendo
- Comprueba que la URL sea correcta en `.env.local`
- Verifica el firewall

### Error: "Puerto 3000 ya está en uso"
```bash
npm run dev -- -p 3001
```

### Error de TypeScript
```bash
npm run build
```

## Desarrollo

### Agregar un nuevo componente

1. Crear archivo en `src/app/components/`
2. Exportar como componente React
3. Importar en `page.tsx`

### Modificar estilos

Los estilos están en `src/app/globals.css` y usan Tailwind CSS.

## Despliegue

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Otros servidores

```bash
npm run build
npm run start
```

## Documentación

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## Licencia

MIT

## Autor

Batalla Naval - 2025
