import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container py-5">
      <div className="hero-banner p-4 p-md-5 shadow-sm mb-5">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <span className="badge bg-light text-primary fw-semibold mb-3 px-3 py-2">
              React + Vite + React Router
            </span>
            <h1 className="display-5 fw-bold mb-3">
              Gestión de Usuarios y Publicaciones
            </h1>
            <p className="lead mb-4 opacity-90">
              Aplicación Single Page Application (SPA) conectada a la API pública{' '}
              <strong>JSONPlaceholder</strong>. Explora el directorio de usuarios, filtra sus
              artículos y administra publicaciones con operaciones CRUD completas.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/usuarios" className="btn btn-light btn-lg text-primary fw-semibold px-4">
                Ver Usuarios
              </Link>
              <Link to="/publicaciones" className="btn btn-outline-light btn-lg px-4">
                Ver Publicaciones
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm card-hover">
            <div className="card-body p-4">
              <h5 className="fw-bold text-primary mb-2">Directorio de Usuarios</h5>
              <p className="text-muted mb-3">
                Consulta los perfiles registrados en JSONPlaceholder con su correo electrónico y
                empresa asociada.
              </p>
              <Link to="/usuarios" className="btn btn-sm btn-outline-primary">
                Ir a Usuarios →
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm card-hover">
            <div className="card-body p-4">
              <h5 className="fw-bold text-primary mb-2">Publicaciones (CRUD)</h5>
              <p className="text-muted mb-3">
                Crea nuevas publicaciones, edita las existentes o elimínalas con validación de
                formularios en tiempo real.
              </p>
              <Link to="/publicaciones" className="btn btn-sm btn-outline-primary">
                Ir a Publicaciones →
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 border-0 shadow-sm card-hover">
            <div className="card-body p-4">
              <h5 className="fw-bold text-primary mb-2">Detalle por Usuario</h5>
              <p className="text-muted mb-3">
                Filtra las publicaciones pertenecientes a cada autor desde su tarjeta de perfil con
                rutas dinámicas.
              </p>
              <Link to="/usuarios/1" className="btn btn-sm btn-outline-primary">
                Ver ejemplo (Usuario #1) →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;