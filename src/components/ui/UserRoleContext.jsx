import React, { useState } from 'react';
import Icon from '../AppIcon';

const UserRoleContext = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const currentUser = {
    name: 'Sarah Martinez',
    role: 'Kitchen Manager',
    permissions: [
      'View all production stages',
      'Approve quality checks',
      'Manage inventory',
      'Create production batches',
      'Access reports'
    ],
    avatar: null
  };

  const roleColors = {
    'Kitchen Manager': 'bg-primary text-primary-foreground',
    'Head Chef': 'bg-secondary text-secondary-foreground',
    'Production Staff': 'bg-muted text-muted-foreground',
    'Quality Officer': 'bg-success text-success-foreground',
    'Store Keeper': 'bg-warning text-warning-foreground'
  };

  const getRoleColor = () => {
    return roleColors?.[currentUser?.role] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="touch-target flex items-center gap-2 px-3 h-10 rounded-md bg-muted text-foreground hover:bg-muted/80 transition-smooth"
        aria-label="User role and permissions"
      >
        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium text-sm">
          {currentUser?.name?.split(' ')?.map(n => n?.[0])?.join('')}
        </div>
        <div className="hidden md:flex flex-col items-start">
          <span className="text-sm font-medium leading-tight">{currentUser?.name}</span>
          <span className="text-xs text-muted-foreground leading-tight">{currentUser?.role}</span>
        </div>
        <Icon name={isOpen ? 'ChevronUp' : 'ChevronDown'} size={16} />
      </button>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-50" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute right-0 top-12 w-80 max-w-[calc(100vw-2rem)] bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium text-lg">
                  {currentUser?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-foreground">
                    {currentUser?.name}
                  </h3>
                  <span className={`
                    inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium
                    ${getRoleColor()}
                  `}>
                    <Icon name="Shield" size={12} />
                    {currentUser?.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4">
              <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                <Icon name="Key" size={16} />
                Access Permissions
              </h4>
              <ul className="space-y-2">
                {currentUser?.permissions?.map((permission, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Icon name="Check" size={16} className="text-success flex-shrink-0 mt-0.5" />
                    <span>{permission}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 border-t border-border bg-muted/30">
              <button className="w-full flex items-center justify-center gap-2 px-4 h-10 rounded-md bg-card text-foreground hover:bg-background transition-smooth font-medium text-sm">
                <Icon name="Settings" size={16} />
                Account Settings
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default UserRoleContext;