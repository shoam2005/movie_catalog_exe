import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import Home from "./components/Home.jsx";
import Movies from "./components/Movies.jsx";
import MovieId from "./components/MovieId.jsx";
import Login from "./components/Login.jsx";
import NotFound from "./components/NotFound.jsx";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },

      
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/movies", element: <Movies /> },
          { path: "/movies/:id", element: <MovieId /> },
        ],
      },

      {
        element: <PublicOnlyRoute />,
        children: [
          { path: "/login", element: <Login /> },
        ],
      },

      { path: "*", element: <NotFound /> },
    ],
  },
]);