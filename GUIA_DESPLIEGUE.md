# Guía de Despliegue: Micro Prototipo de Tienda para Restaurante/Café

Esta guía detalla los pasos necesarios para desplegar el prototipo funcional de tienda en línea. Debido a la arquitectura de la aplicación, el despliegue se divide en dos partes: el backend (Node.js) y el storefront (Next.js en Vercel).

## Arquitectura del Prototipo

El prototipo consta de dos componentes principales:
1. **Backend (API REST):** Un servidor Node.js ligero que expone los productos, opciones, variantes y modificadores.
2. **Storefront (Frontend):** Una aplicación Next.js que consume la API y proporciona la interfaz de usuario, incluyendo catálogo, detalle de producto y carrito de compras.

---

## Fase 1: Preparación del Repositorio

Para desplegar ambos componentes, primero debes subir el código a un repositorio de GitHub.

1. **Inicializar Git localmente:**
   ```bash
   cd cafe-tienda
   git init
   git add .
   git commit -m "Versión inicial: Prototipo de Café Tienda"
   ```

2. **Crear repositorio en GitHub:**
   - Inicia sesión en [GitHub](https://github.com).
   - Crea un nuevo repositorio llamado `cafe-tienda`.
   - Copia la URL del repositorio.

3. **Subir el código:**
   ```bash
   git remote add origin https://github.com/TU_USUARIO/cafe-tienda.git
   git branch -M main
   git push -u origin main
   ```

---

## Fase 2: Despliegue del Backend

Vercel está optimizado para aplicaciones frontend y funciones serverless, pero no es ideal para servidores Node.js persistentes. Por ello, recomendamos desplegar el backend en un servicio como Railway o Render.

### Opción Recomendada: Railway

1. Crea una cuenta en [Railway](https://railway.app) e inicia sesión con GitHub.
2. Haz clic en **"New Project"** y selecciona **"Deploy from GitHub repo"**.
3. Selecciona tu repositorio `cafe-tienda`.
4. En la configuración del servicio, establece el **Root Directory** como `/backend`.
5. En la sección de **Variables**, añade:
   - `PORT`: `9000`
6. Haz clic en **Deploy**.
7. Una vez desplegado, ve a la pestaña **Settings** > **Domains** y genera un dominio público.
8. **Guarda esta URL**, la necesitarás para configurar el frontend (ej. `https://cafe-tienda-backend.railway.app`).

---

## Fase 3: Despliegue del Storefront en Vercel

Vercel es la plataforma ideal para desplegar aplicaciones Next.js.

### Pasos para Desplegar

1. Inicia sesión en [Vercel](https://vercel.com) con tu cuenta de GitHub.
2. Desde el panel de control, haz clic en **"Add New..."** y selecciona **"Project"**.
3. Busca tu repositorio `cafe-tienda` y haz clic en **"Import"**.

### Configuración del Proyecto en Vercel

En la pantalla de configuración, ajusta los siguientes parámetros:

1. **Framework Preset:** Vercel debería detectar automáticamente `Next.js`.
2. **Root Directory:** Haz clic en "Edit" y selecciona la carpeta `storefront`.
3. **Environment Variables:** Expande esta sección y añade las siguientes variables:

| Nombre de la Variable | Valor | Descripción |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_BACKEND_URL` | `https://tu-url-de-railway.app` | La URL que obtuviste en la Fase 2 |
| `NEXT_PUBLIC_DEFAULT_REGION` | `mx` | Código de región por defecto |
| `NEXT_PUBLIC_STORE_URL` | (Déjalo en blanco por ahora) | Se configurará después del primer despliegue |

4. Haz clic en **"Deploy"**.
5. Espera a que Vercel construya y despliegue la aplicación (tomará un par de minutos).
6. Una vez completado, Vercel te asignará un dominio (ej. `https://cafe-tienda-storefront.vercel.app`). **Guarda esta URL**.

---

## Fase 4: Configuración Final (CORS)

Para que el frontend pueda comunicarse correctamente con el backend, debes configurar las políticas CORS.

1. Vuelve a tu panel de control en Railway (o el servicio donde alojaste el backend).
2. Ve a la configuración de variables de entorno de tu servicio backend.
3. Añade la URL de tu frontend en Vercel:
   - `STORE_CORS`: `https://tu-url-de-vercel.vercel.app`
4. Reinicia el despliegue del backend para aplicar los cambios.

---

## Verificación del Despliegue

Para asegurarte de que todo funciona correctamente:

1. Visita la URL proporcionada por Vercel.
2. Verifica que la página de inicio carga correctamente.
3. Navega a la sección de productos y asegúrate de que el catálogo se muestra (esto confirma que la conexión con el backend funciona).
4. Selecciona un producto, prueba las opciones y modificadores, y añádelo al carrito.
5. Ve al carrito y verifica que los cálculos de precios son correctos.

## Solución de Problemas Comunes

- **Los productos no cargan (Error 500 o Network Error):** Verifica que la variable `NEXT_PUBLIC_BACKEND_URL` en Vercel sea exactamente la URL de tu backend, sin barra `/` al final.
- **Error de CORS en la consola del navegador:** Asegúrate de haber completado la Fase 4 y que la URL en `STORE_CORS` coincida exactamente con la de Vercel.
- **Cambios no reflejados:** Si actualizas el código en GitHub, Vercel (y Railway) desplegarán automáticamente la nueva versión. Asegúrate de hacer commit y push de tus cambios.
