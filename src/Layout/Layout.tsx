import Footer from "@/components/Home/Shared/Footer";
import NavBar from "@/components/Home/Shared/NavBar";
import { Outlet, useLocation } from "react-router-dom";

const Layout: React.FC = () => {
  const location = useLocation();

  // Routes where NavBar & Footer should be hidden
  const hideLayoutRoutes = [
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
    "/teacher-setup",
  ];

  const shouldHideLayout = hideLayoutRoutes.includes(location.pathname);

  return (
    <div>
      {!shouldHideLayout && <NavBar />}
      <main className="bg-[#f3f4f6] min-h-screen">
        <Outlet />
      </main>
      {!shouldHideLayout && <Footer />}
    </div>
  );
};

export default Layout;
