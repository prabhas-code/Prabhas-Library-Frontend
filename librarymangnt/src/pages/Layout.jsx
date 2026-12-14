import Headers from "../components/Header";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import AuthorDashboard from "./Author/AuthorDashboard";
import Footer from "../components/Footer";

const Layout = () => {
  const user = useSelector((state) => state.auth.user);
  if (user && user.role === "author") {
    return (
      <div>
        <AuthorDashboard />
      </div>
    );
  }

  return (
    <div>
      <Headers />

      <div>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
