# Café Tienda - Micro Prototipo de E-commerce

Tienda en línea funcional para restaurante/café construida con Node.js (backend) y Next.js (storefront). Incluye productos de prueba con opciones, variantes y modificadores.

## 🏗️ Arquitectura

```
cafe-tienda/
├── backend/              # API REST en Node.js puro
│   ├── server.js        # Servidor HTTP con endpoints de productos
│   ├── package.json
│   └── Dockerfile
└── storefront/          # Tienda en línea con Next.js
    ├── app/
    │   ├── page.tsx     # Página de inicio
    │   ├── products/    # Listado y detalle de productos
    │   ├── cart/        # Carrito de compras
    │   └── layout.tsx   # Layout principal
    ├── lib/
    │   └── api.ts       # Funciones para llamar la API
    ├── package.json
    └── next.config.js
```

## 📦 Productos de Prueba

El prototipo incluye 5 productos con opciones y modificadores:

### 1. **Café Americano**
- **Opciones:** Tamaño (Pequeño/Mediano/Grande), Temperatura (Caliente/Frío)
- **Modificadores:** Extra Shot, Jarabe de Vainilla, Jarabe de Caramelo
- **Variantes:** 6 combinaciones de tamaño y temperatura

### 2. **Cappuccino**
- **Opciones:** Tamaño (Pequeño/Mediano/Grande), Tipo de Leche (Entera/Descremada/Almendra/Avena)
- **Modificadores:** Extra Shot, Polvo de Chocolate, Canela
- **Variantes:** 6 combinaciones de tamaño y leche

### 3. **Croissant**
- **Opciones:** Tipo (Natural/Chocolate/Almendra)
- **Modificadores:** Mantequilla Extra, Mermelada
- **Variantes:** 3 tipos

### 4. **Sándwich de Jamón y Queso**
- **Opciones:** Tipo de Pan (Blanco/Integral/Centeno), Tostado (Sí/No)
- **Modificadores:** Tocino Extra, Aguacate, Queso Extra, Tomate
- **Variantes:** 4 combinaciones

### 5. **Té Helado**
- **Opciones:** Tamaño (Pequeño/Grande), Sabor (Limón/Durazno/Frutos Rojos)
- **Modificadores:** Miel, Menta
- **Variantes:** 4 combinaciones

## 🚀 Guía de Despliegue

### Requisitos Previos

- **Node.js** 18+ 
- **Git**
- **Cuenta en Vercel** (para desplegar el storefront)
- **Cuenta en Railway o Render** (para desplegar el backend)
- **Cuenta en GitHub** (para conectar repositorio)

### Paso 1: Preparar el Repositorio

1. **Inicializar Git:**
   ```bash
   cd /home/ubuntu/cafe-tienda
   git init
   git add .
   git commit -m "Initial commit: Cafe Tienda prototype"
   ```

2. **Crear repositorio en GitHub:**
   - Ir a https://github.com/new
   - Crear repositorio llamado `cafe-tienda`
   - Copiar el URL del repositorio

3. **Conectar con GitHub:**
   ```bash
   git remote add origin https://github.com/TU_USUARIO/cafe-tienda.git
   git branch -M main
   git push -u origin main
   ```

### Paso 2: Desplegar Backend en Railway

1. **Crear cuenta en Railway:**
   - Ir a https://railway.app
   - Registrarse con GitHub

2. **Crear nuevo proyecto:**
   - Click en "New Project"
   - Seleccionar "Deploy from GitHub repo"
   - Conectar repositorio `cafe-tienda`

3. **Configurar servicio:**
   - Seleccionar carpeta: `backend`
   - Configurar variables de entorno:
     - `PORT=9000`
   - Click en "Deploy"

4. **Obtener URL del backend:**
   - Ir a "Settings" → "Domains"
   - Copiar el dominio público (ej: `https://cafe-tienda-backend.railway.app`)

### Paso 3: Desplegar Storefront en Vercel

1. **Crear cuenta en Vercel:**
   - Ir a https://vercel.com
   - Registrarse con GitHub

2. **Crear nuevo proyecto:**
   - Click en "New Project"
   - Seleccionar repositorio `cafe-tienda`
   - Click en "Import"

3. **Configurar proyecto:**
   - **Framework Preset:** Next.js
   - **Root Directory:** `storefront`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`

4. **Agregar variables de entorno:**
   ```
   NEXT_PUBLIC_BACKEND_URL=https://cafe-tienda-backend.railway.app
   NEXT_PUBLIC_DEFAULT_REGION=mx
   NEXT_PUBLIC_STORE_URL=https://tu-dominio-vercel.vercel.app
   REVALIDATE_SECRET=tu-secret-aleatorio-aqui
   ```

5. **Click en "Deploy"**

### Paso 4: Configurar CORS en Backend

1. **Actualizar variables de entorno en Railway:**
   - Ir a "Settings" → "Variables"
   - Agregar:
     ```
     STORE_CORS=https://tu-dominio-vercel.vercel.app
     ADMIN_CORS=https://tu-dominio-vercel.vercel.app
     ```

2. **Redeploy del backend:**
   - Ir a "Deployments"
   - Click en el último deployment
   - Seleccionar "Redeploy"

### Paso 5: Verificar Despliegue

1. **Probar backend:**
   ```bash
   curl https://tu-backend-railway.app/health
   curl https://tu-backend-railway.app/api/products
   ```

2. **Visitar storefront:**
   - Ir a `https://tu-dominio-vercel.vercel.app`
   - Verificar que se cargan los productos
   - Probar agregar productos al carrito

## 🛠️ Desarrollo Local

### Instalar Dependencias

```bash
# Backend
cd backend
npm install

# Storefront
cd ../storefront
npm install
```

### Ejecutar en Desarrollo

```bash
# Terminal 1 - Backend (puerto 9000)
cd backend
npm run dev

# Terminal 2 - Storefront (puerto 3000)
cd storefront
npm run dev
```

Visitar: http://localhost:3000

## 📋 Checklist de Despliegue

- [ ] Repositorio en GitHub creado y conectado
- [ ] Backend desplegado en Railway con URL pública
- [ ] Storefront desplegado en Vercel
- [ ] Variables de entorno configuradas en ambos servicios
- [ ] CORS configurado correctamente
- [ ] Pruebas de funcionalidad completadas
- [ ] Dominio personalizado configurado (opcional)

## 🔧 Personalización

### Agregar Nuevos Productos

Editar `backend/server.js` en el array `PRODUCTS`:

```javascript
{
  id: "prod_nuevo",
  title: "Nuevo Producto",
  description: "Descripción",
  category: "Bebidas Calientes",
  image: "https://via.placeholder.com/300x300?text=Nuevo",
  options: [
    {
      id: "opt_size",
      title: "Tamaño",
      values: [
        { id: "val_small", value: "Pequeño" },
        { id: "val_large", value: "Grande" },
      ],
    },
  ],
  variants: [
    {
      id: "var_nuevo_small",
      title: "Pequeño",
      sku: "NUEVO-S",
      price: 2.50,
      options: { size: "Pequeño" },
    },
  ],
  modifiers: [
    {
      id: "mod_extra",
      title: "Extra",
      price: 0.50,
    },
  ],
}
```

### Cambiar Estilos

Editar `storefront/app/globals.css` para personalizar colores y diseño.

### Agregar Métodos de Pago

En `storefront/app/cart/page.tsx`, implementar integración con:
- Stripe
- PayPal
- MercadoPago

## 📊 Estructura de Datos

### Producto

```typescript
{
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  options: Option[];
  variants: Variant[];
  modifiers: Modifier[];
}
```

### Opción

```typescript
{
  id: string;
  title: string;
  values: OptionValue[];
}
```

### Variante

```typescript
{
  id: string;
  title: string;
  sku: string;
  price: number;
  options: Record<string, string>;
}
```

### Modificador

```typescript
{
  id: string;
  title: string;
  price: number;
}
```

## 🐛 Troubleshooting

### Error: "Failed to fetch products"

- Verificar que el backend está corriendo
- Verificar CORS en backend
- Verificar URL de `NEXT_PUBLIC_BACKEND_URL`

### Error: "Cannot find module"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Productos no se cargan en Vercel

- Verificar variables de entorno en Vercel
- Verificar que el backend está accesible desde Vercel
- Revisar logs en Vercel

## 📝 Próximos Pasos

1. **Agregar autenticación** de usuarios
2. **Integrar pasarela de pagos** (Stripe, MercadoPago)
3. **Agregar gestión de órdenes**
4. **Implementar panel de administración**
5. **Agregar base de datos** (PostgreSQL)
6. **Implementar búsqueda y filtros**
7. **Agregar reseñas de productos**
8. **Implementar notificaciones por email**

## 📄 Licencia

MIT

## 👨‍💻 Autor

Creado como prototipo de tienda en línea para restaurante/café.
