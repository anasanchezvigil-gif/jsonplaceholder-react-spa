import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../services/apiService';
import Loader from '../components/Loader';
import AlertMessage from '../components/AlertMessage';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message || 'Ocurrió un error al cargar los usuarios.');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-1">Directorio de Usuarios</h2>
          <p className="text-muted mb-0">
            Selecciona un usuario para consultar sus publicaciones filtradas.
          </p>
        </div>
        <span className="badge bg-primary fs-6 px-3 py-2">
          Total: {users.length} usuarios
        </span>
      </div>

      {error && <AlertMessage type="danger" message={error} onClose={() => setError('')} />}

      {loading ? (
        <Loader text="Cargando usuarios desde JSONPlaceholder..." />
      ) : users.length === 0 ? (
        <AlertMessage type="warning" message="No hay usuarios disponibles para mostrar." />
      ) : (
        <div className="row g-4">
          {users.map((user) => (
            <div key={user.id} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm card-hover">
                <div className="card-body d-flex flex-column p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="badge bg-primary-subtle text-primary fw-semibold">
                      Usuario #{user.id}
                    </span>
                    <small className="text-muted">@{user.username}</small>
                  </div>

                  <h5 className="card-title fw-bold mb-2">{user.name}</h5>

                  <p className="card-text text-muted small mb-1">
                    <strong>Correo:</strong> {user.email}
                  </p>
                  <p className="card-text text-muted small mb-4">
                    <strong>Empresa:</strong> {user.company?.name || 'Sin empresa'}
                  </p>

                  <div className="mt-auto">
                    <Link
                      to={`/usuarios/${user.id}`}
                      className="btn btn-primary w-100 fw-semibold"
                    >
                      Ver publicaciones del usuario
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Users;