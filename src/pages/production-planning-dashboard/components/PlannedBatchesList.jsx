import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlannedBatchesList = ({ batches, onBatchAction }) => {
  const [selectedBatch, setSelectedBatch] = useState(null);

  const getStatusColor = (status) => {
    const colors = {
      planned: 'bg-primary/10 text-primary border-primary/20',
      scheduled: 'bg-warning/10 text-warning border-warning/20',
      in_progress: 'bg-secondary/10 text-secondary border-secondary/20',
      completed: 'bg-success/10 text-success border-success/20'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground border-border';
  };

  const getStatusIcon = (status) => {
    const icons = {
      planned: 'Calendar',
      scheduled: 'Clock',
      in_progress: 'Activity',
      completed: 'CheckCircle'
    };
    return icons?.[status] || 'Circle';
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const calculateTimeRemaining = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return { text: 'Expired', color: 'text-error' };
    if (diffDays === 1) return { text: '1 day', color: 'text-error' };
    if (diffDays <= 3) return { text: `${diffDays} days`, color: 'text-warning' };
    return { text: `${diffDays} days`, color: 'text-success' };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-md flex items-center justify-center">
            <Icon name="Layers" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
              Planned Batches
            </h2>
            <p className="text-sm text-muted-foreground">
              Today's production schedule
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="touch-target flex items-center justify-center w-9 h-9 rounded-md bg-muted hover:bg-muted/80 transition-smooth">
            <Icon name="Filter" size={18} />
          </button>
          <button className="touch-target flex items-center justify-center w-9 h-9 rounded-md bg-muted hover:bg-muted/80 transition-smooth">
            <Icon name="Download" size={18} />
          </button>
        </div>
      </div>
      {batches?.length === 0 ? (
        <div className="text-center py-12">
          <Icon name="Inbox" size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground mb-4">No batches planned yet</p>
          <p className="text-sm text-muted-foreground">
            Create your first batch to start production planning
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {batches?.map((batch) => {
            const isSelected = selectedBatch === batch?.batchNumber;
            const productionDateTime = formatDateTime(batch?.productionDate);
            const expiryDateTime = formatDateTime(batch?.expiryDate);
            const timeRemaining = calculateTimeRemaining(batch?.expiryDate);

            return (
              <div
                key={batch?.batchNumber}
                className={`
                  border rounded-lg transition-smooth overflow-hidden
                  ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''}
                  ${getStatusColor(batch?.status)}
                `}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-sm font-medium">
                          {batch?.batchNumber}
                        </span>
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-background/50">
                          <Icon name={getStatusIcon(batch?.status)} size={12} />
                          <span className="text-xs font-medium capitalize">
                            {batch?.status?.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-medium text-foreground text-base md:text-lg mb-1">
                        {batch?.product?.split('-')?.map(word => 
                          word?.charAt(0)?.toUpperCase() + word?.slice(1)
                        )?.join(' ')}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {batch?.quantity} {batch?.unit} • {batch?.assignedStation?.split('-')?.map(word => 
                          word?.charAt(0)?.toUpperCase() + word?.slice(1)
                        )?.join(' ')}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedBatch(isSelected ? null : batch?.batchNumber)}
                      className="touch-target flex items-center justify-center w-9 h-9 rounded-md bg-background hover:bg-muted transition-smooth"
                    >
                      <Icon name={isSelected ? 'ChevronUp' : 'ChevronDown'} size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Production Date</p>
                      <p className="text-sm font-medium">{productionDateTime?.date}</p>
                      <p className="text-xs text-muted-foreground">{productionDateTime?.time}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Expiry Date</p>
                      <p className="text-sm font-medium">{expiryDateTime?.date}</p>
                      <p className={`text-xs font-medium ${timeRemaining?.color}`}>
                        {timeRemaining?.text} left
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Assigned Chef</p>
                      <p className="text-sm font-medium">
                        {batch?.assignedChef?.split('-')?.map(word => 
                          word?.charAt(0)?.toUpperCase() + word?.slice(1)
                        )?.join(' ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Shelf Life</p>
                      <p className="text-sm font-medium">{batch?.shelfLife} days</p>
                    </div>
                  </div>

                  {batch?.notes && (
                    <div className="mb-4 p-3 bg-background/50 rounded-md">
                      <p className="text-xs text-muted-foreground mb-1">Production Notes</p>
                      <p className="text-sm">{batch?.notes}</p>
                    </div>
                  )}

                  {isSelected && (
                    <div className="pt-4 border-t border-border/50">
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                        <Button
                          variant="default"
                          size="sm"
                          iconName="Play"
                          iconPosition="left"
                          onClick={() => onBatchAction(batch?.batchNumber, 'start')}
                        >
                          Start Production
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Edit"
                          iconPosition="left"
                          onClick={() => onBatchAction(batch?.batchNumber, 'edit')}
                        >
                          Edit Batch
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          iconName="Copy"
                          iconPosition="left"
                          onClick={() => onBatchAction(batch?.batchNumber, 'duplicate')}
                        >
                          Duplicate
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          iconName="Trash2"
                          iconPosition="left"
                          onClick={() => onBatchAction(batch?.batchNumber, 'delete')}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PlannedBatchesList;