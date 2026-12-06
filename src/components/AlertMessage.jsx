const AlertMessage = ({ type = 'info', message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className={`alert alert-${type} alert-dismissible fade show shadow-sm d-flex align-items-center justify-content-between`}
      role="alert"
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Cerrar"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
};

export default AlertMessage;