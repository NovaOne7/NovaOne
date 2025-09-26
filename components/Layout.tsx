import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Sidebar } from "./Sidebar";
import { Dashboard } from "./Dashboard";
import { Data } from "./Data";
import { Analytics } from "./Analytics";
import { Reports } from "./Reports";
import { Access } from "./Access";
import { UserManagement } from "./UserManagement";
import { Settings } from "./Settings";
import { Configuration } from "./Configuration";



export function Layout() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const { user } = useAuth();

  // Check if user has permission for current page, redirect if not
  useEffect(() => {
    if (user && user.permissions && !user.permissions.includes(currentPage)) {
      // Redirect to dashboard if current page is not allowed
      setCurrentPage("dashboard");
    }
  }, [user, currentPage]);

  const hasPermission = (page: string) => {
    return user?.permissions?.includes(page) || false;
  };

  const renderContent = () => {
    // Check permission before rendering
    if (!hasPermission(currentPage)) {
      return <Dashboard />;
    }

    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "data":
        return <Data />;
      case "analytics":
        return <Analytics />;
      case "configuration":
        return <Configuration />;
      case "reports":
        return <Reports />;
      case "access":
        return <Access />;
      case "users":
        return <UserManagement />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <div className="flex-shrink-0">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      </div>
      <main className="flex-1 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}