// OWNER: SHARED — Middleware валидации req.body через Zod-схему до вызова контроллера.

// Принимает Zod-схему и возвращает Express-middleware.
// Если данные невалидны — сразу отвечает 400 { message, errors } с ошибками по полям.
// Если всё ок — перезаписывает req.body очищенными данными (trim/lowercase) и передаёт управление дальше (next).
function validate(schema) {
  return (req, res, next) => {
    // safeParse проверяет объект без выброса исключения и возвращает { success, data | error }
    const result = schema.safeParse(req.body || {});

    if (!result.success) {
      // Собираем понятный объект вида { email: 'Invalid email address', password: '...' }
      const errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path.join('.') || '_form';
        if (!errors[field]) {
          errors[field] = issue.message;
        }
      }
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    // Сохраняем уже отвалидированные и приведённые данные (например email в lowercase)
    req.body = result.data;
    next();
  };
}

export default validate;
