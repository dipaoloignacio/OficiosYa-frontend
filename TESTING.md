# QA Runbook

## 1) Setup

- [ ] Configurar `.env.local`.
- [ ] Definir `NEXT_PUBLIC_API_URL`.
- [ ] Definir `NEXT_PUBLIC_MP_PUBLIC_KEY`.
- [ ] Ejecutar `npm install`.
- [ ] Ejecutar `npm run build`.
- [ ] Ejecutar `npm run start`.

## 2) Auth

### Register

- [ ] Ir a `/register` y crear cuenta valida.
- [ ] Verificar login automatico o redireccion a dashboard.

### Login normal

- [ ] Ir a `/login` con credenciales correctas.
- [ ] Verificar acceso a `/dashboard`.

### Login 2FA

- [ ] Activar 2FA en dashboard.
- [ ] Cerrar sesion y volver a `/login`.
- [ ] Verificar que aparece el paso 2FA.
- [ ] Ingresar codigo valido y confirmar acceso.

### Logout

- [ ] Ejecutar logout.
- [ ] Verificar sesion limpia.
- [ ] Verificar que rutas protegidas redirigen a `/login`.

## 3) Catalogo publico

- [ ] Verificar que `/` carga destacados y categorias.
- [ ] Verificar que `/products` aplica filtros (`search`, `minPrice`, `maxPrice`).
- [ ] Verificar que `/products/{id}` muestra detalle.
- [ ] Verificar que `/categories/{id}` muestra subcategorias y productos.
- [ ] Verificar estados vacios y ausencia de errores visuales.

## 4) Carrito + Checkout

- [ ] Desde detalle producto, usar "Agregar al carrito".
- [ ] En `/cart`, subir y bajar cantidad.
- [ ] En `/cart`, quitar item.
- [ ] En `/checkout`, completar formulario y confirmar.
- [ ] Verificar creacion de orden y redireccion a `initPoint` de MercadoPago.
- [ ] Volver a `/orders/{id}`.
- [ ] Verificar estado de pago visible y refrescando.

## 5) Vendor Dashboard

- [ ] En `/dashboard`, completar onboarding y enviar revision.
- [ ] En `/dashboard/products/new`, crear producto valido.
- [ ] En `/dashboard/products`, cambiar estado (`active/archived`).
- [ ] En `/dashboard/products`, eliminar producto.
- [ ] En `/dashboard/products`, subir imagen.
- [ ] En `/dashboard/products`, marcar imagen primaria.
- [ ] En `/dashboard/orders`, validar listado de ordenes.

## 6) Admin

- [ ] Ingresar con usuario rol `admin`.
- [ ] En `/dashboard/admin`, ver usuarios.
- [ ] En `/dashboard/admin`, buscar usuario por ID.
- [ ] En `/dashboard/admin`, aprobar/rechazar vendor por ID.
- [ ] En `/dashboard/admin`, crear categoria.
- [ ] En `/dashboard/admin`, editar categoria.
- [ ] En `/dashboard/admin`, eliminar categoria.
- [ ] Con usuario no-admin, verificar redireccion fuera de `/dashboard/admin`.

## 7) Seguridad y estabilidad

- [ ] Forzar expiracion de `accessToken`.
- [ ] Ejecutar request autenticada.
- [ ] Verificar refresh automatico (`/auth/refresh`) y retry sin perder sesion.
- [ ] Simular fallo de refresh.
- [ ] Verificar limpieza de sesion y redireccion a login.

## 8) Cierre

- [ ] Confirmar ausencia de errores criticos en consola.
- [ ] Confirmar linter limpio.
- [ ] Confirmar flujos clave completos en mobile.
- [ ] Confirmar flujos clave completos en desktop.
