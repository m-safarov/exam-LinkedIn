// OWNER: SHARED — HTTP-клиент на axios для Server Actions: базовый URL, Bearer-токен из cookie и единый формат ошибок.
import axios from 'axios';
import { cookies } from 'next/headers';
import { getTranslations } from 'next-intl/server';

export const TOKEN_KEY = 'token';

// Тип ошибки API: обычный Error + HTTP-статус (400, 401, 404, 500 или 0)
export type ApiError = Error & {
  status: number;
};

// Создаёт ошибку API без class — простая функция с message и status
export function createApiError(message: string, status: number): ApiError {
  const err = new Error(message) as ApiError;
  err.status = status;
  return err;
}

const client = axios.create();

// Перед каждым запросом подставляем JWT-токен из cookie
client.interceptors.request.use(async (config) => {
  const backend = process.env.BACKEND_URL;
  config.baseURL = backend
    ? new URL('api/', backend.endsWith('/') ? backend : backend + '/').href
    : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
  const store = await cookies();
  const token = store.get(TOKEN_KEY)?.value;
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});

// Преобразует любую ошибку axios в понятный ApiError с текстом { message } от backend
client.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (!axios.isAxiosError<{ message?: string; errors?: Record<string, string> }>(err)) {
      return Promise.reject(err);
    }
    // Тексты ошибок backend переводим по messages → Errors
    const t = await getTranslations('Errors');
    if (!err.response) {
      return Promise.reject(
        createApiError(t('Backend is not available'), 0),
      );
    }
    // При ошибке валидации показываем текст первого неверного поля
    const { message, errors } = err.response.data;
    const text = Object.values(errors ?? {})[0] ?? message ?? `Request failed (${err.response.status})`;
    return Promise.reject(createApiError(t.has(text) ? t(text) : text, err.response.status));
  },
);

// Тонкие методы для вызова из src/server/*.server.actions.ts
export const api = {
  get: <T>(path: string) => client.get<T>(path).then((res) => res.data),
  post: <T>(path: string, body?: unknown) => client.post<T>(path, body ?? {}).then((res) => res.data),
  put: <T>(path: string, body?: unknown) => client.put<T>(path, body ?? {}).then((res) => res.data),
  delete: <T>(path: string, body?: unknown) => client.delete<T>(path, { data: body }).then((res) => res.data),
};
