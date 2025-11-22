# 🚀 Inicio Rápido - Batalla Naval Web

## Requisitos Previos

- Node.js 18+ instalado
- Servidor FastAPI corriendo en `http://localhost:8000`

## Pasos para Ejecutar

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Iniciar Servidor de Desarrollo

```bash
npm run dev
```

### 3. Abrir en el Navegador

```
http://localhost:3000
```

## ¡Listo!

Ahora puedes:
1. ✓ Crear un jugador
2. ✓ Seleccionar un oponente
3. ✓ Jugar Batalla Naval

## Estructura del Proyecto

```
batalla-naval-web/
├── src/
│   ├── app/
│   │   ├── page.tsx                # Página principal
│   │   ├── layout.tsx              # Layout
│   │   └── components/             # Componentes
│   └── lib/
│       └── api.ts                  # Funciones de API
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Comandos Útiles

```bash
# Desarrollo
npm run dev

# Compilar
npm run build

# Producción
npm run start

# Linting
npm run lint
```

## Conexión con Backend

La aplicación se conecta automáticamente con:
- **URL**: `http://localhost:8000`
- **Configuración**: `.env.local`

## Características

- ✅ Interfaz moderna con Tailwind CSS
- ✅ Componentes React reutilizables
- ✅ TypeScript para seguridad de tipos
- ✅ Actualización en tiempo real
- ✅ Diseño responsivo
- ✅ Manejo de errores

## Solución de Problemas

| Problema | Solución |
|----------|----------|
| Puerto 3000 ocupado | `npm run dev -- -p 3001` |
| No conecta a API | Verifica que FastAPI esté corriendo |
| Error de compilación | `npm run build` |

## Próximos Pasos

1. Personaliza los colores en `tailwind.config.ts`
2. Agrega más componentes en `src/app/components/`
3. Mejora los estilos en `src/app/globals.css`
4. Despliega en Vercel o tu servidor

## Documentación

- [Next.js](https://nextjs.org/docs)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

---

**¡Disfruta jugando Batalla Naval!** ⚓
