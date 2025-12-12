import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "./RootLayout.jsx";
import Landing from "./pages/Landing.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import ChatWithAiPage from "./pages/ChatWithAiPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ChatWithAiBooksPage from "./pages/ChatWithAiBooksPage.jsx";
import Library from "./pages/Library.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "signup",
        element: <SignupPage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "chat",
            element: <ChatWithAiPage />,
          },
          {
            path: "chat/books",
            element: <ChatWithAiBooksPage />
          },
          {
            path: "library",
            element: <Library />
          }
        ],
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
