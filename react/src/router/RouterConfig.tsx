import { RouterProvider, createBrowserRouter } from "react-router";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import TermsAndConditionsPage from "../pages/TermsAndConditionsPage";
import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import NotFound from "../pages/errors/NotFound";

// import DashboardPage from "../pages/admin/DashboardPage";

import PostsPage from "../pages/admin/content/PostsPage";
import { DashBoard } from "../pages/admin/DashboardPage";
import { AdminLayout } from "../pages/layouts/AdminLayout";
import { UsersPage } from "../pages/admin/UsersPage";
import { Settings } from "../pages/admin/content/settings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  { path: "/register", Component: RegisterPage },
  { path: "/terms-and-conditions", Component: TermsAndConditionsPage },
  { path: "/privacy-policy", Component: PrivacyPolicyPage },
  { path: "/not-found", Component: NotFound },
  // {
  //     path: "/admin",
  //     element: <AdminLayout />,
  //     children: [
  //         {
  //             index: true,
  //             element: <DashboardPage />
  //         },
  //         {
  //             path: "dashboard",
  //             element: <DashboardPage />
  //         },
  //         {
  //             path: "users",
  //             element: <UsersPage />
  //         },
  //         {
  //             path: "content",
  //             children: [
  //                 {
  //                     path: "posts",
  //                     element: <PostsPage />
  //                 }
  //             ]
  //         }
  //     ]
  // },
  { path: "*", Component: NotFound },

  {
    path: "admin",
    element: <AdminLayout />,
    children: [
      { path: "dashboard", element: <DashBoard /> },
      { path: "users", element: <UsersPage /> },
      { path: "settings", element: <Settings /> },
    ],
  },
]);

const RouterConfig = () => {
  return <RouterProvider router={router} />;
};
export default RouterConfig;
