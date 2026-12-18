# LinkedIn clone

Нусхаи омӯзишии LinkedIn: профил, шабакаи контактҳо, ҷустуҷӯ, вакансияҳо, лента, паёмҳо ва огоҳиҳо. Лоиҳаи дастагии 2 нафар.

| | Технология | Суроға |
|---|---|---|
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, lucide-react | http://localhost:3000 |
| **Backend** | Node.js, Express 5, Zod, JWT + bcrypt, pino | http://localhost:5000/api |
| **Маълумот** | JSON-файлҳо дар `backend/data` (база насб кардан лозим нест) | |

## Чӣ тавр ба кор андохтан

Командаҳо дар PowerShell, Git Bash, macOS ва Linux якхелаанд. Дар `cmd` ба ҷои `cp` нависед `copy`.

### Қадами 1. Барномаҳоро насб кунед
- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org) версияи **20.11 ё навтар** (npm дар дохилаш ҳаст)

Санҷед:
```bash
git --version
node -v
```

### Қадами 2. Лоиҳаро скачать кунед
```bash
git clone https://github.com/m-safarov/exam-LinkedIn.git
cd exam-LinkedIn
```
Бе Git: дар GitHub **Code → Download ZIP**, архивро кушоед ва дар ҳамон папка терминал кушоед.

### Қадами 3. Backend-ро ба кор андозед
Терминали **якум**, дар папкаи лоиҳа:
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
Тайёр, агар дар терминал `API: http://localhost:5000/api` бароред. Ин терминалро **напӯшед**.

Санҷиш: http://localhost:5000/api/health бояд `{"ok":true}` нишон диҳад.

### Қадами 4. Frontend-ро ба кор андозед
Терминали **дуюм** (нав), боз дар папкаи лоиҳа:
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```
Тайёр, агар дар терминал `Ready` бароред. Ин терминалро ҳам **напӯшед**.

### Қадами 5. Сайтро кушоед
Дар http://localhost:3000 бо account-и тестӣ дароед:

| Email | Парол | Ном |
|---|---|---|
| admin@test.com | `12345678` | Admin User |
| madina@test.com | `12345678` | Madina Rahimova |
| firuz@test.com | `12345678` | Firuz Nazarov |
| nigina@test.com | `12345678` | Nigina Saidova |
| dilshod@test.com | `12345678` | Dilshod Umarov |

Account-и худро дар http://localhost:3000/register созед.

### Дафъаи дигар
`npm install` ва `cp` дигар лозим нест. Танҳо дар ду терминал `npm run dev`:
```bash
cd backend
npm run dev
```
```bash
cd frontend
npm run dev
```
Истондан: дар ҳар терминал `Ctrl + C`.

### Версияи навро гирифтан
```bash
git pull
```
Баъд дар `backend` ва дар `frontend` як бор `npm install`.

## Агар кор накунад

| Хато | Ҳал |
|---|---|
| `EADDRINUSE: address already in use :::5000` ё `Port 3000 is in use` | Сервер аллакай кор мекунад. Терминали кӯҳнаро бо `Ctrl + C` пӯшед |
| `Backend is not available` (ё ҳамин матн бо забони интихобшуда) | Backend кор намекунад, қадами 3-ро такрор кунед |
| Login: `secretOrPrivateKey must have a value` | Файли `backend/.env` нест. `cp .env.example .env`, баъд backend-ро аз нав ба кор андозед |
| `Cannot find module ...` | Дар ҳамон папка `npm install` кунед |
| PowerShell: `npm.ps1 cannot be loaded` | Ба ҷои `npm` нависед `npm.cmd` ё дар `cmd` кор кунед |
| npm огоҳии `EBADENGINE` медиҳад | Node.js кӯҳна аст, версияи 20.11 ё навтар гузоред |

## Танзимот (`.env`)

| Файл | Тағйирёбанда | Барои чӣ |
|---|---|---|
| `backend/.env` | `PORT` | порти API, 5000 |
| | `JWT_SECRET` | калиди token, матни дарози тасодуфӣ |
| | `CLIENT_URL` | суроғаи frontend барои CORS |
| | `LOG_LEVEL` | сатҳи log: `info`, `warn`, `error`, `debug` |
| `frontend/.env.local` | `NEXT_PUBLIC_API_URL` | суроғаи API |

Ин ду файл махфӣ ҳастанд ва ба GitHub намераванд. Порти backend-ро иваз кардед → `NEXT_PUBLIC_API_URL`-ро ҳам иваз кунед.

## Командаҳо

| Папка | Команда | Чӣ мекунад |
|---|---|---|
| `backend` | `npm run dev` | сервер, баъди ҳар тағйир худаш аз нав сар мешавад |
| | `npm start` | сервер бе назорати тағйирот |
| `frontend` | `npm run dev` | сайт барои кор |
| | `npm run typecheck` | санҷиши TypeScript |
| | `npm run build` ва `npm start` | версияи тайёр (production) |

## Саҳифаҳо

| Саҳифа | Route | Масъул |
|---|---|---|
| Login, Register | `/login`, `/register` | якҷоя |
| Profile | `/profile/[id]` | Dev 1 |
| Network | `/network` | Dev 1 |
| Search | `/search?q=` | Dev 1 |
| Jobs | `/jobs`, `/jobs/[id]` | Dev 1 |
| Feed | `/feed` | Dev 2 |
| Messaging | `/messages` | Dev 2 |
| Notifications | `/notifications` | Dev 2 |

Ҳамаи саҳифаҳо дар `main` тайёранд. Сайти зинда: https://exam-linkedin.vercel.app

## Бонусҳо

| Бонус | Дар куҷо |
|---|---|
| Debounce: ҷустуҷӯ 1 сония баъди навиштан | Search, Jobs |
| Ҷустуҷӯи постҳо | `/search?q=` |
| Филтри вакансия аз рӯи навъ ва ҷой | `/jobs` |
| Вакансияҳои захирашуда | `/jobs`, `/jobs/[id]` |
| Тасдиқи малака (endorsements) | `/profile/[id]` |
| Обуна (follow) бе контакт | `/profile/[id]` |
| Шумораи паёмҳои нохонда | `/messages` |
| Repost: дар профил, дар «Фаъолият» | `/profile/[id]?tab=reposts` |
| Захираи пост | `/feed?saved=1` |
| Pagination: 5 пост, баъд «Бештар» | `/feed?page=` |
| Темаи торик | менюи профил |
| Skeleton ҳангоми loading, toast баъди амал | ҳамаи саҳифаҳо |
| 3 забон: EN, RU, TJ | Header |

## Сохтор

```text
exam-LinkedIn/
├── backend/
│   ├── data/                  маълумот: users, connections, jobs, applications,
│   │                          posts, comments, messages, notifications,
│   │                          follows, endorsements, savedJobs, bookmarks (.json)
│   └── src/
│       ├── app.js             оғози сервер ва ҳамаи route-ҳо
│       ├── routes/            суроғаҳо
│       ├── controllers/       req → service → res
│       ├── services/          мантиқ ва кор бо data
│       ├── schemas/           санҷиши body бо Zod
│       ├── middleware/        token, validate, хатоҳо, log
│       └── utils/             readData, writeData, createNotification
└── frontend/
    ├── public/                расмҳо, logo, icons
    └── src/
        ├── app/               саҳифаҳо, layout.tsx, loading.tsx
        ├── components/        қисмҳои саҳифаҳо, ui/ (shadcn ва Modal), layout/ (Header)
        ├── server/            Server Actions: ҳамаи дархостҳо ба API
        ├── messages/, i18n/   матнҳо бо 3 забон (next-intl)
        ├── lib/               api.ts (axios, танҳо дар server), utils.ts
        ├── context/, hooks/   user барои client-компонентҳо
        └── types/             типҳои TypeScript
