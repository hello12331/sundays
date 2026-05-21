import { createRoute, createRouter, redirect } from "@tanstack/react-router";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import TrackOrderPage from "./pages/TrackOrderPage";
import { useAuthStore } from "./store/auth";

// Storefront pages
const HomePage = lazy(() => import("./pages/HomePage"));
const TheCraftPage = lazy(() => import("./pages/TheCraftPage"));
const AboutUsPage = lazy(() => import("./pages/AboutUsPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsAndConditionsPage = lazy(
  () => import("./pages/TermsAndConditionsPage"),
);
const ContactUsPage = lazy(() => import("./pages/ContactUsPage"));
const ShippingPolicyPage = lazy(() => import("./pages/ShippingPolicyPage"));
const RefundPolicyPage = lazy(() => import("./pages/RefundPolicyPage"));
const SupportPage = lazy(() => import("./pages/SupportPage"));
const ContentSettingsPage = lazy(() => import("./pages/ContentSettingsPage"));
const StorefrontLayout = lazy(
  () => import("./components/layout/StorefrontLayout"),
);

// Admin pages
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const CategoriesPage = lazy(() => import("./pages/CategoriesPage"));
const OrdersPage = lazy(() => import("./pages/OrdersPage"));
const OrderDetailPage = lazy(() => import("./pages/OrderDetailPage"));
const ReviewsPage = lazy(() => import("./pages/ReviewsPage"));
const CouponsPage = lazy(() => import("./pages/CouponsPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
const CustomersPage = lazy(() => import("./pages/CustomersPage"));
const CustomerDetailPage = lazy(() => import("./pages/CustomerDetailPage"));
const NotificationsPage = lazy(() => import("./pages/NotificationsPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const ActivityLogsPage = lazy(() => import("./pages/ActivityLogsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
const ShippingPage = lazy(() => import("./pages/ShippingPage"));
const AdminLayout = lazy(() => import("./components/layout/AdminLayout"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-full min-h-[200px]">
      <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

function checkAuth() {
  const { isAuthenticated } = useAuthStore.getState();
  if (!isAuthenticated) {
    throw redirect({ to: "/admin/login" });
  }
}

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// ── Storefront routes ───────────────────────────────────────────────────────
const storefrontLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "storefront",
  component: () => withSuspense(StorefrontLayout),
});

const homeRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/",
  component: () => withSuspense(HomePage),
});

const theCraftRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/the-craft",
  component: () => withSuspense(TheCraftPage),
});

const aboutUsRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/about-us",
  component: () => withSuspense(AboutUsPage),
});

const privacyPolicyRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/privacy-policy",
  component: () => withSuspense(PrivacyPolicyPage),
});

const termsAndConditionsRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/terms-and-conditions",
  component: () => withSuspense(TermsAndConditionsPage),
});

const contactUsRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/contact-us",
  component: () => withSuspense(ContactUsPage),
});

const shippingPolicyRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/shipping-policy",
  component: () => withSuspense(ShippingPolicyPage),
});

const refundPolicyRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/refund-policy",
  component: () => withSuspense(RefundPolicyPage),
});

const supportRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/support",
  component: () => withSuspense(SupportPage),
});

const helpRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/help",
  component: () => withSuspense(SupportPage),
});

const trackOrderRoute = createRoute({
  getParentRoute: () => storefrontLayoutRoute,
  path: "/track-order",
  component: () => withSuspense(TrackOrderPage),
});

// ── Admin routes ─────────────────────────────────────────────────────────────
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/login",
  component: () => withSuspense(LoginPage),
});

const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  beforeLoad: checkAuth,
  component: () => withSuspense(AdminLayout),
});

const dashboardRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: () => withSuspense(DashboardPage),
});

const productsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/products",
  component: () => withSuspense(ProductsPage),
});

const categoriesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/categories",
  component: () => withSuspense(CategoriesPage),
});

const ordersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/orders",
  component: () => withSuspense(OrdersPage),
});

const orderDetailRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/orders/$id",
  component: () => withSuspense(OrderDetailPage),
});

const reviewsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/reviews",
  component: () => withSuspense(ReviewsPage),
});

const couponsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/coupons",
  component: () => withSuspense(CouponsPage),
});

const analyticsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/analytics",
  component: () => withSuspense(AnalyticsPage),
});

const customersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/customers",
  component: () => withSuspense(CustomersPage),
});

const customerDetailRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/customers/$id",
  component: () => withSuspense(CustomerDetailPage),
});

const notificationsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/notifications",
  component: () => withSuspense(NotificationsPage),
});

const reportsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/reports",
  component: () => withSuspense(ReportsPage),
});

const settingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/settings",
  component: () => withSuspense(SettingsPage),
});

const activityLogsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/activity-logs",
  component: () => withSuspense(ActivityLogsPage),
});

const shippingRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/shipping",
  component: () => withSuspense(ShippingPage),
});

const contentSettingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/content-settings",
  component: () => withSuspense(ContentSettingsPage),
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "*",
  component: () => withSuspense(NotFoundPage),
});

const routeTree = rootRoute.addChildren([
  storefrontLayoutRoute.addChildren([
    homeRoute,
    theCraftRoute,
    aboutUsRoute,
    privacyPolicyRoute,
    termsAndConditionsRoute,
    contactUsRoute,
    shippingPolicyRoute,
    refundPolicyRoute,
    supportRoute,
    helpRoute,
    trackOrderRoute,
  ]),
  loginRoute,
  adminLayoutRoute.addChildren([
    dashboardRoute,
    productsRoute,
    categoriesRoute,
    ordersRoute,
    orderDetailRoute,
    reviewsRoute,
    couponsRoute,
    analyticsRoute,
    customersRoute,
    customerDetailRoute,
    notificationsRoute,
    reportsRoute,
    settingsRoute,
    activityLogsRoute,
    shippingRoute,
    contentSettingsRoute,
  ]),
  notFoundRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
