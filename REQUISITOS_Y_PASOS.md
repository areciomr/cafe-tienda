# Requisitos y Pasos de Despliegue - Café Tienda

## 📋 Lista de Requisitos

### Requisitos Técnicos

| Requisito | Descripción | Versión Mínima |
| :--- | :--- | :--- |
| Node.js | Runtime de JavaScript para ejecutar el backend | 18.0.0+ |
| npm | Gestor de paquetes | 9.0.0+ |
| Git | Control de versiones | 2.30.0+ |
| Cuenta GitHub | Para alojar el repositorio | N/A |
| Cuenta Railway | Para desplegar el backend | N/A |
| Cuenta Vercel | Para desplegar el storefront | N/A |

### Requisitos de Conocimiento

- Familiaridad básica con Git y GitHub
- Comprensión de variables de entorno
- Conocimiento básico de APIs REST
- Experiencia con Node.js y Next.js (recomendado pero no obligatorio)

---

## 🚀 Pasos de Despliegue

### Paso 1: Preparar el Repositorio Local

**Objetivo:** Configurar Git y subir el código a GitHub.

1. Abre una terminal en la carpeta del proyecto:
   ```bash
   cd cafe-tienda
   ```

2. Inicializa Git:
   ```bash
   git init
   git add .
   git commit -m "Versión inicial: Prototipo de Café Tienda"
   ```

3. Crea un nuevo repositorio en GitHub:
   - Ve a https://github.com/new
   - Nombre del repositorio: `cafe-tienda`
   - Descripción: "Micro prototipo de tienda en línea para restaurante/café"
   - Selecciona "Public" o "Private" según prefieras
   - Haz clic en "Create repository"

4. Conecta tu repositorio local con GitHub:
   ```bash
   git remote add origin https://github.com/TU_USUARIO/cafe-tienda.git
   git branch -M main
   git push -u origin main
   ```

**Verificación:** Visita tu repositorio en GitHub y confirma que todos los archivos están presentes.

---

### Paso 2: Desplegar el Backend en Railway

**Objetivo:** Alojar la API REST en un servidor Node.js persistente.

#### 2.1 Crear Cuenta y Proyecto en Railway

1. Ve a https://railway.app
2. Haz clic en "Start Project"
3. Selecciona "Deploy from GitHub repo"
4. Autoriza a Railway para acceder a tu cuenta de GitHub
5. Selecciona el repositorio `cafe-tienda`

#### 2.2 Configurar el Servicio

1. En la pantalla de configuración:
   - **Service Name:** `cafe-tienda-backend`
   - **Root Directory:** `/backend`
   - **Build Command:** (dejar vacío, usa el predeterminado)
   - **Start Command:** (dejar vacío, usa el predeterminado)

2. En la sección **Variables**, añade:
   - `PORT`: `9000`

3. Haz clic en **Deploy**

#### 2.3 Obtener la URL del Backend

1. Una vez completado el despliegue, ve a la pestaña **Settings**
2. En la sección **Domains**, haz clic en **Generate Domain**
3. Se generará una URL como: `https://cafe-tienda-backend-prod.railway.app`
4. **Guarda esta URL**, la necesitarás en el Paso 3

**Verificación:** Abre en tu navegador `https://tu-url-railway/health` y deberías ver:
```json
{"status":"ok","timestamp":"2026-07-03T23:45:00.000Z"}
```

---

### Paso 3: Desplegar el Storefront en Vercel

**Objetivo:** Alojar la aplicación Next.js en Vercel.

#### 3.1 Crear Proyecto en Vercel

1. Ve a https://vercel.com
2. Haz clic en **Add New...** > **Project**
3. Busca tu repositorio `cafe-tienda`
4. Haz clic en **Import**

#### 3.2 Configurar el Proyecto

En la pantalla de configuración del proyecto:

1. **Framework Preset:** Vercel debería detectar automáticamente `Next.js`
2. **Root Directory:** Haz clic en **Edit** y selecciona `storefront`
3. **Build Command:** `npm run build`
4. **Install Command:** `npm install`

#### 3.3 Configurar Variables de Entorno

Expande la sección **Environment Variables** y añade:

| Variable | Valor |
| :--- | :--- |
| `NEXT_PUBLIC_BACKEND_URL` | `https://tu-url-railway` (sin barra final) |
| `NEXT_PUBLIC_DEFAULT_REGION` | `mx` |
| `NEXT_PUBLIC_STORE_URL` | (Déjalo en blanco por ahora) |
| `REVALIDATE_SECRET` | `tu-secret-aleatorio-aqui` |

5. Haz clic en **Deploy**

