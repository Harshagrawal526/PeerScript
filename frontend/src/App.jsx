import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const EditorPage = lazy(() => import("./pages/EditorPage"));
const ScratchpadPage = lazy(() => import("./pages/ScratchpadPage"));

const Loader = () => (
  <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-700 text-lg font-medium">Loading...</p>
    </div>
  </div>
);

const page = (element) => <Suspense fallback={<Loader />}>{element}</Suspense>;

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/app", element: page(<EditorPage />) },
  { path: "/scratchpad", element: page(<ScratchpadPage />) },
  { path: "/about", element: <About /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "*", element: <NotFound /> },
]);

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return <RouterProvider router={router} />;
}

export default App;
