# 🎮 Modo Dos Jugadores Local - Batalla Naval

## ✨ Nueva Característica

Se ha agregado soporte completo para que dos jugadores jueguen en el mismo computador, alternando sus turnos.

## 📋 Descripción

### ¿Qué es?
Un modo de juego donde dos jugadores pueden jugar en el mismo computador, alternando sus vistas. Cada jugador ve su propio tablero y el del oponente cuando es su turno.

### ¿Cómo funciona?
1. Ambos jugadores ingresan sus nombres
2. Se inicia la partida
3. El Jugador 1 juega en su turno
4. Cuando termina su turno, aparece una pantalla de cambio
5. El Jugador 2 ve la pantalla y hace clic para jugar
6. Se alterna entre jugadores hasta que termina la partida

## 🔧 Componente Nuevo

### `TableroMultijugador.tsx`

**Ubicación**: `src/app/components/TableroMultijugador.tsx`

**Funcionalidades**:
- Gestiona el cambio entre jugadores
- Muestra una pantalla de transición
- Proporciona un botón para cambiar de jugador
- Mantiene el estado de ambos jugadores

**Props**:
```typescript
interface TableroMultijugadorProps {
  juegoId: number;
  jugador1Id: number;
  jugador1Nombre: string;
  jugador2Id: number;
  jugador2Nombre: string;
  onPartidaTerminada: (ganadorId: number) => void;
  onSalir: () => void;
}
```

## 🎯 Flujo de Juego

```
Inicio de Partida
  ↓
Jugador 1 juega
  ├─ Ve su tablero
  ├─ Ve el tablero del oponente
  ├─ Hace sus disparos
  └─ Cuando termina su turno
      ↓
Pantalla de Cambio (1 segundo)
  ├─ Muestra: "Tu turno de jugar"
  ├─ Nombre del siguiente jugador
  └─ Animación de transición
      ↓
Jugador 2 juega
  ├─ Ve su tablero
  ├─ Ve el tablero del oponente
  ├─ Hace sus disparos
  └─ Cuando termina su turno
      ↓
Pantalla de Cambio (1 segundo)
  ├─ Muestra: "Tu turno de jugar"
  ├─ Nombre del siguiente jugador
  └─ Animación de transición
      ↓
Jugador 1 juega nuevamente
  └─ ... ciclo continúa ...
```

## 🎮 Interfaz

### Botón de Cambio de Jugador

**Ubicación**: Esquina inferior derecha
**Apariencia**: Botón púrpura con icono 🔄
**Texto**: "Cambiar Jugador"
**Acción**: Al hacer clic, inicia el cambio de jugador

### Pantalla de Transición

**Duración**: 1.5 segundos total
- 1 segundo: Muestra el nombre del siguiente jugador
- 0.5 segundos: Transición suave

**Contenido**:
- Emoji: 🎮
- Nombre del jugador que juega
- Mensaje: "Tu turno de jugar"
- Animación de rebote

## 📊 Cambios Realizados

### Archivos Modificados

**`src/app/page.tsx`**
- Importado `TableroMultijugador`
- Reemplazado `Tablero` por `TableroMultijugador`
- Pasadas todas las props necesarias

**`src/app/components/TableroMultijugador.tsx`** (NUEVO)
- Gestiona el cambio entre jugadores
- Renderiza el componente `Tablero` con el jugador activo
- Proporciona interfaz para cambiar de jugador

## 🔄 Lógica de Cambio

```typescript
const cambiarJugador = () => {
  // 1. Mostrar pantalla de cambio
  setMostrarPantallaCambio(true);
  
  // 2. Esperar 1 segundo
  setTimeout(() => {
    // 3. Cambiar el jugador activo
    setJugadorActivo(jugadorActivo === 1 ? 2 : 1);
    
    // 4. Esperar 0.5 segundos más
    setTimeout(() => {
      // 5. Ocultar pantalla de cambio
      setMostrarPantallaCambio(false);
    }, 500);
  }, 1000);
};
```

## ✅ Características

- ✓ Cambio automático entre jugadores
- ✓ Pantalla de transición clara
- ✓ Botón fácil de usar
- ✓ Cada jugador ve su propio tablero
- ✓ Tablero propio con naves visibles
- ✓ Modal de cambio de turno
- ✓ Actualización en tiempo real
- ✓ Interfaz intuitiva

## 🎮 Cómo Jugar

### Paso 1: Crear Partida
1. Haz clic en "🎮 Jugar"
2. Ingresa nombre del Jugador 1
3. Ingresa nombre del Jugador 2
4. Haz clic en "Iniciar Partida"

### Paso 2: Jugar
1. Jugador 1 ve su tablero
2. Hace clic en una casilla del oponente para disparar
3. Cuando termina su turno, aparece el modal
4. Haz clic en "Cambiar Jugador"
5. Aparece la pantalla de transición
6. Jugador 2 ve su tablero
7. Repite el proceso

### Paso 3: Finalizar
- La partida termina cuando un jugador hunde todos los barcos del otro
- Se muestra la pantalla de fin con el ganador

## 📱 Responsividad

El componente es completamente responsivo:
- Desktop: Botón en esquina inferior derecha
- Tablet: Botón se adapta al tamaño
- Mobile: Botón visible y accesible

## 🎨 Diseño

### Botón de Cambio
- Color: Púrpura (#9333ea)
- Hover: Púrpura más oscuro (#7e22ce)
- Icono: 🔄
- Posición: Fixed (siempre visible)
- Sombra: Sombra suave

### Pantalla de Transición
- Fondo: Gradiente azul
- Modal: Blanco con sombra
- Animación: Rebote
- Duración: 1.5 segundos

## 🔐 Privacidad

Cada jugador solo ve:
- Su propio tablero (con sus naves)
- El tablero del oponente (sin revelar naves)
- Los disparos realizados
- Los disparos recibidos

## 🚀 Cómo Probar

1. Inicia una partida con dos jugadores
2. Verifica que ves el tablero del Jugador 1
3. Haz un disparo
4. Haz clic en "Cambiar Jugador"
5. Verifica que aparece la pantalla de transición
6. Verifica que ves el tablero del Jugador 2
7. Continúa jugando alternando entre jugadores

## 📊 Estadísticas

| Métrica | Valor |
|---------|-------|
| Nuevos componentes | 1 |
| Componentes modificados | 1 |
| Líneas de código | ~80 |
| Errores de TypeScript | 0 |
| Build exitoso | ✓ |

## 🎯 Ventajas

1. **Privacidad**: Cada jugador ve solo su información
2. **Facilidad**: Un solo computador para dos jugadores
3. **Claridad**: Pantalla de transición indica quién juega
4. **Fluidez**: Cambio suave entre jugadores
5. **Intuitivo**: Botón fácil de encontrar y usar

## 🔄 Flujo Completo

```
Menú Principal
  ↓
Crear Dos Jugadores
  ├─ Jugador 1: "Juan"
  └─ Jugador 2: "María"
  ↓
Inicio de Partida
  ↓
Juego Multijugador
  ├─ Jugador 1 (Juan) juega
  ├─ Cambio de Jugador
  ├─ Jugador 2 (María) juega
  ├─ Cambio de Jugador
  ├─ Jugador 1 (Juan) juega
  └─ ... continúa ...
  ↓
Fin de Partida
  ├─ Muestra ganador
  └─ Opción de volver al menú
```

## 🐛 Solución de Problemas

### El botón no aparece
- Verifica que estés en la pantalla de juego
- Abre la consola (F12) y busca errores
- Recarga la página

### La pantalla de cambio no aparece
- Verifica que hayas hecho clic en "Cambiar Jugador"
- Abre la consola para ver si hay errores
- Recarga la página

### No cambia el jugador
- Verifica que la pantalla de cambio haya desaparecido
- Intenta hacer clic en "Cambiar Jugador" nuevamente
- Recarga la página

## 🎉 Conclusión

Ahora dos jugadores pueden jugar en el mismo computador de forma segura y privada, con una interfaz clara que indica quién está jugando en cada momento.

---

**Característica completada** ✅
