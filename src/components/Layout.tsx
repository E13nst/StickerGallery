import { useState } from 'react';
import { Search, Plus, User, ChevronLeft, Menu } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  title?: string;
  showBackButton?: boolean;
  showBottomNav?: boolean;
  headerActions?: React.ReactNode;
}

const Layout = ({ 
  children, 
  showHeader = true, 
  title, 
  showBackButton = false,
  showBottomNav = true,
  headerActions 
}: LayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { 
      icon: Search, 
      label: 'Search', 
      path: '/search',
      isActive: location.pathname === '/search' 
    },
    { 
      icon: Plus, 
      label: 'Create', 
      path: '/create',
      isActive: location.pathname === '/create' 
    },
    { 
      icon: User, 
      label: 'Profile', 
      path: '/profile',
      isActive: location.pathname === '/profile' 
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative">
      {/* Header */}
      {showHeader && (
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between h-14 px-4">
            <div className="flex items-center gap-3">
              {showBackButton && (
                <button
                  onClick={() => navigate(-1)}
                  className="thumb-zone flex items-center justify-center rounded-lg hover:bg-muted transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {title && (
                <h1 className="text-lg font-semibold text-foreground">{title}</h1>
              )}
            </div>
            {headerActions && (
              <div className="flex items-center gap-2">
                {headerActions}
              </div>
            )}
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <nav className="sticky bottom-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border safe-area-bottom">
          <div className="flex items-center justify-around px-2 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`nav-item thumb-zone ${item.isActive ? 'active' : ''}`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;