import { useState, useEffect } from 'react';

const PostForm = ({ users, initialData, onSubmit, onCancel, submitting }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setBody(initialData.body || '');
      setUserId(String(initialData.userId || ''));
    } else {
      setTitle('');
      setBody('');
      setUserId(users.length > 0 ? String(users[0].id) : '1');
    }
    setError('');
  }, [initialData, users]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim() || !userId) {
      setError('Todos los campos son obligatorios. No se permiten espacios vacíos.');
      return;
    }

    setError('');
    onSubmit({
      title: title.trim(),
      body: body.trim(),
      userId: Number(userId),
    });

    if (!initialData) {
      setTitle('');
      setBody('');
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-header bg-white border-bottom py-3">
        <h5 className="mb-0 fw-bold text-primary">
          {initialData ? `Editar Publicación #${initialData.id}` : 'Nueva Publicación'}
        </h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-8">
              <label htmlFor="postTitle" className="form-label fw-semibold">
                Título de la publicación
              </label>
              <input
                id="postTitle"
                type="text"
                className="form-control"
                placeholder="Escribe un título descriptivo..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="postUser" className="form-label fw-semibold">
                Autor
              </label>
              <select
                id="postUser"
                className="form-select"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                disabled={submitting}
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="postBody" className="form-label fw-semibold">
                Contenido
              </label>
              <textarea
                id="postBody"
                rows="3"
                className="form-control"
                placeholder="Escribe el contenido de la publicación..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                disabled={submitting}
              ></textarea>
            </div>
          </div>

          <div className="d-flex gap-2 mt-3">
            <button type="submit" className="btn btn-primary px-4" disabled={submitting}>
              {submitting
                ? 'Guardando...'
                : initialData
                ? 'Guardar Cambios'
                : 'Crear Publicación'}
            </button>

            {initialData && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancel}
                disabled={submitting}
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostForm;