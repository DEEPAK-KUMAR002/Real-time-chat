# Realtime Chat Application

Repository: [DEEPAK-KUMAR002/Real-time-chat](https://github.com/DEEPAK-KUMAR002/Real-time-chat)

## Deployment Links

- Frontend live URL: add your Vercel URL after deployment.
- Backend API URL: add your Render URL after deployment.
- Deploy frontend on Vercel: [Vercel import link](https://vercel.com/new/clone?repository-url=https://github.com/DEEPAK-KUMAR002/Real-time-chat&project-name=real-time-chat-frontend&root-directory=frontend)
- Deploy backend on Render: [Render new web service](https://dashboard.render.com/web/new)

Production-shaped MERN realtime chat app with React, Tailwind, Express, MongoDB, JWT authentication, bcrypt password hashing, and Socket.io.

## Folder Structure

```txt
backend/
  .env.example
  package.json
  src/
    app.js
    server.js
    config/db.js
    controllers/
      authController.js
      conversationController.js
      messageController.js
      userController.js
    middleware/
      authMiddleware.js
      errorMiddleware.js
      uploadMiddleware.js
    models/
      Conversation.js
      Message.js
      User.js
    routes/
      authRoutes.js
      conversationRoutes.js
      messageRoutes.js
      userRoutes.js
    socket/index.js
    utils/
      asyncHandler.js
      avatar.js
      generateToken.js
frontend/
  .env.example
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
  public/
  src/
    App.jsx
    main.jsx
    styles.css
    api/
      authApi.js
      chatApi.js
      http.js
      userApi.js
    components/
      chat/
        ChatHeader.jsx
        ChatWindow.jsx
        ConversationList.jsx
        MessageBubble.jsx
        MessageComposer.jsx
        UserSearch.jsx
      layout/
        AppLayout.jsx
        ProtectedRoute.jsx
        PublicRoute.jsx
      ui/
        Avatar.jsx
        Button.jsx
        Input.jsx
        Spinner.jsx
    context/
      AuthContext.jsx
      SocketContext.jsx
      ThemeContext.jsx
    hooks/useDebounce.js
    pages/
      ChatPage.jsx
      LoginPage.jsx
      NotFoundPage.jsx
      ProfilePage.jsx
      RegisterPage.jsx
    utils/formatters.js
```

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/realtime-chat
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
MAX_AVATAR_SIZE_MB=2
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Setup

1. Create a MongoDB Atlas cluster and copy your connection string.
2. Add the connection string to `backend/.env` as `MONGO_URI`.
3. Install backend dependencies:

```bash
cd backend
npm install
```

4. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

5. Start the backend:

```bash
cd backend
npm run dev
```

6. Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

7. Open `http://localhost:5173`.

## API Endpoints

Base URL: `/api`

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | No | Register a new user |
| POST | `/auth/login` | No | Login and receive JWT |
| GET | `/auth/me` | Yes | Get current user |
| GET | `/users?search=` | Yes | List/search users except current user |
| GET | `/users/:id` | Yes | Get one user profile |
| PUT | `/users/profile` | Yes | Update profile and optional `avatar` file |
| GET | `/conversations` | Yes | List user conversations with unread counts |
| POST | `/conversations` | Yes | Create or fetch one-to-one conversation |
| GET | `/messages/:conversationId` | Yes | Get messages for a conversation |
| POST | `/messages` | Yes | Send a message |
| PATCH | `/messages/:conversationId/seen` | Yes | Mark conversation messages as seen |

Authenticated requests require:

```http
Authorization: Bearer <jwt>
```

## Socket Events

Client connects with:

```js
io(SOCKET_URL, { auth: { token } })
```

Server emits:

| Event | Payload |
| --- | --- |
| `presence:update` | `{ userId, isOnline, lastSeen? }` |
| `message:new` | `{ message }` |
| `message:sent` | `{ message }` |
| `message:seen` | `{ conversationId, seenBy, seenAt }` |
| `typing:start` | `{ conversationId, userId }` |
| `typing:stop` | `{ conversationId, userId }` |

Client emits:

| Event | Payload |
| --- | --- |
| `typing:start` | `{ conversationId, recipientId }` |
| `typing:stop` | `{ conversationId, recipientId }` |

## Database Schemas

### User

- `name`
- `email`
- `password`
- `bio`
- `avatar.url`
- `isOnline`
- `lastSeen`
- timestamps

### Conversation

- `participants`
- `lastMessage`
- timestamps

### Message

- `conversation`
- `sender`
- `recipient`
- `text`
- `status`: `sent`, `delivered`, `seen`
- `deliveredAt`
- `seenAt`
- timestamps

## Deployment

### MongoDB Atlas

1. Create a cluster.
2. Create a database user.
3. Add your IP or `0.0.0.0/0` in Network Access for deployed services.
4. Copy the connection string and use it as `MONGO_URI`.

### Backend on Render

1. Push this project to GitHub.
2. In Render, create a new Web Service.
3. Select `DEEPAK-KUMAR002/Real-time-chat`.
4. Set root directory to `backend`.
5. Build command: `npm install`
6. Start command: `npm start`
7. Add environment variables from `backend/.env.example`.
8. Set `CLIENT_URL` to your Vercel frontend URL after frontend deployment.
9. Deploy and copy the Render backend URL.

Render settings:

```txt
Root Directory: backend
Build Command: npm install
Start Command: npm start
```

Production backend env:

```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/realtime-chat
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=https://your-vercel-app.vercel.app
MAX_AVATAR_SIZE_MB=2
```

After Render deploys, your API URL will look like:

```txt
https://your-render-service.onrender.com
```

### Frontend on Vercel

1. Import [this GitHub repository](https://github.com/DEEPAK-KUMAR002/Real-time-chat) in Vercel.
2. Set root directory to `frontend`.
3. Framework preset: Vite.
4. Install command: `npm install`
5. Build command: `npm run build`
6. Output directory: `dist`
7. Add production environment variables:

```env
VITE_API_URL=https://your-render-service.onrender.com/api
VITE_SOCKET_URL=https://your-render-service.onrender.com
```

Vercel settings:

```txt
Root Directory: frontend
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

8. Deploy.
9. Copy the final Vercel URL.
10. Return to Render and update `CLIENT_URL` to that final Vercel URL.

After Vercel deploys, your frontend URL will look like:

```txt
https://your-vercel-app.vercel.app
```

## Notes

- Profile pictures are accepted through `multipart/form-data` as an `avatar` image and stored as a data URI on the user document. For high-volume production apps, replace this with Cloudinary or S3.
- Passwords are hashed with bcrypt before save.
- Protected routes are enforced in both Express middleware and React routing.
- Realtime delivery uses Socket.io with JWT authentication during socket connection.
