import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const BatchDetailsCard = ({ batch }) => {
  const formatDateTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      'pending_approval': 'bg-warning text-warning-foreground',
      'approved': 'bg-success text-success-foreground',
      'rejected': 'bg-error text-error-foreground',
      'in_production': 'bg-primary text-primary-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
        <div className="w-full lg:w-48 h-48 rounded-md overflow-hidden bg-muted flex-shrink-0">
          <Image 
            src={batch?.productImage} 
            alt={batch?.productImageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
                  {batch?.productName}
                </h2>
                <span className={`px-3 py-1 rounded-md text-xs font-medium ${getStatusColor(batch?.status)}`}>
                  {batch?.status?.replace('_', ' ')?.toUpperCase()}
                </span>
              </div>
              <p className="text-sm md:text-base text-muted-foreground font-mono">
                Batch ID: {batch?.batchId}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            <div className="flex items-start gap-3 p-3 bg-background rounded-md border border-border">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Package" size={20} color="var(--color-primary)" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Quantity</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{batch?.quantity}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-background rounded-md border border-border">
              <div className="w-10 h-10 rounded-md bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Calendar" size={20} color="var(--color-secondary)" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Production Date</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{formatDateTime(batch?.productionDate)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-background rounded-md border border-border">
              <div className="w-10 h-10 rounded-md bg-warning/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Clock" size={20} color="var(--color-warning)" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Expiry Date</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{formatDateTime(batch?.expiryDate)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-background rounded-md border border-border">
              <div className="w-10 h-10 rounded-md bg-success/10 flex items-center justify-center flex-shrink-0">
                <Icon name="User" size={20} color="var(--color-success)" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Production Manager</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{batch?.productionManager}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-background rounded-md border border-border">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="MapPin" size={20} color="var(--color-primary)" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Production Line</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{batch?.productionLine}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-background rounded-md border border-border">
              <div className="w-10 h-10 rounded-md bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Thermometer" size={20} color="var(--color-secondary)" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1">Storage Temp</p>
                <p className="text-sm md:text-base font-semibold text-foreground">{batch?.storageTemperature}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatchDetailsCard;