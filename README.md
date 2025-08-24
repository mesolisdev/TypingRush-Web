# TypingRush

Aplicación web de prueba de mecanografía minimalista y personalizable con estética de programación.

## Stack
- **Frontend**: Next.js 14 (App Router) + React + TailwindCSS + TypeScript
- **Backend**: Next.js API Routes (serverless)
- **Auth**: NextAuth.js (JWT) con OAuth (GitHub/Google)
- **Base de datos**: Supabase (PostgreSQL)
- **Hosting**: Vercel

## Funcionalidades
- **Modos de prueba**: 30s, 50 palabras, 100 palabras
- **Palabras técnicas**: Vocabulario del área de programación
- **Feedback en tiempo real**: Aciertos/errores por carácter, caret parpadeante
- **Estadísticas avanzadas**: WPM, raw WPM, accuracy, consistencia
- **Leaderboard**: Tabla de clasificación con Supabase
- **Tema adaptativo**: Oscuro/claro con tipografía monoespaciada
- **Responsive**: Diseño mobile-first

## Setup rápido

```bash
# 1) Clonar y instalar dependencias
git clone <tu-repo>
cd TypingRush
pnpm install

# 2) Variables de entorno (opcional)
cp .env.example .env.local
# Edita .env.local con tus credenciales de Supabase y NextAuth

# 3) Levantar en desarrollo
pnpm dev # http://localhost:3000
```

> También puedes usar `npm` o `yarn`. Ajusta los comandos equivalentes.

### Configuración opcional

**Sin configuración**: El proyecto funciona con almacenamiento local en `localStorage`.

**Con Supabase**: Habilita leaderboard y guardado en la nube.

1. Crea un proyecto en https://supabase.com
2. Copia las credenciales en `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```

3. Ejecuta el SQL para crear la tabla `results`:
   ```sql
   create table if not exists public.results (
     id uuid primary key default gen_random_uuid(),
     user_id text,
     name text,
     wpm numeric not null,
     raw_wpm numeric,
     acc numeric,
     correct int,
     incorrect int,
     consistency numeric,
     mode text,
     created_at timestamptz default now()
   );
   ```

**Con NextAuth**: Habilita autenticación OAuth.

1. Crea apps OAuth en GitHub/Google
2. Añade las variables en `.env.local`:
   ```
   NEXTAUTH_SECRET=...
   GITHUB_ID=...
   GITHUB_SECRET=...
   ```

## Deploy en Vercel

1. Sube el repo a GitHub
2. En Vercel: **New Project** → importa el repo
3. Configura variables de entorno (si usas Supabase/NextAuth)
4. Deploy automático

### Variables de entorno en Vercel
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXTAUTH_SECRET`
- `GITHUB_ID` / `GITHUB_SECRET`

## Cálculo de métricas

- **raw WPM** = (caracteres totales / 5) / (segundos / 60)
- **WPM** = (caracteres correctos / 5) / (segundos / 60)
- **Accuracy** = correctos / (correctos + incorrectos) * 100
- **Consistencia** = 100 - CV%, donde CV es la desviación estándar / media de `raw WPM` por segundo

## Roadmap Sugerido
- Modos adicionales: 15s, 60s, 120s, modo maratón
- Selector de sets de palabras y multilenguaje
- Historial personal con gráficas
- Modo práctica focalizada (repetir palabras con errores)
- Teclados regionales y prueba de símbolos
- Exportar/compartir resultados
- Pruebas unitarias y e2e

## Créditos
Diseño y desarrollo por {mesolisdev}.