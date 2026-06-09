import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TransferModal = ({ isOpen, onClose, onSubmit, item }) => {
  const [formData, setFormData] = useState({
    quantity: '',
    fromLocation: item?.storageLocation || '',
    toLocation: '',
    reason: '',
    transferDate: new Date()?.toISOString()?.split('T')?.[0]
  });

  const [errors, setErrors] = useState({});

  const locationOptions = [
    { value: 'cold-storage-1', label: 'Cold Storage Unit 1' },
    { value: 'cold-storage-2', label: 'Cold Storage Unit 2' },
    { value: 'cold-storage-3', label: 'Cold Storage Unit 3' },
    { value: 'dry-storage-1', label: 'Dry Storage Area 1' },
    { value: 'dry-storage-2', label: 'Dry Storage Area 2' },
    { value: 'freezer-1', label: 'Freezer Unit 1' },
    { value: 'freezer-2', label: 'Freezer Unit 2' }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.quantity || parseFloat(formData?.quantity) <= 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    if (item && parseFloat(formData?.quantity) > item?.currentStock) {
      newErrors.quantity = `Cannot exceed available stock (${item?.currentStock} ${item?.unit})`;
    }
    if (!formData?.toLocation) newErrors.toLocation = 'Destination location is required';
    if (formData?.fromLocation === formData?.toLocation) {
      newErrors.toLocation = 'Destination must be different from source';
    }
    if (!formData?.reason?.trim()) newErrors.reason = 'Transfer reason is required';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit({ ...formData, itemId: item?.id });
      setFormData({
        quantity: '',
        fromLocation: '',
        toLocation: '',
        reason: '',
        transferDate: new Date()?.toISOString()?.split('T')?.[0]
      });
      setErrors({});
    }
  };

  if (!isOpen || !item) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200" onClick={onClose} />
      <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg shadow-2xl w-full max-w-lg overflow-hidden">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
            <h2 className="text-xl font-heading font-semibold text-foreground flex items-center gap-2">
              <Icon name="ArrowRightLeft" size={24} />
              Transfer Stock
            </h2>
            <button
              onClick={onClose}
              className="touch-target flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-smooth"
              aria-label="Close modal"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="p-4 md:p-6 bg-muted/30 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center">
                <Icon name="Package" size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{item?.productName}</h3>
                <p className="text-sm text-muted-foreground">
                  Available: {item?.currentStock} {item?.unit} • Lot: {item?.lotNumber}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4">
            <Input
              label="Transfer Quantity"
              type="number"
              placeholder={`Max: ${item?.currentStock} ${item?.unit}`}
              value={formData?.quantity}
              onChange={(e) => handleChange('quantity', e?.target?.value)}
              error={errors?.quantity}
              description={`Available stock: ${item?.currentStock} ${item?.unit}`}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="From Location"
                type="text"
                value={item?.storageLocation}
                disabled
              />

              <Select
                label="To Location"
                options={locationOptions?.filter(loc => loc?.value !== item?.storageLocation)}
                value={formData?.toLocation}
                onChange={(value) => handleChange('toLocation', value)}
                placeholder="Select destination"
                error={errors?.toLocation}
                required
              />
            </div>

            <Input
              label="Transfer Date"
              type="date"
              value={formData?.transferDate}
              onChange={(e) => handleChange('transferDate', e?.target?.value)}
              required
            />

            <Input
              label="Reason for Transfer"
              type="text"
              placeholder="Enter reason for transfer"
              value={formData?.reason}
              onChange={(e) => handleChange('reason', e?.target?.value)}
              error={errors?.reason}
              description="Provide a brief explanation for this transfer"
              required
            />
          </form>

          <div className="flex items-center justify-end gap-3 p-4 md:p-6 border-t border-border bg-muted/30">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Check"
              onClick={handleSubmit}
            >
              Confirm Transfer
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TransferModal;