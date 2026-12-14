import { Navigate, createBrowserRouter } from "react-router-dom";
import Loader from "./components/common/Loader";
import Layout from "./components/layout/Layout";
import GuestRoute from "./components/routes/GuestRoute";
import ProtectedRoute from "./components/routes/ProtectedRoute";

// Each page is code-split and loaded on demand.
const page = (load) => () => load().then((module) => ({ Component: module.default }));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    hydrateFallbackElement: <Loader fullScreen />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      {
        element: <GuestRoute />,
        children: [
          { path: "login", lazy: page(() => import("./pages/Login")) },
          { path: "register", lazy: page(() => import("./pages/Register")) },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "home", lazy: page(() => import("./pages/Home")) },
          { path: "profile", lazy: page(() => import("./pages/Profile")) },
          { path: "profile/:id", lazy: page(() => import("./pages/Profile")) },
          { path: "posts/:id", lazy: page(() => import("./pages/PostDetails")) },
          { path: "settings", lazy: page(() => import("./pages/Settings")) },
        ],
      },
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
]);
