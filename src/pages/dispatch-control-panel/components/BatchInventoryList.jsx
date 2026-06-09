import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BatchInventoryList = ({ batches, onSelectBatch, selectedBatches }) => {
  const isSelected = (batchId) => selectedBatches?.includes(batchId);

  const getExpiryStatus = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const hoursUntilExpiry = (expiry - now) / (1000 * 60 * 60);

    if (hoursUntilExpiry < 24) return 'critical';
    if (hoursUntilExpiry < 72) return 'warning';
    return 'normal';
  };

  const getExpiryColor = (status) => {
    switch (status) {
      case 'critical':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatExpiryDate = (date) => {
    const d = new Date(date);
    return d?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatExpiryTime = (date) => {
    const d = new Date(date);
    return d?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const calculateHoursRemaining = (expiryDate) => {
    const now = new Date();
    const expiry = new Date(expiryDate);
    const hours = Math.floor((expiry - now) / (1000 * 60 * 60));
    return hours;
  };

  return (
    <div className="space-y-3">
      {batches?.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 md:p-12 bg-muted/30 rounded-lg">
          <Icon name="Package" size={48} className="text-muted-foreground mb-3" />
          <p className="text-muted-foreground text-sm md:text-base">No batches available</p>
        </div>
      ) : (
        batches?.map((batch) => {
          const expiryStatus = getExpiryStatus(batch?.expiryDate);
          const hoursRemaining = calculateHoursRemaining(batch?.expiryDate);
          const selected = isSelected(batch?.batchId);

          return (
            <div
              key={batch?.batchId}
              className={`
                bg-card border-2 rounded-lg p-4 transition-smooth
                ${selected ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}
                ${batch?.fefoRecommended ? 'ring-2 ring-success ring-offset-2 ring-offset-background' : ''}
              `}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-heading font-semibold text-foreground text-sm md:text-base">
                          {batch?.productName}
                        </h4>
                        {batch?.fefoRecommended && (
                          <span className="px-2 py-0.5 bg-success text-success-foreground text-xs font-medium rounded-md flex items-center gap-1">
                            <Icon name="Star" size={12} />
                            FEFO
                          </span>
                        )}
                      </div>
                      <p className="text-xs md:text-sm text-muted-foreground font-mono">{batch?.batchId}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Available</p>
                      <p className="text-sm md:text-base font-semibold text-foreground">{batch?.availableQuantity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Storage</p>
                      <p className="text-sm md:text-base font-medium text-foreground">{batch?.storageLocation}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Temp</p>
                      <p className="text-sm md:text-base font-medium text-foreground">{batch?.temperature}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Quality</p>
                      <div className="flex items-center gap-1">
                        <Icon name="CheckCircle" size={14} className="text-success" />
                        <span className="text-sm md:text-base font-medium text-success">Approved</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 p-2 bg-muted/30 rounded-md">
                    <div className="flex items-center gap-2">
                      <Icon name="Calendar" size={14} className={getExpiryColor(expiryStatus)} />
                      <span className={`text-xs md:text-sm font-medium ${getExpiryColor(expiryStatus)}`}>
                        Expires: {formatExpiryDate(batch?.expiryDate)} at {formatExpiryTime(batch?.expiryDate)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Clock" size={14} className={getExpiryColor(expiryStatus)} />
                      <span className={`text-xs md:text-sm font-medium ${getExpiryColor(expiryStatus)}`}>
                        {hoursRemaining}h remaining
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex lg:flex-col gap-2">
                  <Button
                    variant={selected ? 'default' : 'outline'}
                    iconName={selected ? 'Check' : 'Plus'}
                    iconPosition="left"
                    onClick={() => onSelectBatch(batch?.batchId)}
                    fullWidth
                    className="lg:w-auto"
                  >
                    {selected ? 'Selected' : 'Select'}
                  </Button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default BatchInventoryList;