```

Роҳи маълумот:
```text
page.tsx → server/*.server.actions.ts → lib/api.ts → Express route → controller → service → data/*.json
```
- Саҳифаҳо Server Component ҳастанд, маълумотро бо `await` мегиранд.
- Формаҳо: `react-hook-form` (Profile, Jobs, Login, Register), баъд Server Action ва `refresh()`.
- Token дар httpOnly cookie аст, JavaScript-и браузер онро намебинад.

## API

Ҳамаи суроғаҳо, ғайр аз `register`, `login` ва `health`, header-и `Authorization: Bearer <token>` мехоҳанд. Хато ҳамеша чунин аст: `{ "message": "..." }` бо 400, 401, 403 ё 404.

| Қисм | Endpoint |
|---|---|
| Auth | `POST /api/auth/register` · `POST /api/auth/login` · `GET /api/auth/me` |
| Profile | `GET /api/users/:id` · `PUT /api/users/me` · `POST` `PUT` `DELETE /api/users/me/experience(/:expId)` · `POST` `DELETE /api/users/me/education(/:eduId)` · `POST` `DELETE /api/users/me/skills` |
| Одамон | `GET /api/users/search?q=` · `GET /api/users/suggestions` · `POST /api/users/:id/follow` · `POST /api/users/:id/endorsements` |
| Network | `GET /api/connections` · `GET /api/connections/requests` · `POST /api/connections/:userId` · `PUT /api/connections/:id/accept` · `PUT /api/connections/:id/decline` · `DELETE /api/connections/:id` |
| Jobs | `GET /api/jobs?q=&type=&location=` · `GET /api/jobs/:id` · `POST /api/jobs/:id/save` · `POST /api/jobs/:id/apply` |
| Feed | `GET` `POST /api/posts` · `PUT` `DELETE /api/posts/:id` · `POST /api/posts/:id/like` · `POST /api/posts/:id/repost` · `POST /api/posts/:id/bookmark` · `GET` `POST /api/posts/:id/comments` |
| Messaging | `GET /api/conversations` · `GET` `POST /api/conversations/:userId/messages` |
| Notifications | `GET /api/notifications` · `PUT /api/notifications/read-all` |

Ин рӯйхати пурраи лоиҳа аст. Барои Postman: [backend/LinkedIn.postman_collection.json](backend/LinkedIn.postman_collection.json)-ро Import кунед ва аввал Auth → Login-ро иҷро кунед, token худаш захира мешавад. `follow`, `endorsements`, `save`, `like`, `repost` ва `bookmark` бори дуюм амалро бекор мекунанд.

## Барои даста

1. Пеш аз кор `main`-и навро гиред: `git pull origin main`.
2. Танҳо файлҳои худро иваз кунед. Сатри якуми файл соҳибашро мегӯяд: `DEV 1`, `DEV 2` ё `SHARED`. Файли SHARED танҳо бо розигии ҳарду.
3. Файлҳоро бо ном илова кунед, на бо `git add .`:
```bash
git add frontend/src/app/feed frontend/src/components/feed
git commit -m "feat(feed): add post list"
```
4. Pull request ба `main`, шарик месанҷад, баъд **Create a merge commit**.

Ба GitHub намераванд: `.env`, `.env.local`, `node_modules`, `.next`. Account-и шахсии худро аз `backend/data/users.json` commit накунед.
