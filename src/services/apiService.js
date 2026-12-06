const BASE_URL = 'https://jsonplaceholder.typicode.com';

const TITULOS_ES = [
  'Introducción a React 19 y componentes funcionales',
  'Cómo consumir APIs REST con Fetch y Async/Await',
  'Buenas prácticas de enrutamiento SPA con React Router',
  'Diseño de interfaces modernas con Bootstrap 5',
  'Manejo de estado local con useState y useEffect',
  'Validación de formularios en aplicaciones web',
  'Arquitectura modular: separando servicios y vistas',
  'Optimización de rendimiento en proyectos con Vite',
  'Despliegue continuo de aplicaciones React en Vercel',
  'Control de errores y estados de carga en peticiones HTTP',
  'Estructuración de carpetas para proyectos escalables',
  'Diferencias entre peticiones GET, POST, PUT y DELETE',
  'Creación de componentes reutilizables en React',
  'Mejoras de accesibilidad y experiencia de usuario (UX)',
  'Uso de parámetros dinámicos en rutas de navegación',
  'Estilos limpios con variables CSS personalizadas',
  'Pruebas funcionales de operaciones CRUD en el navegador',
  'Sincronización de datos entre componentes padres e hijos',
  'Fundamentos de JavaScript moderno (ES6+) para React',
  'Documentación profesional de repositorios en GitHub',
];

const CONTENIDOS_ES = [
  'En esta publicación exploramos cómo estructurar componentes limpios y reutilizables utilizando hooks modernos para mantener un código fácil de escalar y mantener.',
  'Aprende a gestionar peticiones asíncronas hacia servicios externos manejando correctamente las respuestas, los tiempos de espera y los posibles errores de red.',
  'La navegación sin recarga de página mejora notablemente la fluidez de la aplicación, permitiendo cambiar entre vistas mediante rutas dinámicas y enlaces activos.',
  'Combinar utilidades responsivas con estilos personalizados permite construir tarjetas equilibradas, tipografía legible y jerarquía visual clara en cualquier dispositivo.',
  'Comprender el ciclo de renderizado y el uso adecuado de efectos secundarios evita llamadas innecesarias a la API y mantiene sincronizada la interfaz con los datos.',
  'Validar los campos antes de enviar información protege la integridad de los datos y ofrece retroalimentación inmediata y clara al usuario final.',
  'Separar la lógica de acceso a datos en una capa de servicios facilita la reutilización de funciones y hace que las vistas sean mucho más legibles.',
  'Gracias a la compilación instantánea y recarga rápida en caliente, el flujo de desarrollo se vuelve ágil desde la configuración inicial hasta producción.',
  'Configurar correctamente las reglas de reescritura asegura que las rutas internas funcionen sin errores al recargar el navegador en entornos de producción.',
  'Mostrar indicadores visuales mientras se completan las operaciones CRUD brinda confianza al usuario y mejora la percepción de velocidad del sistema.',
];

const localizarPost = (post) => {
  const index = (Number(post.id) - 1) % TITULOS_ES.length;
  const contentIndex = (Number(post.id) - 1) % CONTENIDOS_ES.length;

  // Si el post fue creado o editado por el usuario en la sesión, conserva su texto original
  const esTextoDeApi =
    post.title &&
    /^[a-z\s]+$/i.test(post.title) &&
    (post.title.includes('sunt') ||
      post.title.includes('qui') ||
      post.title.includes('ea ') ||
      post.title.includes('eum') ||
      post.title.includes('nesciunt') ||
      post.title.includes('dolorem') ||
      post.title.includes('magnam') ||
      post.title.includes('optio') ||
      post.title.includes('tempora') ||
      post.title.includes('illum') ||
      post.id <= 100);

  if (!esTextoDeApi) return post;

  return {
    ...post,
    title: TITULOS_ES[index >= 0 ? index : 0],
    body: CONTENIDOS_ES[contentIndex >= 0 ? contentIndex : 0],
  };
};

export const getUsers = async () => {
  const response = await fetch(`${BASE_URL}/users`);
  if (!response.ok) {
    throw new Error('No se pudieron obtener los usuarios.');
  }
  return response.json();
};

export const getUserById = async (userId) => {
  const response = await fetch(`${BASE_URL}/users/${userId}`);
  if (!response.ok) {
    throw new Error('No se encontró la información del usuario.');
  }
  return response.json();
};

export const getPosts = async () => {
  const response = await fetch(`${BASE_URL}/posts`);
  if (!response.ok) {
    throw new Error('No se pudieron obtener las publicaciones.');
  }
  const data = await response.json();
  return data.map(localizarPost);
};

export const getPostsByUser = async (userId) => {
  const response = await fetch(`${BASE_URL}/posts?userId=${userId}`);
  if (!response.ok) {
    throw new Error('No se pudieron obtener las publicaciones del usuario.');
  }
  const data = await response.json();
  return data.map(localizarPost);
};

export const createPost = async (postData) => {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(postData),
  });
  if (!response.ok) {
    throw new Error('Error al crear la publicación.');
  }
  return response.json();
};

export const updatePost = async (id, postData) => {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
    },
    body: JSON.stringify(postData),
  });
  if (!response.ok) {
    throw new Error('Error al actualizar la publicación.');
  }
  return response.json();
};

export const deletePost = async (id) => {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Error al eliminar la publicación.');
  }
  return true;
};