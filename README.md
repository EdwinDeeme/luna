# Luna Terapias & Spa

Plataforma web full-stack para centro de bienestar y spa. Reserva de citas online, panel administrativo completo y diseño premium.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** — paleta lunar personalizada
- **Prisma ORM** + PostgreSQL
- **Auth.js v5** (credenciales)
- **React Hook Form** + Zod
- **FullCalendar** (en dashboard admin)
- Server Actions para mutaciones

## Instalación rápida

```bash
# 1. Copiar variables de entorno
cp .env.example .env
# Editar .env con tu DATABASE_URL y AUTH_SECRET

# 2. Instalar dependencias
npm install

# 3. Crear la base de datos y correr migraciones
npm run db:push

# 4. Poblar datos iniciales (servicios, admin, testimonios)
npm run db:seed

# 5. Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Credenciales de admin (seed)

- **Email:** admin@luna.com
- **Contraseña:** luna2024

Panel admin: [http://localhost:3000/admin](http://localhost:3000/admin)

## Variables de entorno (.env)

| Variable | Descripción |
|---|---|
| `DATABASE_URL` | Cadena de conexión PostgreSQL |
| `AUTH_SECRET` | Secreto para Auth.js (`openssl rand -base64 32`) |
| `NEXT_PUBLIC_URL` | URL pública (ej. https://luna.com) |
| `NEXT_PUBLIC_WHATSAPP` | Número WhatsApp sin + (ej. 50688887777) |

## Estructura del proyecto

```
src/
├── app/
│   ├── (public)/          # Landing, servicios, reservar
│   ├── admin/             # Dashboard, citas, servicios, clientes
│   └── api/auth/          # Auth.js route handler
├── components/
│   ├── ui/                # Button, Card, Badge, Input, etc.
│   ├── layout/            # Navbar, Footer
│   └── booking/           # Wizard multi-paso
└── lib/
    ├── actions/           # Server Actions (appointments, services, clients)
    ├── auth.ts            # Configuración Auth.js
    ├── prisma.ts          # Cliente Prisma singleton
    ├── utils.ts           # formatPrice, formatDate, slugify...
    └── validations.ts     # Schemas Zod
prisma/
├── schema.prisma          # Modelos de base de datos
└── seed.ts                # Datos iniciales
```

## Scripts útiles

```bash
npm run db:push      # Sincronizar schema con la DB (dev)
npm run db:migrate   # Crear migración formal
npm run db:seed      # Insertar datos de prueba
npm run db:studio    # Abrir Prisma Studio (GUI de la DB)
npm run build        # Build de producción
```

## Rutas públicas

| Ruta | Descripción |
|---|---|
| `/` | Landing page con hero, servicios, testimonios, FAQ |
| `/servicios` | Catálogo completo de servicios |
| `/reservar` | Wizard de reserva (4 pasos) |

## Panel Admin (`/admin`)

| Ruta | Descripción |
|---|---|
| `/admin` | Dashboard con estadísticas y próximas citas |
| `/admin/citas` | Tabla de citas con filtros y cambio de estado |
| `/admin/servicios` | CRUD completo de servicios y categorías |
| `/admin/clientes` | Listado de clientes con búsqueda |
