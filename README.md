# JSONPlaceholder Studio • React SPA

Aplicación web tipo **Single Page Application (SPA)** desarrollada con **React 19** y **Vite** que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/) para explorar un directorio de usuarios y administrar publicaciones mediante operaciones CRUD completas.

---

## Características principales

- **Navegación fluida sin recarga (SPA):** Implementada con `react-router-dom`, incluyendo rutas estáticas, rutas dinámicas por usuario y redirección automática para rutas no encontradas.
- **Directorio de Usuarios (`/usuarios`):** Consulta y visualización de perfiles con nombre, correo electrónico, empresa y acceso directo a sus artículos.
- **Filtrado dinámico por autor (`/usuarios/:id`):** Vista de detalle que muestra las publicaciones asociadas a un usuario específico.
- **Gestión CRUD de Publicaciones (`/publicaciones`):**
  - **Crear (`POST`):** Formulario con validación que impide el envío de campos vacíos o solo espacios en blanco.
  - **Leer (`GET`):** Listado de publicaciones con capa de localización en español e identificación de autor.
  - **Editar (`PUT`):** Carga de datos en el formulario para modificar el título, contenido o autor de una publicación existente.
  - **Eliminar (`DELETE`):** Eliminación inmediata con confirmación visual en pantalla.
- **Diseño responsivo y moderno:** Estilizado con **Bootstrap 5**, tipografía *Plus Jakarta Sans*, paleta índigo-violeta y barra de navegación con efecto translúcido.

---

## Tecnologías utilizadas

- **React 19** (Hooks: `useState`, `useEffect`)
- **Vite** (Entorno de desarrollo y empaquetado)
- **React Router DOM** (Enrutamiento SPA)
- **Bootstrap 5** + CSS personalizado
- **Fetch API** (`async/await` con manejo de errores y estados de carga)

---

## Estructura del proyecto

```text
jsonplaceholder-app/
├── public/
├── src/
│   ├── components/
│   │   ├── AlertMessage.jsx   # Notificaciones de éxito, error o advertencia
│   │   ├── Loader.jsx         # Indicador visual de carga
│   │   ├── Navbar.jsx         # Barra de navegación superior responsiva
│   │   └── PostForm.jsx       # Formulario reutilizable para crear y editar posts
│   ├── pages/
│   │   ├── Home.jsx           # Vista principal con resumen y accesos rápidos
│   │   ├── Posts.jsx          # Vista CRUD de publicaciones
│   │   ├── UserPosts.jsx      # Publicaciones filtradas por usuario
│   │   └── Users.jsx          # Directorio general de usuarios
│   ├── services/
│   │   └── apiService.js      # Centralización de peticiones HTTP a JSONPlaceholder
│   ├── App.jsx                # Configuración de rutas principales
│   ├── index.css              # Variables y estilos personalizados
│   └── main.jsx               # Punto de entrada e importación de Bootstrap
├── index.html
├── package.json
└── vercel.json                # Reglas de reescritura para despliegue SPA en Vercel