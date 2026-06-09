import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OrderCard = ({ order, onAssignBatches, onViewDetails }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-error text-error-foreground';
      case 'high':
        return 'bg-warning text-warning-foreground';
      case 'normal':
        return 'bg-primary text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'partial':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'ready':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted/10 text-muted-foreground border-border';
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 hover:shadow-md transition-smooth">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground">
              {order?.customerName}
            </h3>
            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${getPriorityColor(order?.priority)}`}>
              {order?.priority}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Icon name="FileText" size={14} />
              <span className="font-mono">{order?.orderId}</span>
            </span>
            <span className="flex items-center gap-1">
              <Icon name="Clock" size={14} />
              {formatTime(order?.orderTime)}
            </span>
            <span className="flex items-center gap-1">
              <Icon name="MapPin" size={14} />
              {order?.deliveryLocation}
            </span>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-md text-sm font-medium border ${getStatusColor(order?.status)}`}>
          {order?.status}
        </span>
      </div>
      <div className="space-y-3 mb-4">
        {order?.items?.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
            <div className="flex-1">
              <p className="font-medium text-foreground text-sm md:text-base">{item?.productName}</p>
              <p className="text-xs md:text-sm text-muted-foreground">Required: {item?.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-sm md:text-base font-semibold text-foreground">
                {item?.assignedQuantity || 0} / {item?.quantity}
              </p>
              {item?.assignedQuantity >= item?.quantity ? (
                <span className="text-xs text-success flex items-center gap-1 justify-end">
                  <Icon name="CheckCircle" size={12} />
                  Complete
                </span>
              ) : (
                <span className="text-xs text-warning flex items-center gap-1 justify-end">
                  <Icon name="AlertCircle" size={12} />
                  Pending
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant="default"
          iconName="Package"
          iconPosition="left"
          onClick={() => onAssignBatches(order)}
          fullWidth
          className="sm:flex-1"
        >
          Assign Batches
        </Button>
        <Button
          variant="outline"
          iconName="Eye"
          iconPosition="left"
          onClick={() => onViewDetails(order)}
          fullWidth
          className="sm:flex-1"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default OrderCard;