#### 3.4 Obtener la URL del Storefront

1. Una vez completado el despliegue, Vercel te mostrará la URL del proyecto
2. Será algo como: `https://cafe-tienda-storefront.vercel.app`
3. **Guarda esta URL**

**Verificación:** Abre la URL en tu navegador y deberías ver la página de inicio con los productos cargados.

---

### Paso 4: Configurar CORS (Comunicación Backend-Frontend)

**Objetivo:** Permitir que el frontend se comunique con el backend.

#### 4.1 Actualizar Variables en Railway

1. Ve a tu panel de Railway
2. Selecciona tu servicio `cafe-tienda-backend`
3. Ve a **Settings** > **Variables**
4. Añade o actualiza:
   - `STORE_CORS`: `https://tu-url-vercel.vercel.app` (sin barra final)

#### 4.2 Redeploy del Backend

1. En Railway, ve a **Deployments**
2. Haz clic en el último deployment
3. Selecciona **Redeploy**
4. Espera a que se complete

#### 4.3 Actualizar Variables en Vercel (Opcional)

Si deseas que el storefront sepa su propia URL:

1. Ve a tu proyecto en Vercel
2. Ve a **Settings** > **Environment Variables**
3. Actualiza `NEXT_PUBLIC_STORE_URL` con tu URL de Vercel
4. Haz clic en **Save**
5. Ve a **Deployments** y haz clic en **Redeploy** en el último deployment

---

## ✅ Checklist de Verificación

Después de completar todos los pasos, verifica lo siguiente:

- [ ] El repositorio está en GitHub con todos los archivos
- [ ] El backend está desplegado en Railway y responde a `/health`
- [ ] El storefront está desplegado en Vercel
- [ ] La página de inicio del storefront carga correctamente
- [ ] Los productos se muestran en la página de inicio
- [ ] Puedes hacer clic en un producto y ver sus detalles
- [ ] Las opciones y modificadores se muestran correctamente
- [ ] Puedes agregar un producto al carrito
- [ ] El carrito calcula los precios correctamente
- [ ] No hay errores de CORS en la consola del navegador

---

## 🔄 Actualizar el Código

Después del despliegue inicial, si deseas hacer cambios:

1. Realiza los cambios en tu código local
2. Haz commit y push a GitHub:
   ```bash
   git add .
   git commit -m "Descripción de los cambios"
   git push origin main
   ```
3. Railway y Vercel desplegarán automáticamente los cambios

---

## 🆘 Solución de Problemas

### Problema: Los productos no cargan

**Causa:** La conexión con el backend no funciona.

**Solución:**
1. Verifica que `NEXT_PUBLIC_BACKEND_URL` en Vercel sea exactamente la URL de Railway
2. Asegúrate de que no haya barra `/` al final
3. Redeploy el storefront en Vercel

### Problema: Error de CORS en la consola

**Causa:** El backend no reconoce al frontend como origen permitido.

**Solución:**
1. Ve a Railway y actualiza `STORE_CORS` con la URL exacta de Vercel
2. Redeploy el backend
3. Espera 2-3 minutos y recarga la página

### Problema: El backend responde 404

**Causa:** La URL de Railway es incorrecta o el servicio no está corriendo.

**Solución:**
1. Verifica en Railway que el servicio esté en estado "Running"
2. Copia la URL correcta desde Railway
3. Prueba accediendo a `https://tu-url/health` en el navegador

### Problema: Build error en Vercel

**Causa:** Falta de dependencias o error de configuración.

**Solución:**
1. Ve a Vercel y revisa los logs del build
2. Verifica que el **Root Directory** sea `storefront`
3. Intenta un redeploy manual

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa los logs en Vercel y Railway
2. Verifica que todas las variables de entorno sean correctas
3. Asegúrate de que el código está actualizado en GitHub
4. Intenta un redeploy manual en ambos servicios

---

## 🎯 Próximos Pasos

Una vez desplegado, puedes:

1. **Personalizar productos:** Edita `backend/server.js` para agregar o modificar productos
2. **Cambiar estilos:** Edita `storefront/app/globals.css` para personalizar el diseño
3. **Agregar autenticación:** Implementa login de usuarios
4. **Integrar pagos:** Conecta Stripe, PayPal o MercadoPago
5. **Agregar base de datos:** Migra de datos en memoria a PostgreSQL

---

## 📚 Recursos Útiles

- [Documentación de Railway](https://docs.railway.app)
- [Documentación de Vercel](https://vercel.com/docs)
- [Documentación de Next.js](https://nextjs.org/docs)
- [Documentación de Node.js](https://nodejs.org/docs)
