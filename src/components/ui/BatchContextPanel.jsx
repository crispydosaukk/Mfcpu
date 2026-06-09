import React, { useState } from 'react';
import Icon from '../AppIcon';

const BatchContextPanel = ({ isOpen, onClose }) => {
  const [activeBatches] = useState([
    {
      id: 'CK-2401-156',
      product: 'Chicken Tikka Masala',
      quantity: '50 kg',
      stage: 'production',
      status: 'active',
      startTime: '2026-01-18T14:30:00',
      temperature: '72°C',
      assignedTo: 'Station 2'
    },
    {
      id: 'CK-2401-157',
      product: 'Vegetable Biryani',
      quantity: '75 kg',
      stage: 'quality',
      status: 'pending',
      startTime: '2026-01-18T15:00:00',
      temperature: '68°C',
      assignedTo: 'QC Officer'
    },
    {
      id: 'CK-2401-158',
      product: 'Butter Chicken',
      quantity: '60 kg',
      stage: 'materials',
      status: 'active',
      startTime: '2026-01-18T15:30:00',
      temperature: 'N/A',
      assignedTo: 'Store Keeper'
    }
  ]);

  const getStageIcon = (stage) => {
    const icons = {
      planning: 'Calendar',
      materials: 'Package',
      production: 'Activity',
      quality: 'CheckCircle',
      stock: 'Database',
      dispatch: 'Truck'
    };
    return icons?.[stage] || 'Circle';
  };

  const getStageColor = (stage) => {
    const colors = {
      planning: 'bg-primary/10 text-primary',
      materials: 'bg-warning/10 text-warning',
      production: 'bg-secondary/10 text-secondary',
      quality: 'bg-success/10 text-success',
      stock: 'bg-muted text-muted-foreground',
      dispatch: 'bg-primary/10 text-primary'
    };
    return colors?.[stage] || 'bg-muted text-muted-foreground';
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: 'bg-success text-success-foreground',
      pending: 'bg-warning text-warning-foreground',
      completed: 'bg-muted text-muted-foreground',
      delayed: 'bg-error text-error-foreground'
    };
    return badges?.[status] || 'bg-muted text-muted-foreground';
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-background z-200" 
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 bottom-0 w-96 max-w-[calc(100vw-2rem)] bg-card border-l border-border shadow-2xl z-200 overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
            <Icon name="Layers" size={20} />
            Active Batches
          </h2>
          <button
            onClick={onClose}
            className="touch-target flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-smooth"
            aria-label="Close batch panel"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {activeBatches?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <Icon name="Layers" size={48} className="text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No active batches</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeBatches?.map((batch) => (
                <div
                  key={batch?.id}
                  className="bg-background border border-border rounded-lg p-4 hover:shadow-md transition-smooth"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-sm font-medium text-foreground">
                          {batch?.id}
                        </span>
                        <span className={`
                          px-2 py-0.5 rounded-md text-xs font-medium
                          ${getStatusBadge(batch?.status)}
                        `}>
                          {batch?.status}
                        </span>
                      </div>
                      <h3 className="font-medium text-foreground mb-1">
                        {batch?.product}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {batch?.quantity}
                      </p>
                    </div>
                    
                    <div className={`
                      w-10 h-10 rounded-md flex items-center justify-center
                      ${getStageColor(batch?.stage)}
                    `}>
                      <Icon name={getStageIcon(batch?.stage)} size={20} />
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Icon name="Clock" size={14} />
                        Start Time
                      </span>
                      <span className="font-mono text-foreground">
                        {formatTime(batch?.startTime)}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Icon name="Thermometer" size={14} />
                        Temperature
                      </span>
                      <span className="font-mono text-foreground">
                        {batch?.temperature}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Icon name="User" size={14} />
                        Assigned To
                      </span>
                      <span className="text-foreground">
                        {batch?.assignedTo}
                      </span>
                    </div>
                  </div>

                  <button className="w-full mt-3 flex items-center justify-center gap-2 px-4 h-9 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth text-sm font-medium">
                    <Icon name="ExternalLink" size={14} />
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border bg-muted/30">
          <button className="w-full flex items-center justify-center gap-2 px-4 h-10 rounded-md bg-card text-foreground hover:bg-background transition-smooth font-medium text-sm">
            <Icon name="Plus" size={16} />
            Create New Batch
          </button>
        </div>
      </div>
    </>
  );
};

export default BatchContextPanel;