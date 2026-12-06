import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserById, getPostsByUser } from '../services/apiService';
import Loader from '../components/Loader';
import AlertMessage from '../components/AlertMessage';

const UserPosts = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserAndPosts = async () => {
      try {
        setLoading(true);
        setError('');
        const [userData, postsData] = await Promise.all([
          getUserById(id),
          getPostsByUser(id),
        ]);
        setUser(userData);
        setPosts(postsData);
      } catch (err) {
        setError(err.message || 'No se pudo cargar el detalle del usuario.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserAndPosts();
  }, [id]);

  return (
    <div className="container py-4">
      <div className="mb-4">
        <Link to="/usuarios" className="btn btn-outline-secondary btn-sm mb-3">
          ← Volver a Usuarios
        </Link>

        {user && (
          <div className="card border-0 shadow-sm bg-white">
            <div className="card-body p-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                <div>
                  <span className="badge bg-primary mb-2">Detalle de Usuario #{user.id}</span>
                  <h2 className="fw-bold mb-1">{user.name}</h2>
                  <p className="text-muted mb-0">
                    {user.email} • <strong>{user.company?.name}</strong>
                  </p>
                </div>
                <div className="text-md-end">
                  <span className="badge bg-primary-subtle text-primary fs-6 px-3 py-2">
                    {posts.length} publicaciones encontradas
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {error && <AlertMessage type="danger" message={error} onClose={() => setError('')} />}

      {loading ? (
        <Loader text="Cargando publicaciones del usuario..." />
      ) : posts.length === 0 ? (
        <div className="card border-0 shadow-sm text-center p-5">
          <h4 className="fw-bold text-muted mb-2">Sin publicaciones disponibles</h4>
          <p className="text-muted mb-4">
            Este usuario aún no tiene publicaciones registradas en el sistema.
          </p>
          <div>
            <Link to="/publicaciones" className="btn btn-primary">
              Ir a Publicaciones
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {posts.map((post) => (
            <div key={post.id} className="col-md-6">
              <div className="card h-100 border-0 shadow-sm card-hover">
                <div className="card-body p-4">
                  <span className="badge bg-secondary-subtle text-secondary mb-2">
                    Publicación #{post.id}
                  </span>
                  <h5 className="card-title fw-bold text-capitalize mb-2">{post.title}</h5>
                  <p className="card-text text-muted mb-0">{post.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserPosts;