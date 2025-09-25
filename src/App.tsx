import React from "react";
import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";
import { AdminDahborad } from "./screens/AdminDahborad/AdminDahborad";
import { AiChat } from "./screens/AiChat/AiChat";
import { AiKnowledge } from "./screens/AiKnowledge/AiKnowledge";
import { CleintDetail } from "./screens/CleintDetail/CleintDetail";
import { Clients } from "./screens/Clients/Clients";
import { Dashboard } from "./screens/Dashboard/Dashboard";
import { Followups } from "./screens/Followups/Followups";
import { LoginScreen } from "./screens/LoginScreen/LoginScreen";
import { Users } from "./screens/Users/Users";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Layout } from "./components/layout/Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Layout>
          <Dashboard />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/ai-chat",
    element: (
      <ProtectedRoute>
        <Layout>
          <AiChat />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/clients",
    element: (
      <ProtectedRoute>
        <Layout>
          <Clients />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/followups",
    element: (
      <ProtectedRoute>
        <Layout>
          <Followups />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/users",
    element: (
      <ProtectedRoute>
        <Layout>
          <Users />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/ai-knowledge",
    element: (
      <ProtectedRoute>
        <Layout>
          <AiKnowledge />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin-dashboard",
    element: (
      <ProtectedRoute>
        <Layout>
          <AdminDahborad />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/client-detail",
    element: (
      <ProtectedRoute>
        <Layout>
          <CleintDetail />
        </Layout>
      </ProtectedRoute>
    ),
  },
]);

export const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
};
