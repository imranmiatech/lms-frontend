import AdminDashboardNavBar from "@/components/AdminDashboard/Shared/AdminDashboardNavBar";
import AdminSidebar, { SidebarLink } from "@/components/AdminDashboard/Shared/AdminSidebar";
import {
  LayoutGrid,
  Users,
  BookOpen,
  Calendar,
  CreditCard,
  Wallet,
  Headphones,
  Settings,
  Mail,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

const ADMIN_LINKS: SidebarLink[] = [
  {
    label: "Dashboard",
    path: "/admin-dashboard/dashboard",
    icon: <LayoutGrid size={20} />,
  },
  {
    label: "User",
    path: "/admin-dashboard/user",
    icon: <Users size={20} />,
  },
  {
    label: "Group class",
    path: "/admin-dashboard/group-class",
    icon: <BookOpen size={20} />,
  },
  {
    label: "Booking",
    path: "/admin-dashboard/booking",
    icon: <Calendar size={20} />,
  },
  {
    label: "Payments",
    path: "/admin-dashboard/payments",
    icon: <CreditCard size={20} />,
  },
  {
    label: "Payouts",
    path: "/admin-dashboard/payouts",
    icon: <Wallet size={20} />,
  },
  {
    label: "Support",
    path: "/admin-dashboard/support",
    icon: <Headphones size={20} />,
  },
  {
    label: "Subscribtion",
    path: "/admin-dashboard/subscribtion",
    icon: <Mail size={20} />,
  },
  {
    label: "Settings",
    path: "/admin-dashboard/settings",
    icon: <Settings size={20} />,
  },
];

const adminUser = {
  name: "Admin User",
  role: "Admin",
  image: "https://i.pravatar.cc/150?u=admin",
};

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { pathname } = useLocation();

  const shouldHideNavbar = pathname === "/client-dashboard/invoice-form";

  const shouldHideSidebar = () => {
    const hideExact = ["/client-dashboard/add-product"];

    const pathnameSegments = pathname.split("/");

    const isProductDetails =
      pathname.startsWith("/client-dashboard/all-products/") &&
      pathnameSegments.length === 4;

    const isOrderDetails =
      pathname.startsWith("/client-dashboard/all-orders/") &&
      pathnameSegments.length === 4;

    const isBuyerProfile =
      pathname.startsWith("/client-dashboard/all-orders/") &&
      pathnameSegments.length === 5 &&
      pathname.endsWith("/buyer-profile");

    return (
      hideExact.includes(pathname) ||
      isProductDetails ||
      isOrderDetails ||
      isBuyerProfile
    );
  };

  useEffect(() => {
    const pathnameSegments = pathname.split("/");

    const isDetailView =
      (pathname.startsWith("/client-dashboard/all-products/") &&
        pathnameSegments.length === 4) ||
      (pathname.startsWith("/client-dashboard/all-orders/") &&
        pathnameSegments.length === 4) ||
      (pathname.startsWith("/client-dashboard/all-orders/") &&
        pathnameSegments.length === 5 &&
        pathname.endsWith("/buyer-profile"));

    const isAddProduct = pathname === "/client-dashboard/add-product";
    const isAllProduct = pathname === "/client-dashboard/all-products";
    const isAllOrder = pathname === "/client-dashboard/all-orders";
    const isInquiries = pathname === "/client-dashboard/inquiries-details";
    const isInvoice = pathname === "/client-dashboard/invoice-form";

    setIsSidebarOpen(
      isDetailView ||
        isAddProduct ||
        isAllProduct ||
        isAllOrder ||
        isInquiries ||
        isInvoice,
    );
  }, [pathname]);

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-r from-[#052318] via-[#0A1C19] to-[#0F131B]">
      {/* Sidebar - Fixed on Desktop */}
      {!shouldHideSidebar() && (
        <div className="hidden lg:flex w-72 flex-col fixed inset-y-0 z-30  bg-[#052218]">
          <AdminSidebar links={ADMIN_LINKS} user={adminUser} />
        </div>
      )}

      {/* Main Content */}
      <div
        className={`flex flex-col flex-1 transition-all duration-200 ease-in-out ${
          !shouldHideSidebar() ? "lg:ml-72" : ""
        }`}
      >
        {/* Navbar */}
        {!shouldHideNavbar && (
          <div className="fixed top-0 left-0 right-0 z-20 bg-white ">
            <AdminDashboardNavBar
              user={adminUser}
              links={ADMIN_LINKS}
              themeClass="theme-admin"
            />
          </div>
        )}

        <main
          className={`flex-1 overflow-y-auto mt-16 text-black bg-[#EBE8E3] ${
            isSidebarOpen ? "pt-4 md:pt-10" : "p-4 md:p-10"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
