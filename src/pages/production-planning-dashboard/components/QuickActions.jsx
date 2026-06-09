import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onActionClick }) => {
  const actions = [
    {
      id: 'view-inventory',
      label: 'View Inventory',
      description: 'Check current stock levels',
      icon: 'Database',
      variant: 'outline',
      path: '/stock-management-dashboard'
    },
    {
      id: 'issue-materials',
      label: 'Issue Materials',
      description: 'Start material tracking',
      icon: 'Package',
      variant: 'outline',
      path: '/raw-material-issue-tracking'
    },
    {
      id: 'monitor-production',
      label: 'Monitor Production',
      description: 'Track active batches',
      icon: 'Activity',
      variant: 'outline',
      path: '/production-stage-monitor'
    },
    {
      id: 'quality-check',
      label: 'Quality Approval',
      description: 'Review pending batches',
      icon: 'CheckCircle',
      variant: 'outline',
      path: '/quality-approval-interface'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
          <Icon name="Zap" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Quick Actions
          </h2>
          <p className="text-sm text-muted-foreground">
            Navigate to key workflows
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {actions?.map((action) => (
          <button
            key={action?.id}
            onClick={() => onActionClick(action?.path)}
            className="flex items-start gap-4 p-4 rounded-lg border border-border bg-background hover:bg-muted transition-smooth text-left"
          >
            <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon name={action?.icon} size={20} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground mb-1">
                {action?.label}
              </h3>
              <p className="text-sm text-muted-foreground">
                {action?.description}
              </p>
            </div>
            <Icon name="ArrowRight" size={18} className="text-muted-foreground flex-shrink-0 mt-1" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;