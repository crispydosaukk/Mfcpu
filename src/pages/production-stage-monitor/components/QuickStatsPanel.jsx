import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsPanel = ({ stats }) => {
  const statCards = [
    {
      label: 'Active Batches',
      value: stats?.activeBatches,
      icon: 'Activity',
      color: 'bg-primary/10 text-primary',
      trend: '+3 from yesterday'
    },
    {
      label: 'On Schedule',
      value: stats?.onSchedule,
      icon: 'Clock',
      color: 'bg-success/10 text-success',
      trend: '92% compliance rate'
    },
    {
      label: 'Temperature Alerts',
      value: stats?.temperatureAlerts,
      icon: 'Thermometer',
      color: 'bg-error/10 text-error',
      trend: stats?.temperatureAlerts > 0 ? 'Requires attention' : 'All compliant'
    },
    {
      label: 'Completed Today',
      value: stats?.completedToday,
      icon: 'CheckCircle',
      color: 'bg-secondary/10 text-secondary',
      trend: 'Target: 45 batches'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {statCards?.map((stat, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4 md:p-6 transition-smooth hover:shadow-md">
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center ${stat?.color}`}>
              <Icon name={stat?.icon} size={20} />
            </div>
          </div>
          
          <div className="mb-2">
            <p className="text-2xl md:text-3xl font-bold text-foreground mb-1">
              {stat?.value}
            </p>
            <p className="text-sm font-medium text-muted-foreground">
              {stat?.label}
            </p>
          </div>
          
          <p className="text-xs text-muted-foreground">
            {stat?.trend}
          </p>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsPanel;