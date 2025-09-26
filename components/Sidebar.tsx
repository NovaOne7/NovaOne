import { useState } from "react";
import { cn } from "./ui/utils";
import { 
  LayoutDashboard, 
  BarChart3, 
  Settings, 
  FileText, 
  User,
  Users,
  Shield,
  Sparkles,
  X,
  Database,
  Zap,
  LogOut
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useAuth } from "../contexts/AuthContext";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useLanguage();
  const { logout, user } = useAuth();

  const handleNavigationClick = (pageId: string) => {
    if (!isExpanded) {
      setIsExpanded(true);
      // Delay the page change to allow expansion animation
      setTimeout(() => onPageChange(pageId), 150);
    } else {
      onPageChange(pageId);
    }
  };
  
  const navigationItems = [
    {
      id: "dashboard",
      name: t("navigation.dashboard"),
      icon: LayoutDashboard,
      description: t("dashboard.subtitle")
    },
    {
      id: "data",
      name: t("navigation.data"),
      icon: Database,
      description: t("data.subtitle")
    },
    {
      id: "analytics",
      name: t("navigation.analytics"), 
      icon: BarChart3,
      description: "Advanced analytics"
    },
    {
      id: "configuration",
      name: t("navigation.configuration"),
      icon: Settings,
      description: "System settings"
    },
    {
      id: "reports",
      name: t("navigation.reports"),
      icon: FileText,
      description: "Generate reports"
    },
    {
      id: "access",
      name: "Access",
      icon: Shield,
      description: "Tenant management"
    },
    {
      id: "users",
      name: "Users",
      icon: Users,
      description: "User management"
    },
    {
      id: "settings",
      name: t("navigation.settings"),
      icon: User,
      description: "User preferences"
    }
  ];

  return (
    <div className="ml-6 my-6">
      <div 
        className={cn(
          "flex flex-col h-[calc(100vh-3rem)] transition-all duration-300 ease-in-out rounded-3xl",
          "bg-gradient-to-b from-sidebar via-sidebar to-sidebar-accent shadow-2xl border border-sidebar-border/20 overflow-hidden",
          isExpanded ? "w-64" : "w-20"
        )}
      >
        {/* Header with Logo */}
        <div className="p-6 flex flex-col items-center relative">
          {/* Close button when expanded */}
          {isExpanded && (
            <button
              onClick={() => setIsExpanded(false)}
              className="absolute top-4 right-4 w-8 h-8 bg-sidebar-accent/50 hover:bg-sidebar-accent rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
            >
              <X className="w-4 h-4 text-sidebar-foreground" />
            </button>
          )}
          
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-sidebar-accent rounded-2xl flex items-center justify-center shadow-lg nova-glow">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {isExpanded && (
            <div className="mt-3 text-center">
              <h2 className="text-sidebar-foreground font-semibold text-lg whitespace-nowrap">
                Ensor
              </h2>
              <p className="text-sidebar-foreground/70 text-xs whitespace-nowrap mt-1">
                NovaOne Platform
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">
          <div className="space-y-4">
            {navigationItems.filter(item => user?.permissions?.includes(item.id)).map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <div key={item.id} className="relative group">
                  <button
                    onClick={() => handleNavigationClick(item.id)}
                    className={cn(
                      "transition-all duration-300 flex items-center relative overflow-hidden",
                      "hover:scale-110 hover:shadow-lg",
                      isExpanded 
                        ? "w-full px-4 py-3 justify-start rounded-xl" 
                        : "w-12 h-12 justify-center mx-auto rounded-full",
                      isActive
                        ? "bg-gradient-to-br from-sidebar-primary to-sidebar-primary/80 shadow-lg shadow-sidebar-primary/30 scale-105"
                        : "bg-gradient-to-br from-sidebar-accent to-sidebar-accent/80 hover:from-sidebar-primary/80 hover:to-sidebar-primary/60"
                    )}
                  >
                    <Icon className={cn(
                      "transition-colors duration-300 flex-shrink-0",
                      "w-5 h-5",
                      isActive 
                        ? "text-sidebar-primary-foreground" 
                        : "text-sidebar-accent-foreground group-hover:text-sidebar-primary-foreground"
                    )} />
                    
                    {isExpanded && (
                      <div className="ml-3 overflow-hidden">
                        <div className={cn(
                          "font-medium text-sm whitespace-nowrap transition-colors duration-300",
                          isActive 
                            ? "text-sidebar-primary-foreground" 
                            : "text-sidebar-accent-foreground group-hover:text-sidebar-primary-foreground"
                        )}>
                          {item.name}
                        </div>
                        {isActive && (
                          <div className="text-xs text-sidebar-primary-foreground/70 mt-0.5 whitespace-nowrap">
                            {item.description}
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Active indicator */}
                    {isActive && !isExpanded && (
                      <>
                        <div className="absolute inset-0 rounded-full bg-sidebar-primary opacity-20 animate-pulse" />
                        <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-1 h-6 bg-sidebar-primary rounded-l-full" />
                      </>
                    )}
                    
                    {/* Active indicator for expanded state */}
                    {isActive && isExpanded && (
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-sidebar-primary-foreground rounded-full animate-pulse" />
                    )}
                  </button>

                  {/* Tooltip for collapsed state */}
                  {!isExpanded && (
                    <div className="absolute left-full ml-4 px-3 py-2 bg-gradient-to-br from-sidebar-primary to-sidebar-primary/90 text-sidebar-primary-foreground rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-lg transform translate-x-2 group-hover:translate-x-0">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs opacity-75 mt-1">{item.description}</div>
                      {/* Tooltip arrow */}
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-sidebar-primary rotate-45" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* User Profile Section */}
        <div className="p-4 space-y-3">
          {isExpanded && (
            <div className="bg-sidebar-accent/20 rounded-xl p-3 text-center">
              <div className="w-10 h-10 bg-gradient-to-br from-sidebar-primary to-sidebar-primary/80 rounded-full flex items-center justify-center shadow-lg mx-auto mb-2">
                <span className="text-sidebar-primary-foreground font-semibold">
                  {user?.username.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="text-sidebar-foreground font-medium text-sm">
                {user?.username}
              </div>
              <div className="text-sidebar-foreground/70 text-xs">
                {user?.role === 'admin' ? 'Administrator' : 
                 user?.role === 'test' ? 'Test User' : 
                 'Standard User'}
              </div>
            </div>
          )}
          
          <div className="flex justify-center">
            <div className="relative group">
              {!isExpanded ? (
                <div 
                  className="w-12 h-12 bg-gradient-to-br from-sidebar-primary to-sidebar-primary/80 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  <span className="text-sidebar-primary-foreground font-semibold text-lg">
                    {user?.username.charAt(0).toUpperCase()}
                  </span>
                </div>
              ) : (
                <button
                  onClick={logout}
                  className="w-full px-4 py-3 bg-gradient-to-br from-destructive to-destructive/80 hover:from-destructive/90 hover:to-destructive/70 text-destructive-foreground rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-medium">Sign Out</span>
                </button>
              )}
              
              {/* Profile tooltip for collapsed state */}
              {!isExpanded && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-gradient-to-br from-sidebar-primary to-sidebar-primary/90 text-sidebar-primary-foreground rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-lg transform translate-x-2 group-hover:translate-x-0">
                  <div className="font-medium text-sm">{user?.username}</div>
                  <div className="text-xs opacity-75 mt-1">
                    {user?.role === 'admin' ? 'Administrator' : 
                     user?.role === 'test' ? 'Test User' : 
                     'Standard User'}
                  </div>
                  {/* Tooltip arrow */}
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-sidebar-primary rotate-45" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}