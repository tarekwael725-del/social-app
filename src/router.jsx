import { Navigate, createBrowserRouter } from "react-router-dom";
import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import PageLoader from "./components/ui/PageLoader";

// Each page and layout is code-split and loaded on demand.
const page = (load) => () => load().then((module) => ({ Component: module.default }));

export const router = createBrowserRouter([
  {
    path: "/",
    hydrateFallbackElement: <PageLoader />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      {
        // Guests only: login and register, inside the split-screen auth layout.
        element: <GuestRoute />,
        children: [
          {
            lazy: page(() => import("./components/layout/AuthLayout")),
            children: [
              { path: "login", lazy: page(() => import("./pages/Login")) },
              { path: "register", lazy: page(() => import("./pages/Register")) },
            ],
          },
        ],
      },
      {
        // Signed-in users only, inside the app shell (sidebar / tab bar).
        element: <ProtectedRoute />,
        children: [
          {
            lazy: page(() => import("./components/layout/AppLayout")),
            children: [
              { path: "home", lazy: page(() => import("./pages/Home")) },
              { path: "profile", lazy: page(() => import("./pages/Profile")) },
              { path: "profile/:id", lazy: page(() => import("./pages/Profile")) },
              { path: "posts/:id", lazy: page(() => import("./pages/PostDetails")) },
              { path: "settings", lazy: page(() => import("./pages/Settings")) },
            ],
          },
        ],
      },
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
]);
