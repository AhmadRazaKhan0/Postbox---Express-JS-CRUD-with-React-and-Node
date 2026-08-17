# Postbox — Express + React CRUD Posting App

A full-stack posting app. Write posts, edit them, delete them — everything is
saved to the backend **and** to your browser's `localStorage`, so nothing is
lost on refresh even if the API is briefly unreachable.

```
project/
├── backend/    Express API (ESM, .mjs, file-based JSON storage)
└── frontend/   React + TypeScript + SCSS + React Router
```

## 1. Run the backend

```bash
cd backend
npm install
npm run dev      # nodemon, auto-restarts on changes
# or: npm start   # plain node
```

Server starts on **http://localhost:5000**. Posts are stored in
`backend/data/posts.json` (created automatically on first request).

### API endpoints

| Method | Route             | Description        |
|--------|-------------------|---------------------|
| GET    | `/api/posts`      | List all posts      |
| GET    | `/api/posts/:id`  | Get one post         |
| POST   | `/api/posts`      | Create a post (`{ title, content }`) |
| PUT    | `/api/posts/:id`  | Update a post (`{ title, content }`) |
| DELETE | `/api/posts/:id`  | Delete a post        |

## 2. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Opens on **http://localhost:5173** (Vite's default). It talks to the backend
using the URL in `frontend/.env` (`VITE_API_URL`, defaults to
`http://localhost:5000/api`) — update it if you deploy the backend elsewhere.

## Folder structure (backend)

```
backend/
├── server.mjs              Express app entry point
├── package.json            "type": "module", start/dev scripts
├── data/
│   ├── db.mjs               read/write helpers for posts.json
│   └── posts.json           JSON "database"
└── routes/
    ├── index.mjs             mounts /api/posts
    └── posts/
        └── index.mjs         CRUD route handlers
```

## Folder structure (frontend)

```
frontend/src/
├── main.tsx / App.tsx        entry point + router
├── types/post.ts             Post & PostInput types
├── services/                 api.ts, postService.ts, localStorageService.ts
├── hooks/usePosts.ts         state + backend sync + localStorage persistence
├── utils/formatDate.ts       date / weekday formatting
├── components/               Header, PostForm, PostCard, PostList,
│                              DateStamp, EmptyState, Loader, ConfirmDialog
├── pages/                    HomePage, PostDetailPage, EditPostPage, NotFoundPage
└── styles/                   _variables.scss, _mixins.scss, global.scss
```

## Design

Colors come straight from the requested palette
(`#741d23 #912a2c #f1b321 #f8d990 #ffffff #3c4643 #808080 #000000`), used as:

- **Maroon `#741d23`** — header, headings, primary actions
- **Brick `#912a2c`** — hover states, links, accents
- **Gold `#f1b321`** — focus rings, the postmark date-stamp, top accent border
- **Cream `#f8d990`** — soft badge backgrounds
- **Charcoal `#3c4643`** — body text
- **Gray `#808080`** — muted text, borders

The signature element is the circular **postmark date-stamp** on every post —
a nod to the "posting" theme — showing the weekday and date it was written.

Fully responsive (mobile, tablet, desktop) and keyboard-accessible (visible
focus rings, reduced-motion support).
