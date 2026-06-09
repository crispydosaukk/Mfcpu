import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IssuedMaterialsList = ({ issuedMaterials, onPrintReceipt }) => {
  const getTotalQuantity = () => {
    return issuedMaterials?.reduce((sum, item) => sum + parseFloat(item?.quantity), 0)?.toFixed(2);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
            <Icon name="ClipboardList" size={24} />
            Issued Materials Today
          </h2>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-md">
            <Icon name="Package" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">
              {issuedMaterials?.length} Items
            </span>
          </div>
        </div>
      </div>
      <div className="p-4 md:p-6">
        {issuedMaterials?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Inbox" size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground">No materials issued yet today</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6">
              {issuedMaterials?.map((item) => (
                <div
                  key={item?.id}
                  className="bg-background border border-border rounded-lg p-4 hover:shadow-md transition-smooth"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground">
                          {item?.materialName}
                        </h3>
                        <span className="px-2 py-0.5 bg-success/10 text-success text-xs font-medium rounded-md">
                          Issued
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground font-mono">
                        Batch: {item?.batchNumber}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Printer"
                      onClick={() => onPrintReceipt(item)}
                      className="flex-shrink-0"
                    />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Lot Number</p>
                      <p className="text-sm font-mono font-medium text-foreground">
                        {item?.lotNumber}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Quantity</p>
                      <p className="text-sm font-mono font-medium text-foreground">
                        {item?.quantity} kg
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Storage</p>
                      <div className="flex items-center gap-1">
                        <Icon name="MapPin" size={12} className="text-muted-foreground" />
                        <p className="text-sm text-foreground">
                          {item?.storageLocationLabel}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Issued At</p>
                      <div className="flex items-center gap-1">
                        <Icon name="Clock" size={12} className="text-muted-foreground" />
                        <p className="text-sm text-foreground">
                          {formatTimestamp(item?.issuedAt)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {item?.notes && (
                    <div className="pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-1">Notes</p>
                      <p className="text-sm text-foreground">{item?.notes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-muted-foreground">
                  Total Quantity Issued
                </span>
                <span className="text-lg font-mono font-semibold text-foreground">
                  {getTotalQuantity()} kg
                </span>
              </div>

              <Button
                variant="outline"
                size="lg"
                iconName="Download"
                iconPosition="left"
                fullWidth
              >
                Export Issue Report
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default IssuedMaterialsList;