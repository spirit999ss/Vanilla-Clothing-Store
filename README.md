# La Bella y la Bestia

**Tienda de moda responsive desarrollada con JavaScript, HTML5 y CSS3.**

La Bella y la Bestia es un proyecto de ecommerce que ofrece una experiencia de compra de ropa mediante una interfaz dinámica, un catálogo organizado por categorías y funcionalidades de gestión de usuarios, favoritos, carrito y pedidos.

El proyecto utiliza una arquitectura separada en dos módulos principales: un frontend desarrollado con JavaScript Vanilla y un backend construido con Node.js y Express, conectado a Firebase y Cloudinary.

## 🌐 Demo del proyecto

- **Frontend:** https://vanilla-clothing-store-frontend.vercel.app
- **Backend API:** https://vanilla-clothing-store-backend.vercel.app
- **Estado:** Proyecto funcional de portafolio.

## ✨ Características principales

### Catálogo y navegación

- Catálogo de productos para mujer y hombre.
- Navegación por categorías.
- Slider de productos destacados.
- Buscador con filtrado dinámico.
- Carga de productos e imágenes desde Firebase y Cloudinary.

### Compras

- Carrito de compras.
- Lista de productos favoritos.
- Selección de tallas y cantidades.
- Persistencia de información mediante `localStorage`.
- Simulación del proceso de compra y pago.

### Usuarios y pedidos

- Registro e inicio de sesión simulados.
- Perfil de usuario editable.
- Cambio de contraseña simulado.
- Historial y seguimiento visual de pedidos.
- Dashboard de estadísticas de pedidos.
- Generación y descarga de facturas en PDF.

### Interfaz

- Diseño responsive.
- Adaptación a dispositivos móviles, tablets y escritorio.
- Componentes organizados por funcionalidades.
- Renderizado dinámico mediante JavaScript.

## 🛠️ Tecnologías utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript ES Modules
- Swiper
- html2pdf.js

### Backend

- Node.js
- Express
- Firebase Admin SDK
- Firebase Firestore
- Cloudinary SDK
- CORS
- dotenv

## 📁 Estructura del proyecto

```text
Vanilla-Clothing-Store/
│
├── .github/
│
├── back-end/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── matcher/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── docs/
│
├── front-end/
│   ├── js/
│   │   ├── assets.js
│   │   ├── events.js
│   │   ├── main.js
│   │   ├── products.js
│   │   ├── render.js
│   │   ├── selectors.js
│   │   ├── state.js
│   │   ├── storage.js
│   │   └── utils.js
│   │
│   ├── styles/
│   │   ├── auth/
│   │   ├── base/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── utilities/
│   │   └── main.css
│   │
│   └── index.html
│
├── .gitignore
├── package.json
└── README.md
```

## 🖥️ Arquitectura del frontend

El frontend utiliza JavaScript Vanilla con módulos ES6 para separar responsabilidades y mantener organizada la lógica de la aplicación.

### Carpeta `js/`

| Archivo        | Responsabilidad                            |
| -------------- | ------------------------------------------ |
| `assets.js`    | Recursos visuales y textos alternativos.   |
| `events.js`    | Eventos e interacciones del usuario.       |
| `main.js`      | Inicialización de la aplicación.           |
| `products.js`  | Carga y clasificación de productos.        |
| `render.js`    | Renderizado dinámico de elementos del DOM. |
| `selectors.js` | Selectores y referencias a elementos HTML. |
| `state.js`     | Gestión del estado de la aplicación.       |
| `storage.js`   | Persistencia de datos en localStorage.     |
| `utils.js`     | Funciones auxiliares reutilizables.        |

### Carpeta `styles/`

| Carpeta / archivo | Responsabilidad                           |
| ----------------- | ----------------------------------------- |
| `auth/`           | Estilos relacionados con autenticación.   |
| `base/`           | Estilos y configuraciones fundamentales.  |
| `components/`     | Estilos de componentes reutilizables.     |
| `layout/`         | Estructura y distribución de la interfaz. |
| `sections/`       | Estilos de las diferentes secciones.      |
| `utilities/`      | Clases y utilidades CSS.                  |
| `main.css`        | Punto de entrada de los estilos.          |

## ⚙️ Arquitectura del backend

El backend está desarrollado con Node.js y Express, utilizando una estructura modular para separar las responsabilidades de la API.

### Organización de `back-end/src/`

| Carpeta / archivo | Responsabilidad                                         |
| ----------------- | ------------------------------------------------------- |
| `config/`         | Configuración de servicios externos.                    |
| `controllers/`    | Gestión de la lógica de las solicitudes HTTP.           |
| `matcher/`        | Funcionalidades de coincidencia y búsqueda de imágenes. |
| `middleware/`     | Middleware para el procesamiento de solicitudes.        |
| `routes/`         | Definición de las rutas de la API.                      |
| `services/`       | Comunicación con Firebase y Cloudinary.                 |
| `utils/`          | Funciones auxiliares del backend.                       |
| `app.js`          | Configuración de la aplicación Express.                 |
| `server.js`       | Inicialización del servidor.                            |

## 🔌 API REST

