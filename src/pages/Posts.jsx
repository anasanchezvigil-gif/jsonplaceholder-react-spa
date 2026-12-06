import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  getPosts,
  getUsers,
  createPost,
  updatePost,
  deletePost,
} from '../services/apiService';
import PostForm from '../components/PostForm';
import Loader from '../components/Loader';
import AlertMessage from '../components/AlertMessage';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [alert, setAlert] = useState({ type: '', message: '' });

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [postsData, usersData] = await Promise.all([getPosts(), getUsers()]);
        setPosts(postsData.slice(0, 20));
        setUsers(usersData);
      } catch (err) {
        setAlert({
          type: 'danger',
          message: err.message || 'Error al cargar las publicaciones.',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const getUserName = (userId) => {
    const found = users.find((u) => u.id === Number(userId));
    return found ? found.name : `Usuario #${userId}`;
  };

  const handleCreateOrUpdate = async (formData) => {
    try {
      setSubmitting(true);
      if (editingPost) {
        await updatePost(editingPost.id, { ...formData, id: editingPost.id });
        setPosts((prev) =>
          prev.map((post) =>
            post.id === editingPost.id ? { ...post, ...formData } : post
          )
        );
        setAlert({
          type: 'success',
          message: `Publicación #${editingPost.id} actualizada correctamente.`,
        });
        setEditingPost(null);
      } else {
        const created = await createPost(formData);
        const newPost = {
          ...formData,
          id: created.id || Date.now(),
        };
        setPosts((prev) => [newPost, ...prev]);
        setAlert({
          type: 'success',
          message: 'Nueva publicación creada exitosamente.',
        });
      }
    } catch (err) {
      setAlert({
        type: 'danger',
        message: err.message || 'No se pudo guardar la publicación.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditClick = (post) => {
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      if (editingPost && editingPost.id === id) {
        setEditingPost(null);
      }
      setAlert({
        type: 'warning',
        message: `Publicación #${id} eliminada correctamente.`,
      });
    } catch (err) {
      setAlert({
        type: 'danger',
        message: err.message || 'No se pudo eliminar la publicación.',
      });
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div>
          <h2 className="fw-bold mb-1">Gestión de Publicaciones</h2>
          <p className="text-muted mb-0">
            Crea, edita o elimina publicaciones conectadas a JSONPlaceholder.
          </p>
        </div>
        <span className="badge bg-primary fs-6 px-3 py-2">
          Mostrando {posts.length} publicaciones
        </span>
      </div>

      <AlertMessage
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: '', message: '' })}
      />

      <PostForm
        users={users}
        initialData={editingPost}
        onSubmit={handleCreateOrUpdate}
        onCancel={() => setEditingPost(null)}
        submitting={submitting}
      />

      {loading ? (
        <Loader text="Cargando publicaciones..." />
      ) : posts.length === 0 ? (
        <AlertMessage
          type="info"
          message="No hay publicaciones disponibles en este momento. Crea una nueva usando el formulario superior."
        />
      ) : (
        <div className="row g-4">
          {posts.map((post) => (
            <div key={post.id} className="col-md-6">
              <div className="card h-100 border-0 shadow-sm card-hover">
                <div className="card-body d-flex flex-column p-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-secondary-subtle text-secondary">
                      Post #{post.id}
                    </span>
                    <Link
                      to={`/usuarios/${post.userId}`}
                      className="small text-decoration-none fw-semibold"
                    >
                      {getUserName(post.userId)}
                    </Link>
                  </div>

                  <h5 className="card-title fw-bold text-capitalize mb-2">{post.title}</h5>
                  <p className="card-text text-muted flex-grow-1">{post.body}</p>

                  <div className="d-flex gap-2 pt-3 border-top mt-3">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary px-3"
                      onClick={() => handleEditClick(post)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger px-3"
                      onClick={() => handleDelete(post.id)}
                    >
                      Eliminar
                    </button>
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

export default Posts;