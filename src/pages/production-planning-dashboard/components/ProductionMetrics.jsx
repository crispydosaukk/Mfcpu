import React from 'react';
import Icon from '../../../components/AppIcon';

const ProductionMetrics = ({ metrics }) => {
  const metricCards = [
    {
      id: 'total-batches',
      label: 'Total Batches',
      value: metrics?.totalBatches,
      change: '+12%',
      trend: 'up',
      icon: 'Layers',
      color: 'primary',
      description: 'vs last week'
    },
    {
      id: 'active-production',
      label: 'Active Production',
      value: metrics?.activeProduction,
      change: '+3',
      trend: 'up',
      icon: 'Activity',
      color: 'secondary',
      description: 'batches in progress'
    },
    {
      id: 'planned-quantity',
      label: 'Planned Quantity',
      value: `${metrics?.plannedQuantity} kg`,
      change: '+8%',
      trend: 'up',
      icon: 'Package',
      color: 'success',
      description: 'total production'
    },
    {
      id: 'expiring-soon',
      label: 'Expiring Soon',
      value: metrics?.expiringSoon,
      change: '-2',
      trend: 'down',
      icon: 'AlertTriangle',
      color: 'warning',
      description: 'within 48 hours'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: 'bg-primary/10 text-primary',
      secondary: 'bg-secondary/10 text-secondary',
      success: 'bg-success/10 text-success',
      warning: 'bg-warning/10 text-warning',
      error: 'bg-error/10 text-error'
    };
    return colors?.[color] || 'bg-muted text-muted-foreground';
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-success' : 'text-error';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {metricCards?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card border border-border rounded-lg p-4 md:p-5 hover:shadow-md transition-smooth"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-md flex items-center justify-center ${getColorClasses(metric?.color)}`}>
              <Icon name={metric?.icon} size={20} />
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-md bg-background ${getTrendColor(metric?.trend)}`}>
              <Icon name={metric?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} size={14} />
              <span className="text-xs font-medium">{metric?.change}</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs md:text-sm text-muted-foreground">
              {metric?.label}
            </p>
            <p className="text-2xl md:text-3xl font-heading font-semibold text-foreground">
              {metric?.value}
            </p>
            <p className="text-xs text-muted-foreground">
              {metric?.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductionMetrics;