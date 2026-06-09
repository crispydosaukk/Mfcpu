import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const BatchAssignmentModal = ({ isOpen, onClose, order, availableBatches, onConfirmAssignment }) => {
  const [assignments, setAssignments] = useState({});
  const [notes, setNotes] = useState('');

  if (!isOpen || !order) return null;

  const handleQuantityChange = (itemIndex, batchId, quantity) => {
    setAssignments(prev => ({
      ...prev,
      [itemIndex]: {
        ...prev?.[itemIndex],
        [batchId]: Math.min(quantity, availableBatches?.find(b => b?.batchId === batchId)?.availableQuantity || 0)
      }
    }));
  };

  const getTotalAssigned = (itemIndex) => {
    const itemAssignments = assignments?.[itemIndex] || {};
    return Object.values(itemAssignments)?.reduce((sum, qty) => sum + qty, 0);
  };

  const isItemComplete = (item, itemIndex) => {
    return getTotalAssigned(itemIndex) >= item?.quantity;
  };

  const canConfirm = () => {
    return order?.items?.every((item, index) => isItemComplete(item, index));
  };

  const handleConfirm = () => {
    onConfirmAssignment({
      orderId: order?.orderId,
      assignments,
      notes,
      timestamp: new Date()?.toISOString()
    });
    setAssignments({});
    setNotes('');
  };

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200" onClick={onClose} />
      <div className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl md:max-h-[90vh] bg-card border border-border rounded-lg shadow-2xl z-200 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
          <div>
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
              Assign Batches
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Order {order?.orderId} - {order?.customerName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="touch-target flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="space-y-6">
            {order?.items?.map((item, itemIndex) => {
              const relevantBatches = availableBatches?.filter(b => b?.productName === item?.productName);
              const totalAssigned = getTotalAssigned(itemIndex);
              const isComplete = isItemComplete(item, itemIndex);

              return (
                <div key={itemIndex} className="bg-muted/30 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-heading font-semibold text-foreground text-sm md:text-base">
                        {item?.productName}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground mt-1">
                        Required: {item?.quantity} | Assigned: {totalAssigned}
                      </p>
                    </div>
                    {isComplete && (
                      <span className="px-2 py-1 bg-success text-success-foreground text-xs font-medium rounded-md flex items-center gap-1">
                        <Icon name="CheckCircle" size={12} />
                        Complete
                      </span>
                    )}
                  </div>
                  <div className="space-y-3">
                    {relevantBatches?.length === 0 ? (
                      <div className="text-center p-4 bg-error/10 border border-error/20 rounded-md">
                        <Icon name="AlertTriangle" size={24} className="mx-auto mb-2 text-error" />
                        <p className="text-sm text-error">No batches available for this product</p>
                      </div>
                    ) : (
                      relevantBatches?.map((batch) => (
                        <div key={batch?.batchId} className="bg-card border border-border rounded-md p-3">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="font-mono text-xs md:text-sm font-medium text-foreground">
                                  {batch?.batchId}
                                </p>
                                {batch?.fefoRecommended && (
                                  <span className="px-1.5 py-0.5 bg-success text-success-foreground text-xs rounded">
                                    FEFO
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                <span>Available: {batch?.availableQuantity}</span>
                                <span>•</span>
                                <span>Expires: {new Date(batch.expiryDate)?.toLocaleDateString()}</span>
                              </div>
                            </div>
                            <div className="w-full sm:w-32">
                              <Input
                                type="number"
                                placeholder="Qty"
                                min={0}
                                max={batch?.availableQuantity}
                                value={assignments?.[itemIndex]?.[batch?.batchId] || ''}
                                onChange={(e) => handleQuantityChange(itemIndex, batch?.batchId, parseInt(e?.target?.value) || 0)}
                              />
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}

            <div>
              <Input
                label="Dispatch Notes (Optional)"
                type="text"
                placeholder="Add any special instructions or notes"
                value={notes}
                onChange={(e) => setNotes(e?.target?.value)}
              />
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6 border-t border-border bg-muted/30">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              fullWidth
              className="sm:flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Check"
              iconPosition="left"
              onClick={handleConfirm}
              disabled={!canConfirm()}
              fullWidth
              className="sm:flex-1"
            >
              Confirm Assignment
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BatchAssignmentModal;