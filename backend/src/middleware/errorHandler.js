// SHARED 🔒 — ҳар хато → { message } бо status-и дуруст.
// Дар controller: const err = new Error('Post not found'); err.status = 404; throw err;
// (Express 5 хатоҳои async-ро худаш ба ин ҷо мефиристад.)
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (status === 500) req.log.error({ err }, 'Unhandled error');
  res.status(status).json({ message: err.message || 'Server error' });
}

export default errorHandler;
