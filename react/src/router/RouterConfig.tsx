import {
  RouterProvider,
  createBrowserRouter,
} from "react-router";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import TermsAndConditionsPage from "../pages/TermsAndConditionsPage";
import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import NotFound from "../pages/errors/NotFound";
import AdminLayout from "../pages/layouts/AdminLayout";
import DashboardPage from "../pages/admin/DashboardPage";
import UsersPage from "../pages/admin/UsersPage";
import PostsPage from "../pages/admin/content/PostsPage";

const router = createBrowserRouter([
    {
        path:"/",element: <LoginPage/>
        
    },
    {path: "/register", Component: RegisterPage},
    {path: "/terms-and-conditions", Component: TermsAndConditionsPage},
    {path: "/privacy-policy", Component: PrivacyPolicyPage},
    {path: "/not-found", Component: NotFound},
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: "dashboard",
                element: <DashboardPage />
            },
            {
                path: "users",
                element: <UsersPage />
            },
            {
                path: "content",
                children: [
                    {
                        path: "posts",
                        element: <PostsPage />
                    }
                ]
            }
        ]
    },
    {path: "*", Component: NotFound}
]);

const RouterConfig = () => {
  return <RouterProvider router={router} />;
};
export default RouterConfig;
