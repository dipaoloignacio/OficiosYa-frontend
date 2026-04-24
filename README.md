# Marketplace Frontend - Guia completa (desde cero)

Frontend e-commerce en Next.js 14 (App Router + TypeScript) conectado a backend NestJS.

## 1. Stack y arquitectura

- Next.js 14 + App Router + TypeScript
- Tailwind CSS
- Zustand (auth/cart)
- TanStack Query v5
- React Hook Form + Zod
- Axios con refresh JWT en `src/lib/api/client.ts`
- Middleware de rutas protegidas en `src/middleware.ts`

## 2. Prerrequisitos

- Node.js 20+
- npm 10+
- Backend NestJS corriendo y accesible
- Base de datos del backend con datos semilla (recomendado)
- Cuenta de MercadoPago (para pruebas de checkout)

## 3. Variables de entorno

Crear/editar `marketplace-frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_MP_PUBLIC_KEY=TEST-CHANGE-ME
```

### Importante sobre `NEXT_PUBLIC_API_URL`

Debe incluir el prefijo `/api/v1` porque el cliente axios consume rutas relativas tipo:

- `/auth/login`
- `/products`
- `/orders/checkout`

Con esa baseURL termina en llamadas reales como:

- `http://localhost:3000/api/v1/auth/login`
- `http://localhost:3000/api/v1/products`

## 4. Configuracion minima del backend (NestJS)

Para que frontend y backend se comuniquen bien:

- Habilitar CORS con origen del frontend.
- Permitir credenciales (`credentials: true`) porque el cliente usa `withCredentials: true`.
- Mantener los endpoints listados en este proyecto (`auth`, `users`, `vendors`, `products`, `categories`, `orders`, `payments`, `subscriptions`).

Ejemplo conceptual de CORS en backend:

- `origin`: URL del frontend (ejemplo `http://localhost:3001`)
- `credentials`: `true`
- headers/metodos permitidos segun tu API gateway

## 5. Instalacion y arranque

Desde `marketplace-frontend/`:

```bash
npm install
npm run build
npm run start
```

Si trabajas en desarrollo:

```bash
npm run dev
```

## 6. Como funciona la autenticacion en este frontend

### Login y tokens

- Login pega a `/auth/login`.
- Si backend responde `requires2FA: true`, se muestra paso TOTP y luego llama a `/auth/2fa/login-verify`.
- Si login/2FA son correctos, guarda:
  - `accessToken` y `refreshToken` en Zustand (`auth.store.ts`)
  - cookie `accessToken` (para que `middleware.ts` pueda proteger rutas)

### Refresh automatico

En `src/lib/api/client.ts`:

- Interceptor de request agrega `Authorization: Bearer <accessToken>`.
- Si una respuesta devuelve `401`, intenta refresh en `/auth/refresh`.
- Si refresh funciona, reintenta request original.
- Si refresh falla, limpia sesion.

## 7. Rutas protegidas y rol admin

En `src/middleware.ts`:

- Requiere JWT valido en:
  - `/dashboard/*`
  - `/cart`
  - `/checkout`
  - `/orders/*`
- Para `/dashboard/admin*` valida `role === "admin"` dentro del JWT.

## 8. Conexion por modulo (frontend -> backend)

Cada modulo API vive en `src/lib/api/*.ts` y usa la misma instancia axios:

- `auth.ts` -> `/auth/*`
- `users.ts` -> `/users/*`
- `vendors.ts` -> `/vendors/*`
- `products.ts` -> `/products/*`
- `categories.ts` -> `/categories/*`
- `orders.ts` -> `/orders/*`
- `payments.ts` -> `/payments/*`
- `subscriptions.ts` -> `/subscriptions/*`

Si agregas endpoints nuevos en backend:

1. Agregarlos al modulo correspondiente en `src/lib/api/`.
2. Exponer hooks en `src/hooks/`.
3. Consumir esos hooks en componentes/paginas.

## 9. Testeo completo (manual)

Usa el runbook versionado en:

- `marketplace-frontend/TESTING.md`

Incluye checklist de:

- Setup
- Auth (normal + 2FA)
- Catalogo publico
- Carrito y checkout MercadoPago
- Dashboard vendor
- Admin
- Seguridad (refresh y expiracion)
- Cierre de QA

## 10. Smoke test rapido (10-15 min)

1. Register + login.
2. Ver `/products` y abrir un detalle.
3. Agregar al carrito y editar cantidades.
4. Checkout hasta redireccion de MercadoPago.
5. Volver a `/orders/{id}` y validar estado de pago.
6. Entrar a `/dashboard` (vendor) y `/dashboard/admin` (solo admin).

## 11. Troubleshooting

### 401 constantes en frontend

- Revisar `NEXT_PUBLIC_API_URL`.
- Revisar que backend responda `/auth/refresh`.
- Revisar formato de respuesta de refresh (`{ tokens: { accessToken, refreshToken, expiresIn } }`).

### Redireccion infinita a `/login`

- Verificar cookie `accessToken`.
- Verificar `exp` y `role` del JWT.
- Verificar reloj de sistema.

### Checkout no redirige a MercadoPago

- Verificar `NEXT_PUBLIC_MP_PUBLIC_KEY`.
- Verificar respuesta de `/payments/mercadopago/create-preference` (debe traer `initPoint`).

### Error CORS

- Permitir origen del frontend en NestJS.
- Habilitar `credentials: true` en backend.

## 12. Recomendaciones para primer deploy

- Definir `.env` por entorno (dev/staging/prod).
- Ejecutar `npm run build` en CI.
- Correr checklist de `TESTING.md` antes de promover a prod.
- Monitorear errores de auth, checkout y admin en logs.
