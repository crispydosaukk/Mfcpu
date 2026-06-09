import React from 'react';
import Icon from '../../../components/AppIcon';

const InventorySummary = ({ summary }) => {
  const metrics = [
    {
      id: 'totalValue',
      label: 'Total Stock Value',
      value: `$${summary?.totalValue?.toLocaleString()}`,
      icon: 'DollarSign',
      color: 'bg-primary/10 text-primary',
      trend: '+12.5%',
      trendUp: true
    },
    {
      id: 'totalItems',
      label: 'Total Items',
      value: summary?.totalItems?.toLocaleString(),
      icon: 'Package',
      color: 'bg-secondary/10 text-secondary',
      trend: '+8',
      trendUp: true
    },
    {
      id: 'expiringItems',
      label: 'Expiring Soon',
      value: summary?.expiringItems,
      icon: 'Clock',
      color: 'bg-warning/10 text-warning',
      trend: 'Within 7 days',
      trendUp: false
    },
    {
      id: 'lowStock',
      label: 'Low Stock Alerts',
      value: summary?.lowStockItems,
      icon: 'AlertTriangle',
      color: 'bg-error/10 text-error',
      trend: 'Requires action',
      trendUp: false
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card border border-border rounded-lg p-4 md:p-6 hover:shadow-md transition-smooth"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-12 h-12 rounded-md flex items-center justify-center ${metric?.color}`}>
              <Icon name={metric?.icon} size={24} />
            </div>
            {metric?.trendUp !== undefined && (
              <span className={`text-xs font-medium ${metric?.trendUp ? 'text-success' : 'text-muted-foreground'}`}>
                {metric?.trend}
              </span>
            )}
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-1">
            {metric?.value}
          </h3>
          <p className="text-sm text-muted-foreground">{metric?.label}</p>
        </div>
      ))}
    </div>
  );
};

export default InventorySummary;