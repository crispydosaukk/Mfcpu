import React from 'react';
import Icon from '../../../components/AppIcon';

const StockLevelIndicator = ({ stockSummary }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'critical':
        return 'bg-error text-error-foreground';
      case 'low':
        return 'bg-warning text-warning-foreground';
      case 'adequate':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'critical':
        return 'AlertTriangle';
      case 'low':
        return 'AlertCircle';
      case 'adequate':
        return 'CheckCircle';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="BarChart3" size={24} />
          Stock Level Summary
        </h2>
      </div>
      <div className="p-4 md:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stockSummary?.map((item) => (
            <div
              key={item?.category}
              className="bg-background border border-border rounded-lg p-4 hover:shadow-md transition-smooth"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted-foreground">
                  {item?.category}
                </span>
                <div className={`
                  w-8 h-8 rounded-md flex items-center justify-center
                  ${getStatusColor(item?.status)}
                `}>
                  <Icon name={getStatusIcon(item?.status)} size={16} />
                </div>
              </div>

              <div className="mb-2">
                <p className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                  {item?.count}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item?.status === 'critical' ? 'Critical Items' : 
                   item?.status === 'low' ? 'Low Stock Items' : 'Items'}
                </p>
              </div>

              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Total Quantity</span>
                  <span className="font-mono font-medium text-foreground">
                    {item?.totalQuantity} kg
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start gap-3">
            <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">
                FEFO Compliance Active
              </p>
              <p className="text-xs text-muted-foreground">
                System automatically prioritizes materials with earliest expiry dates. Override requires documentation and manager approval.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockLevelIndicator;