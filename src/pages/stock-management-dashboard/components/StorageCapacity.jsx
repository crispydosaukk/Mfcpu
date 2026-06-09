import React from 'react';
import Icon from '../../../components/AppIcon';

const StorageCapacity = ({ locations }) => {
  const getCapacityColor = (percentage) => {
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-success';
  };

  const getCapacityStatus = (percentage) => {
    if (percentage >= 90) return { label: 'Critical', color: 'text-error' };
    if (percentage >= 75) return { label: 'High', color: 'text-warning' };
    return { label: 'Normal', color: 'text-success' };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <h2 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
        <Icon name="Database" size={20} />
        Storage Capacity
      </h2>
      <div className="space-y-4">
        {locations?.map((location) => {
          const capacityPercentage = (location?.currentCapacity / location?.maxCapacity) * 100;
          const status = getCapacityStatus(capacityPercentage);

          return (
            <div key={location?.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name="MapPin" size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{location?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${status?.color}`}>{status?.label}</span>
                  <span className="text-sm font-mono text-foreground">
                    {capacityPercentage?.toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full transition-smooth ${getCapacityColor(capacityPercentage)}`}
                  style={{ width: `${capacityPercentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{location?.currentCapacity} kg used</span>
                <span>{location?.maxCapacity} kg capacity</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StorageCapacity;