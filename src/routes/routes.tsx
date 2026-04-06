import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";

import HomeLayout from "../Layout/HomeLayout";
import { PrivateRoutes, PublicRoutes } from ".";

import App from "../App";

const PrivateRoute = () => {
  const token = localStorage.getItem("access_token");
  if (token) {
    localStorage.setItem("access_token", token);
  }
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};
const PublicRoute = () => {
  const token = localStorage.getItem("access_token");
  if (token) {
    localStorage.setItem("access_token", token);
  }
  if (token) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <PublicRoute />,
        children: [
          {
            path: "/",
            element: <Navigate to="/login" replace />,
          },
          ...PublicRoutes.map((route) => ({
            path: route.path,
            element: route.element,
          })),
        ],
      },

      {
        element: <HomeLayout />,
        children: [
          {
            element: <PrivateRoute />,
            children: [
              ...PrivateRoutes.map((route) => ({
                path: route.path,
                element: route.element,
              })),
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <h1>Page not found</h1>,
  },
]);