| Método | Endpoint                    | Descripción                                             |
| ------ | --------------------------- | ------------------------------------------------------- |
| `GET`  | `/`                         | Comprueba el estado del servidor.                       |
| `GET`  | `/api/products-with-images` | Devuelve productos de Firestore con URLs de Cloudinary. |
| `GET`  | `/api/check-firebase`       | Consulta una muestra de productos de Firestore.         |
| `GET`  | `/api/images`               | Lista imágenes disponibles en Cloudinary.               |
| `GET`  | `/api/image-urls`           | Devuelve URLs de imágenes en formato JSON.              |
| `GET`  | `/api/image-urls-text`      | Devuelve URLs de imágenes como texto plano.             |
| `GET`  | `/api/multiple-candidates`  | Detecta productos con candidatos de imagen duplicados.  |
| `POST` | `/api/migrate-image-urls`   | Ejecuta la migración de URLs de imágenes a Firestore.   |

**Nota:** El endpoint de migración utiliza el modo de simulación por defecto.

## 🚀 Instalación y ejecución

### Requisitos previos

- Node.js 18 o superior.
- npm.
- Navegador moderno.
- Proyecto configurado en Firebase.
- Cuenta de Cloudinary.

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd Vanilla-Clothing-Store
```

### 2. Configurar e iniciar el backend

```bash
cd back-end
npm install
npm start
```

El servidor utiliza el puerto `3000` por defecto, salvo que se configure otro mediante variables de entorno.

### 3. Iniciar el frontend

Desde otra terminal:

```bash
cd front-end
npx serve . -l 5500
```

Abre el navegador en:

```text
http://localhost:5500
```

## 🔐 Variables de entorno

Crea un archivo `.env` dentro de `back-end/`:

```env
PORT=3000
FRONTEND_URL=http://localhost:5500

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

FIREBASE_SERVICE_ACCOUNT=
```

### Configuración de Firebase

`FIREBASE_SERVICE_ACCOUNT` debe contener el JSON completo de la cuenta de servicio utilizada por Firebase Admin SDK.

### Configuración de Cloudinary

Se necesitan las credenciales correspondientes a la cuenta de Cloudinary para gestionar y consultar las imágenes.

**Importante:** No publiques archivos `.env`, claves privadas, certificados ni credenciales de servicios externos en el repositorio.

## 💾 Persistencia de datos

El frontend utiliza `localStorage` para mantener información entre sesiones del navegador.

Entre los datos almacenados se encuentran:

- Productos y favoritos.
- Contenido del carrito.
- Historial de pedidos.
- Estados de pedidos.
- Usuario activo.
- Caché temporal de productos.
- Métodos de pago simulados.

Para reiniciar el estado de la aplicación durante las pruebas, puedes eliminar los datos almacenados desde las herramientas de desarrollo del navegador.

## 📦 Scripts disponibles

### Backend

Desde `back-end/`:

```bash
npm start
npm test
```

- `npm start`: inicia el servidor Express.
- `npm test`: actualmente no dispone de una suite de pruebas automatizadas configurada.

### Documentación

Desde la raíz del proyecto:

```bash
npm run docs:install
npm run docs:start
npm run docs:build
```

Estos comandos permiten instalar dependencias, iniciar y generar la versión estática de la documentación Docusaurus.

## 🔄 Flujo de compra

1. El usuario ingresa a la tienda y explora el catálogo.
2. Selecciona productos, tallas y cantidades.
3. Agrega artículos al carrito o a favoritos.
4. Inicia sesión o crea una cuenta mediante el flujo simulado.
5. Completa el proceso de compra utilizando los métodos de pago de demostración.
6. Consulta sus pedidos y su seguimiento.
7. Accede al dashboard de estadísticas y genera facturas en PDF.

## 🔒 Consideraciones de seguridad

Este proyecto implementa funcionalidades de demostración para representar los principales flujos de un ecommerce.

Los usuarios, contraseñas, tarjetas y pagos incluidos son simulados. No constituyen un sistema de autenticación ni una pasarela de pago real.

Para una implementación en producción sería necesario:

- Incorporar autenticación segura.
- Implementar autorización y control de acceso.
- Gestionar información sensible exclusivamente desde servicios protegidos.
- Integrar una pasarela de pago certificada.
- Validar y sanitizar los datos en el servidor.
- Restringir correctamente las políticas CORS.
- Gestionar credenciales mediante variables de entorno seguras.
- Incorporar mecanismos de protección y validación de solicitudes.

## 🚧 Posibles mejoras

- Implementar Firebase Authentication.
- Migrar la gestión de usuarios y pedidos a una persistencia centralizada.
- Integrar una pasarela de pagos real.
- Incorporar pruebas unitarias y end-to-end.
- Implementar validaciones adicionales en el backend.
- Añadir pipelines de integración y despliegue continuo (CI/CD).
- Incorporar paginación y filtros avanzados.
- Optimizar imágenes y carga diferida.
- Mejorar la gestión global del estado de la aplicación.

## 📚 Documentación técnica

El proyecto dispone de una carpeta `docs/` destinada a la documentación técnica, desarrollada con Docusaurus.

Para iniciar el entorno de documentación:

```bash
npm run docs:install
npm run docs:start
```

Para generar la documentación estática:

```bash
npm run docs:build
```
