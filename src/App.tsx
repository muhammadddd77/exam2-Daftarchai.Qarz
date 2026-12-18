import { lazy, Suspense } from "react"
import { createBrowserRouter, Navigate } from "react-router"
import { RouterProvider } from "react-router/dom"

const Layout = lazy(() => import("./components/Layout"))
const Auth = lazy(() => import("./pages/Auth"))
const Login = lazy(() => import("./pages/Login"))
const Register = lazy(() => import("./pages/Register"))
const Dashboard = lazy(() => import("./pages/Dashboard"))
const Debts = lazy(() => import("./pages/Debts"))
const Archive = lazy(() => import("./pages/Archive"))
const Contacts = lazy(() => import("./pages/Contacts"))
const Folders = lazy(() => import("./pages/Folders"))
const Profile = lazy(() => import("./pages/Profile"))

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    element: <Auth />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "debts",
            element: <Debts />,
          },
          {
            path: "archive",
            element: <Archive />,
          },
          {
            path: "contacts",
            element: <Contacts />,
          },
          {
            path: "folders",
            element: <Folders />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  },
])

function App() {
  return (
    <Suspense fallback={<p className="p-8">...</p>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App
