import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, Suspense } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { isTeacher } from "../../services/authService";
import { ClassroomProvider } from "../../context/ClassroomContext";
import Sidebar, { routes } from "./Sidebar";
import TopBar from "./TopBar";
import Skeleton from "../ui/Skeleton";
function Shell() {
  const { pathname } = useLocation();
  const [collapsed, set] = useState(false);
  const [busy, loading] = useState(true);
  const drawer = useRef(),
    main = useRef();
  useEffect(() => {
    const t = setTimeout(() => loading(false), 320);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    document.title =
      (routes.find((r) => r[0] === pathname)?.[1] || "Dashboard") + " · Polar";
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return () => {
      document.title = "Polar · Smart Classroom";
    };
  }, [pathname]);
  return (
    <div className={"shell " + (collapsed ? "collapsed" : "")}>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Sidebar collapse={() => set(true)} />
      <dialog ref={drawer} aria-label="Navigation" className="drawer">
        <Sidebar mobile close={() => drawer.current.close()} />
      </dialog>
      <div className="workspace">
        <TopBar
          collapsed={collapsed}
          open={() => drawer.current.showModal()}
          expand={() => set(false)}
        />
        <main id="main" tabIndex={-1} ref={main}>
          <Suspense fallback={<Skeleton />}>
            {busy ? (
              <Skeleton />
            ) : (
              <motion.div
                key={pathname}
                className="page"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Outlet />
              </motion.div>
            )}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
export default function ProtectedRoute() {
  const { user } = useAuth(),
    location = useLocation();
  return isTeacher(user) ? (
    <ClassroomProvider>
      <Shell />
    </ClassroomProvider>
  ) : (
    <Navigate replace to="/login" state={{ from: location.pathname }} />
  );
}
