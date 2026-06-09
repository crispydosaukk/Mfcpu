import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import AlertNotificationCenter from './AlertNotificationCenter';
import UserRoleContext from './UserRoleContext';
import BatchContextPanel from './BatchContextPanel';
import WorkflowProgressIndicator from './WorkflowProgressIndicator';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBatchPanelOpen, setIsBatchPanelOpen] = useState(false);

  const navigationItems = [
    {
      path: '/production-planning-dashboard',
      label: 'Planning',
      icon: 'Calendar',
      stage: 'planning'
    },
    {
      path: '/raw-material-issue-tracking',
      label: 'Materials',
      icon: 'Package',
      stage: 'materials'
    },
    {
      path: '/production-stage-monitor',
      label: 'Production',
      icon: 'Activity',
      stage: 'production'
    },
    {
      path: '/quality-approval-interface',
      label: 'Quality',
      icon: 'CheckCircle',
      stage: 'quality'
    },
    {
      path: '/stock-management-dashboard',
      label: 'Stock',
      icon: 'Database',
      stage: 'stock'
    },
    {
      path: '/dispatch-control-panel',
      label: 'Dispatch',
      icon: 'Truck',
      stage: 'dispatch'
    },
    {
      path: '/waste-management-interface',
      label: 'Waste',
      icon: 'Trash2',
      stage: 'waste'
    }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleBatchPanel = () => {
    setIsBatchPanelOpen(!isBatchPanelOpen);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-card shadow-md z-100">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center transition-smooth hover:bg-primary/20">
                <Icon name="ChefHat" size={24} color="var(--color-primary)" />
              </div>
              <span className="text-xl font-heading font-semibold text-foreground hidden sm:block">
                CentralKitchen
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`
                    flex items-center gap-2 px-4 h-10 rounded-md
                    transition-smooth font-medium text-sm
                    ${isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleBatchPanel}
              className="touch-target flex items-center gap-2 px-3 h-10 rounded-md bg-muted text-foreground hover:bg-muted/80 transition-smooth"
              aria-label="Toggle batch context panel"
            >
              <Icon name="Layers" size={18} />
              <span className="hidden sm:inline text-sm font-medium">Batches</span>
            </button>

            <AlertNotificationCenter />
            <UserRoleContext />

            <button
              onClick={toggleMobileMenu}
              className="lg:hidden touch-target flex items-center justify-center w-10 h-10 rounded-md bg-muted text-foreground hover:bg-muted/80 transition-smooth"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </button>
          </div>
        </div>

        <WorkflowProgressIndicator currentStage={navigationItems?.find(item => isActivePath(item?.path))?.stage} />

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border">
            <nav className="flex flex-col p-4 gap-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 h-12 rounded-md
                    transition-smooth font-medium
                    ${isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
      <BatchContextPanel isOpen={isBatchPanelOpen} onClose={() => setIsBatchPanelOpen(false)} />
      <div className="h-16" />
    </>
  );
};

export default Header;