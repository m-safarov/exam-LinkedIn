// SHARED 🔒 — JWT-ро аз "Authorization: Bearer <token>" месанҷад.
// Баъд аз он дар controller: req.user.id
import jwt from 'jsonwebtoken';

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: Number(payload.id) };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

export default authMiddleware;
