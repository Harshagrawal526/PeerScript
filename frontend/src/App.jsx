import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import logo from "./assets/img.svg";

const EditorPage = lazy(() => import("./pages/EditorPage"));
const ScratchpadPage = lazy(() => import("./pages/ScratchpadPage"));

const Loader = () => (
  <div
    className="grid min-h-screen place-items-center bg-[#eaf2ef] px-6"
    role="status"
    aria-live="polite"
    aria-busy="true"
  >
    <div className="flex flex-col items-center text-center">
      <div className="relative grid h-16 w-16 place-items-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-2 border-[#c9dbd5] border-t-[#237c78]"
        />
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          className="h-8 w-8 object-contain"
        />
      </div>
      <p className="mt-5 text-sm font-semibold tracking-tight text-[#172a32]">
        PeerScript
      </p>
      <p className="mt-1 text-xs text-[#60727a]">Preparing your workspace…</p>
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
