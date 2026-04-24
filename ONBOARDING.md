# Onboarding por roles

Guia rapida para que el equipo pueda levantar, conectar, validar y desplegar el marketplace sin friccion.

## 1) Backend (NestJS)

### Objetivo

Dejar la API lista para ser consumida por el frontend.

### Checklist

- [ ] API levantada y accesible.
- [ ] Versionado bajo `/api/v1`.
- [ ] CORS habilitado para el origen del frontend.
- [ ] `credentials: true` habilitado.
- [ ] Endpoints de auth funcionando (`/auth/login`, `/auth/refresh`, `/auth/me`, 2FA).
- [ ] Endpoints de e-commerce funcionando (`products`, `categories`, `orders`, `payments`).
- [ ] Endpoints vendor/admin funcionando (`vendors`, `users`, `subscriptions`).

### Contrato esperado por frontend

- Login/refresh deben devolver tokens bajo estructura:
  - `tokens.accessToken`
  - `tokens.refreshToken`
  - `tokens.expiresIn`
- `accessToken` debe contener claims `exp` y `role` para middleware.

## 2) Frontend (Next.js)

### Objetivo

Levantar la app y conectarla a backend sin errores de auth/CORS.

### Configuracion

En `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXT_PUBLIC_MP_PUBLIC_KEY=TEST-CHANGE-ME
```

### Arranque

```bash
npm install
npm run build
npm run start
```

Para desarrollo:

```bash
npm run dev
```

### Puntos tecnicos clave

- Cliente HTTP central: `src/lib/api/client.ts`
  - agrega Bearer token
  - hace refresh automatico en 401
- Guard de rutas: `src/middleware.ts`
  - protege `/dashboard`, `/cart`, `/checkout`, `/orders/*`
  - exige `role=admin` en `/dashboard/admin`

## 3) QA

### Objetivo

Validar que flujos criticos funcionan de punta a punta.

### Fuente oficial de pruebas

Ejecutar checklist completo de:

- `TESTING.md`

### Smoke test minimo (antes de merge/release)

- [ ] Register/Login
- [ ] Flujo 2FA
- [ ] Listado y detalle de productos
- [ ] Carrito (add/update/remove)
- [ ] Checkout + redireccion MercadoPago
- [ ] Estado de pago en `/orders/{id}`
- [ ] Dashboard vendor basico
- [ ] Admin panel basico

## 4) DevOps / Release

### Objetivo

Asegurar build reproducible y despliegue estable por entorno.

### Checklist

- [ ] Variables por entorno definidas (dev/staging/prod).
- [ ] Build exitoso en CI (`npm run build`).
- [ ] Verificacion post-deploy de rutas criticas.
- [ ] Monitoreo de errores auth/checkout en logs.
- [ ] Plan de rollback definido.

### Verificaciones post-deploy recomendadas

- [ ] `/login` y `/register` responden.
- [ ] `/products` carga datos.
- [ ] una compra de prueba llega a redireccion de MercadoPago.
- [ ] `/dashboard/admin` bloqueado para no-admin.

## 5) Escalamiento rapido por incidentes

### Si falla auth (401 recurrente)

1. Validar `NEXT_PUBLIC_API_URL`.
2. Validar endpoint `/auth/refresh`.
3. Validar estructura de respuesta de tokens.
4. Validar expiracion/token clock skew.

### Si falla checkout

1. Validar `NEXT_PUBLIC_MP_PUBLIC_KEY`.
2. Validar `/payments/mercadopago/create-preference`.
3. Verificar que `initPoint` no llegue vacio.

### Si falla acceso admin

1. Validar claim `role` dentro del JWT.
2. Validar middleware en `src/middleware.ts`.
3. Validar que usuario realmente tenga rol admin en backend.
