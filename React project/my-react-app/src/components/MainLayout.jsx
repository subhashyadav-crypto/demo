import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
export default function MainLayout() {
  return (
    <div className="appLayout">
      <Sidebar />
      <main className="mainContent">
        <Outlet />
      </main>
    </div>
  );
}
