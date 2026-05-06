import { RouterProvider, createBrowserRouter } from "react-router";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import TermsAndConditionsPage from "../pages/TermsAndConditionsPage";
import PrivacyPolicyPage from "../pages/PrivacyPolicyPage";
import NotFound, { NotFoundComponent } from "../pages/errors/NotFound";

// import DashboardPage from "../pages/admin/DashboardPage";

import PostsPage from "../pages/admin/content/PostsPage";
import { DashBoard } from "../pages/admin/DashboardPage";
// import { AdminLayout } from "../pages/layouts/AdminLayout";
import { UsersPage } from "../pages/admin/UsersPage";
import { Settings } from "../pages/admin/content/settings";
import AdminLayout from "../pages/layouts/AdminLayout";
import BillCreate from "../pages/BillCreate";
import OrderProvider from "../lib/provider/OrderProvider";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  { path: "/register", Component: RegisterPage },
  { path: "/terms-and-conditions", Component: TermsAndConditionsPage },
  { path: "/privacy-policy", Component: PrivacyPolicyPage },
  { path: "/not-found", Component: NotFound },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <>Admin Dashboard</> },
      {
        path: "billing",
        element: (
          <OrderProvider>
            <BillCreate />
          </OrderProvider>
        ),
      },
    ],
  },

  {
    path: "*",
    element: (
      <section>
        <NotFoundComponent
          title="Billing Not Available"
          subtitle="Coming Soon"
          message="This feature is not implemented yet."
          showButton={false}
        />
      </section>
    ),
  },
]);

const RouterConfig = () => {
  return <RouterProvider router={router} />;
};
export default RouterConfig;
