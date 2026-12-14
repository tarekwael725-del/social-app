# Social App

A social media web app built with React. Users can sign up, share posts with text and images, like, comment, save posts and follow other people.

The app is a frontend only. It talks to the public [Route Posts API](https://route-posts.routemisr.com).

## Features

- **Authentication:** sign up, log in and log out, change password. When a session expires, the user is logged out automatically.
- **Feed:** browse posts, create posts with text and an image preview, edit or delete your own posts.
- **Interactions:** like, save (bookmark), comment with text or an image, share links.
- **Profiles:** your profile with a photo upload and a saved-posts tab; other users' profiles with Follow and Unfollow.
- **Quality:** form validation with Zod, accessible forms and controls, an offline banner and route-level code splitting.

## Tech stack

| Concern | Library |
| --- | --- |
| UI | React 19, Tailwind CSS 4, HeroUI, DaisyUI |
| Routing | React Router 7 (lazy routes) |
| Server state | TanStack Query 5 |
| HTTP | Axios (shared client with interceptors) |
| Forms | React Hook Form + Zod |
| Feedback | react-hot-toast, SweetAlert2 |
| Tooling | Vite 8, ESLint 10 |

## Getting started

```bash
npm install
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

### Environment variables

Copy `.env.example` to `.env` to point the app at a different API:

```bash
VITE_API_BASE_URL=https://route-posts.routemisr.com
```

## Project structure

```
src/
├── api/            # API client (axios instance + interceptors) and endpoint functions
├── components/
│   ├── comments/   # CommentItem, CommentForm
│   ├── common/     # Reusable UI: fields, buttons, avatar, loader, error state
│   ├── layout/     # Layout, Navbar, Footer, AuthCard
│   ├── posts/      # PostCard, CreatePost, EditPostModal, shared PostFormModal
│   ├── profile/    # ProfileHeader, PostGrid, PostDialog
│   └── routes/     # ProtectedRoute and GuestRoute guards
├── context/        # AuthContext + AuthProvider
├── hooks/          # useAuth, useCurrentUser, post mutations, useObjectUrl
├── lib/            # Config, session storage, query keys, validation schemas, helpers
├── pages/          # One file per route
├── router.jsx      # Route table
└── App.jsx         # Providers
```

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/login`, `/register` | Authentication | Guests only |
| `/home` | Feed | Signed in |
| `/posts/:id` | Post details and comments | Signed in |
| `/profile` | My profile | Signed in |
| `/profile/:id` | Another user's profile | Signed in |
| `/settings` | Change password | Signed in |

## Deployment

The app is a single-page app, so the host must send every path to `index.html`. Both are included:

- **Vercel:** `vercel.json`
- **Netlify:** `public/_redirects`
